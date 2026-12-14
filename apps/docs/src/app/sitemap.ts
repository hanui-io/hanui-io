import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://hanui.io';

  // Docs pages
  const docs = [
    'introduction',
    'installation',
    'quick-start',
    'colors',
    'typography',
    'spacing',
    'border-radius',
    'layout',
    'strategy',
  ];

  // All components
  const components = [
    'accordion',
    'alert',
    'alert-dialog',
    'aspect-ratio',
    'badge',
    'body',
    'breadcrumb',
    'button',
    'card',
    'carousel',
    'center',
    'checkbox',
    'code',
    'combobox',
    'container',
    'critical-alerts',
    'data-table',
    'date-input',
    'disclosure',
    'display',
    'dropdown-menu',
    'file-upload',
    'flex',
    'footer',
    'form-field',
    'grid',
    'header',
    'heading',
    'identifier',
    'image',
    'in-page-navigation',
    'input',
    'label',
    'link',
    'list',
    'main-menu',
    'masthead',
    'modal',
    'pagination',
    'progress',
    'radio',
    'section-heading-system',
    'select',
    'side-navigation',
    'sidebar',
    'simple-grid',
    'skeleton',
    'skiplink',
    'slider',
    'spinner',
    'stack',
    'step-indicator',
    'structured-list',
    'switch',
    'tabbars',
    'table',
    'tabs',
    'tag',
    'textarea',
    'toast',
    'tooltip',
    'visually-hidden',
    'wrap',
  ];

  const docsRoutes = docs.map((doc) => ({
    url: `${baseUrl}/docs/${doc}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const componentRoutes = components.map((component) => ({
    url: `${baseUrl}/components/${component}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    // `/docs`는 싣지 않는다 — **페이지가 없다.** 하위 9쪽만 있어서 2026-12-14까지
    // 이 주소가 404를 내면서도 사이트맵에 올라 있었다. 지금은 `/docs/introduction`
    // 으로 리다이렉트하므로(`next.config.ts`), 사이트맵에는 목적지인 하위 9쪽만 둔다.
    {
      url: `${baseUrl}/components`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    // `/blocks`는 2026-12-02에 내린 React 문서의 안내 페이지(묘비)다. 하위 29개
    // 경로는 여기로 리다이렉트되므로 사이트맵에서 뺐다. 이 한 장은 들어오던
    // 링크가 설명을 만나도록 남긴다 — 우선순위는 낮춘다.
    {
      url: `${baseUrl}/blocks`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    // 실제 제품 화면을 찍은 갤러리. 2026-12-03에 되살렸다.
    {
      url: `${baseUrl}/showcase`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/kits`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...docsRoutes,
    ...componentRoutes,
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    ...getAllPosts().map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
