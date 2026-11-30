import { Command } from 'commander';
import prompts from 'prompts';
import chalk from 'chalk';
import ora from 'ora';
import path from 'path';
import fs from 'fs-extra';
import {
  fetchRegistry,
  getSourceBaseUrl,
  type Framework,
} from '../utils/registry.js';
import { installDependencies } from '../utils/installer.js';
import { logger } from '../utils/logger.js';
import type { HanuiConfig } from '../types.js';

/**
 * hanui.json 설정 파일 읽기
 */
async function loadHanuiConfig(cwd: string): Promise<HanuiConfig | null> {
  const configPath = path.join(cwd, 'hanui.json');
  if (!fs.existsSync(configPath)) {
    return null;
  }
  return fs.readJSON(configPath);
}

/**
 * Fetch file content from GitHub
 */
async function fetchFileFromGitHub(
  filePath: string,
  framework: Framework = 'react'
): Promise<string> {
  const baseUrl = getSourceBaseUrl(framework);
  const url = `${baseUrl}/${filePath}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.statusText}`);
  }

  return response.text();
}

/**
 * Add Command
 *
 * Adds HANUI components to the user's project
 * Usage: npx hanui add <component-name>
 */
export const add = new Command()
  .name('add')
  .description('Add a HANUI component to your project')
  .argument('[components...]', 'component(s) to add')
  .option('-y, --yes', 'skip confirmation prompt')
  .option('-o, --overwrite', 'overwrite existing files')
  .option('-p, --path <path>', 'custom path for components', 'components/hanui')
  // 기본값을 주지 않는다. 기본값을 두면 options.framework가 항상 truthy가 되어
  // 아래 `|| hanuiConfig?.framework` 가 영원히 실행되지 않는다 — Vue 프로젝트에서
  // hanui.json에 framework: "vue"가 있어도 React 컴포넌트가 설치됐다(0.4.0).
  .option('-f, --framework <framework>', 'framework to use (react or vue)')
  .action(async (components: string[], options) => {
    try {
      const cwd = process.cwd();

      // Load hanui.json config
      const hanuiConfig = await loadHanuiConfig(cwd);

      // Determine framework: CLI option > hanui.json > default 'react'
      const framework =
        (options.framework as Framework) || hanuiConfig?.framework || 'react';

      // Validate framework option
      if (!['react', 'vue'].includes(framework)) {
        logger.error(`Invalid framework: ${framework}. Use 'react' or 'vue'.`);
        process.exit(1);
      }

      // Check if package.json exists
      const packageJsonPath = path.join(cwd, 'package.json');
      if (!fs.existsSync(packageJsonPath)) {
        logger.error(
          'package.json not found. Make sure you are in a valid project directory.'
        );
        process.exit(1);
      }

      // Determine components path based on src folder existence
      const hasSrcDir = fs.existsSync(path.join(cwd, 'src'));
      let componentsPath = hasSrcDir
        ? 'src/components/hanui'
        : 'components/hanui';
      let componentsAlias = '@/components/hanui';

      // Override with hanui.json config if available
      if (hanuiConfig?.aliases?.components) {
        // Use hanui.json config if available
        componentsAlias = hanuiConfig.aliases.components;
        // Convert alias to path (always use src/ if srcDir exists)
        if (hasSrcDir) {
          componentsPath = 'src/components/hanui';
        }
      }

      // Override with explicit CLI option
      if (options.path !== 'components/hanui') {
        componentsPath = options.path;
      }

      // Fetch registry
      logger.info(`Fetching ${framework} component registry...`);
      const registry = await fetchRegistry(framework);

      // If no components specified, show interactive selection
      let selectedComponents = components;
      if (!selectedComponents || selectedComponents.length === 0) {
        const response = await prompts({
          type: 'multiselect',
          name: 'components',
          message: 'Which components would you like to add?',
          choices: Object.keys(registry).map((name) => ({
            title: name,
            value: name,
            description: registry[name].description,
          })),
          min: 1,
        });

        if (!response.components || response.components.length === 0) {
          logger.warning('No components selected. Exiting...');
          process.exit(0);
        }

        selectedComponents = response.components;
      }

      // Handle "all" keyword - install all available components
      if (selectedComponents.length === 1 && selectedComponents[0] === 'all') {
        selectedComponents = Object.keys(registry);
        logger.info(
          `Installing all ${selectedComponents.length} components...`
        );
      }

      // Validate components
      const invalidComponents = selectedComponents.filter(
        (name) => !registry[name]
      );
      if (invalidComponents.length > 0) {
        logger.error(
          `Invalid component(s): ${invalidComponents.join(', ')}\n` +
            `Available components: ${Object.keys(registry).join(', ')}`
        );
        process.exit(1);
      }

      // Collect all dependencies (including registry dependencies)
      const allDependencies = new Set<string>();
      const devDependencies = new Set<string>();
      const componentsToInstall = new Set<string>(selectedComponents);

      // Recursively resolve registry dependencies
      const resolveRegistryDeps = (componentName: string) => {
        const component = registry[componentName];
        if (!component) return;

        // Add dependencies
        component.dependencies?.forEach((dep) => allDependencies.add(dep));
        component.devDependencies?.forEach((dep) => devDependencies.add(dep));

        // Resolve registry dependencies recursively
        component.registryDependencies?.forEach((dep) => {
          if (!componentsToInstall.has(dep)) {
            componentsToInstall.add(dep);
            resolveRegistryDeps(dep);
          }
        });
      };

      selectedComponents.forEach((name) => resolveRegistryDeps(name));

      // 복사한 Vue 컴포넌트는 KRDS 원본 클래스(.krds-btn 등)에만 의존하고
      // 스타일을 들고 오지 않는다. Vue 레지스트리에는 CSS 항목이 없으므로
      // 스타일시트는 @hanui/vue가 배포하는 것을 쓴다 — 복사 설치도 이 패키지를
      // 반드시 깔아야 화면이 제대로 보인다.
      if (framework === 'vue') {
        allDependencies.add('@hanui/vue');
      }

      // Show confirmation
      if (!options.yes) {
        logger.info(
          `\nThe following ${framework} components will be installed:\n`
        );
        Array.from(componentsToInstall).forEach((name) => {
          console.log(
            `  ${chalk.cyan('•')} ${chalk.bold(name)} ${chalk.dim(`(${registry[name].type})`)}`
          );
        });

        if (allDependencies.size > 0) {
          console.log(chalk.dim('\nDependencies:'));
          Array.from(allDependencies).forEach((dep) => {
            console.log(`  ${chalk.dim('•')} ${dep}`);
          });
        }

        const { proceed } = await prompts({
          type: 'confirm',
          name: 'proceed',
          message: 'Proceed with installation?',
          initial: true,
        });

        if (!proceed) {
          logger.warning('Installation cancelled.');
          process.exit(0);
        }
      }

      // Install components
      const spinner = ora('Installing components...').start();
      const packageDir = framework === 'vue' ? 'vue' : 'react';

      for (const componentName of componentsToInstall) {
        const component = registry[componentName];

        for (const file of component.files) {
          // Try to resolve source path from local development environment
          // Look for hanui monorepo structure
          let sourcePath: string | null = null;

          // Strategy 1: Check if we're in the hanui monorepo (development)
          const monorepoPath = path.resolve(
            cwd,
            `../../packages/${packageDir}/src`
          );
          const devSourcePath = path.join(monorepoPath, file.path);

          if (fs.existsSync(devSourcePath)) {
            sourcePath = devSourcePath;
          } else {
            // Strategy 2: Check sibling directories (e.g., hanui-test and hanui are siblings)
            const parentDir = path.dirname(cwd);
            const siblingHanuiPath = path.join(
              parentDir,
              `hanui/packages/${packageDir}/src`,
              file.path
            );
            if (fs.existsSync(siblingHanuiPath)) {
              sourcePath = siblingHanuiPath;
            } else {
              // Strategy 3: Check parent directories for hanui monorepo
              let currentDir = cwd;
              for (let i = 0; i < 5; i++) {
                const testPath = path.join(
                  currentDir,
                  `packages/${packageDir}/src`,
                  file.path
                );
                if (fs.existsSync(testPath)) {
                  sourcePath = testPath;
                  break;
                }
                currentDir = path.dirname(currentDir);
              }
            }
          }

          // Remove "components/" prefix from file.path since componentsPath already includes it
          const filePath = file.path.replace(/^components\//, '');
          const targetPath = path.join(
            cwd,
            file.target || path.join(componentsPath, filePath)
          );

          // Check if file exists
          if (fs.existsSync(targetPath) && !options.overwrite) {
            spinner.warn(
              `File ${chalk.cyan(path.relative(cwd, targetPath))} already exists. Use --overwrite to replace.`
            );
            continue;
          }

          // Create directory if needed
          await fs.ensureDir(path.dirname(targetPath));

          // Get file content (local or remote)
          let content: string;

          if (sourcePath && fs.existsSync(sourcePath)) {
            // Local development: copy from monorepo
            content = await fs.readFile(sourcePath, 'utf-8');
            spinner.text = `Copying ${chalk.cyan(componentName)} from local source...`;
          } else {
            // Production: fetch from GitHub
            try {
              spinner.text = `Downloading ${chalk.cyan(componentName)} from registry...`;
              content = await fetchFileFromGitHub(file.path, framework);
            } catch (error) {
              spinner.fail(
                `Failed to download ${chalk.red(file.path)}: ${error instanceof Error ? error.message : 'Unknown error'}`
              );
              continue;
            }
          }

          // Transform imports to match the installed layout.
          //
          // 설치 경로는 registry 파일 경로에서 `components/` 접두사만 떼기
          // 때문에, 원본 저장소와 설치 결과의 상대 깊이가 프레임워크마다 다르다.
          if (framework === 'vue') {
            // Vue는 `components/<Dir>/<File>.vue` 구조를 그대로 옮기므로
            // (`src/components/Input/Input.vue` → `<base>/Input/Input.vue`)
            // 같은 `components/` 안을 가리키는 './x'와 '../Dir/x'는 그대로 맞다.
            // 반면 `components/` 밖으로 나가는 '../../composables/x'는
            // 접두사가 떨어진 만큼 한 단계 얕아져 '../composables/x'가 된다.
            // 이 치환이 없으면 Input·Checkbox·Radio·Select·Textarea·FormField·
            // MobileMenu·SideNavigation 8개가 빌드 시 모듈을 찾지 못한다.
            content = content.replace(/from (['"])\.\.\/\.\.\//g, 'from $1../');
          } else {
            // React는 컴포넌트가 한 폴더에 평평하게 깔리므로 별칭으로 바꾼다.
            // Handle both ../lib/utils and ../../lib/utils patterns
            content = content.replace(
              /from ['"](\.\.\/)+lib\/utils['"]/g,
              "from '@/lib/utils'"
            );

            // Transform relative component imports (./component-name) to alias paths
            // e.g., from './button' -> from '@/components/hanui/button'
            content = content.replace(
              /from ['"]\.\/([a-z][a-z0-9-]*)['"]/g,
              `from '${componentsAlias}/$1'`
            );

            // Transform parent-directory component imports (for blocks in subdirectories)
            // e.g., from '../button' -> from '@/components/hanui/button'
            content = content.replace(
              /from ['"]\.\.\/([a-z][a-z0-9-]*)['"]/g,
              `from '${componentsAlias}/$1'`
            );
          }

          // Write file
          await fs.writeFile(targetPath, content, 'utf-8');
        }

        spinner.succeed(`Installed ${chalk.green(componentName)}`);
      }

      spinner.stop();

      // Install npm dependencies
      if (allDependencies.size > 0 || devDependencies.size > 0) {
        logger.info('\nInstalling dependencies...');
        await installDependencies({
          dependencies: Array.from(allDependencies),
          devDependencies: Array.from(devDependencies),
          cwd,
        });
      }

      logger.success(
        `\n✓ Successfully installed ${componentsToInstall.size} ${framework} component(s)!`
      );
      logger.info(
        `\nComponents installed to: ${chalk.cyan(path.join(cwd, componentsPath))}`
      );

      if (framework === 'vue') {
        logger.info(
          `\nImport the stylesheet once in your entry file: ${chalk.bold("import '@hanui/vue/styles.css'")}`
        );
        console.log(
          chalk.dim('  (Nuxt: add it to the css array in nuxt.config.ts)')
        );
        console.log(
          chalk.dim(
            '  복사한 컴포넌트는 KRDS 클래스만 쓰므로 이 CSS 없이는 스타일이 적용되지 않습니다.\n'
          )
        );
      }
    } catch (error) {
      logger.error('Failed to add components');
      if (error instanceof Error) {
        console.error(error.message);
      }
      process.exit(1);
    }
  });
