// 컴포넌트별 CSS — App.vue가 실제로 쓰는 것만 고른다.
//
// base.css는 항상 필요하다. 토큰·reset·아이콘과,
// KRDS가 컴포넌트 partial 안에 둬서 옮겨 담은 전역 규칙(label 등)이 들어 있다.
//
// **여기서 한 줄을 빼면 빌드는 통과하고 그 컴포넌트만 모양이 깨진다.**
// index.html(전체 묶음)과 번갈아 보면서 다른 데가 없는지 확인하는 것이 이 앱의 일이다.
import '@hanui/vue/styles/base.css';

import '@hanui/vue/styles/badge.css';
import '@hanui/vue/styles/breadcrumb.css';
import '@hanui/vue/styles/button.css';
import '@hanui/vue/styles/check-area.css';
import '@hanui/vue/styles/checkbox.css';
import '@hanui/vue/styles/form-field.css';
import '@hanui/vue/styles/identifier.css';
import '@hanui/vue/styles/input.css';
import '@hanui/vue/styles/masthead.css';
import '@hanui/vue/styles/pagination.css';
import '@hanui/vue/styles/radio.css';
import '@hanui/vue/styles/select.css';
import '@hanui/vue/styles/skiplink.css';
import '@hanui/vue/styles/spinner.css';
import '@hanui/vue/styles/tab.css';
import '@hanui/vue/styles/table.css';
import '@hanui/vue/styles/textarea.css';

import { createApp } from 'vue';
import App from './App.vue';

createApp(App).provide('cssMode', '컴포넌트별 (base + 17개)').mount('#app');
