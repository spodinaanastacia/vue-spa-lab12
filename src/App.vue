<template>
  <nav style="padding: 10px; background: #eee; margin-bottom: 20px;">
    <router-link to="/" style="margin-right: 10px;">Главная</router-link>
    <router-link to="/api" style="margin-right: 10px;">API</router-link>
    <router-link to="/form">Форма</router-link>
  </nav>
  
  <main style="padding: 20px;">
    <router-view />
  </main>
</template>

<script setup>
</script>