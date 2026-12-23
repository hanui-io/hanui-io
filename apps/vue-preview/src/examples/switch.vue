<script setup lang="ts">
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/switch.css';

import { ref } from 'vue';
import { Switch } from '@hanui/vue';

const 야간알림 = ref(true);
const 소리 = ref(false);
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 1.6rem">
    <Switch v-model="야간알림" label="야간 알림 받기" />
    <Switch v-model="소리" label="알림음" />
    <Switch label="자동 로그아웃 (끌 수 없음)" disabled :model-value="true" />
    <p style="margin: 0; font-size: 1.5rem">
      야간 알림 {{ 야간알림 ? '켬' : '끔' }} · 알림음 {{ 소리 ? '켬' : '끔' }}
    </p>
  </div>
</template>
