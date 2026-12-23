<script setup lang="ts">
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/switch.css';

import { ref } from 'vue';
import { Switch } from '@hanui/vue';

const 큰것 = ref(true);
const 작은것 = ref(true);
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 1.6rem">
    <Switch v-model="큰것" label="large — 40×24px (기본)" />
    <Switch v-model="작은것" size="medium" label="medium — 32×20px" />
  </div>
</template>
