<template>
  <div>
    <h1>Главная страница</h1>
    <p>{{ store.infoText }}</p>
  </div>
</template>

<script setup>
import { useAppStore } from '@/store/store'
const store = useAppStore()
</script>