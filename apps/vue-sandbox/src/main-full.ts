// 전체 묶음 — KRDS 39개 partial을 전부 싣는다. 0.6.0 이전의 유일한 방법이었고
// 지금도 하위 호환으로 남아 있다. 쓰는 컴포넌트와 무관하게 크기가 같다.
import '@hanui/vue/styles.css';

import { createApp } from 'vue';
import App from './App.vue';

createApp(App).provide('cssMode', '전체 묶음 (styles.css)').mount('#app');
