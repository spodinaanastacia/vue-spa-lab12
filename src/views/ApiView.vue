<template>
  <div>
    <h1>Данные с API</h1>
    <button @click="store.fetchUsers()" :disabled="store.isLoading" style="margin-bottom: 20px; padding: 10px;">
      {{ store.isLoading ? 'Загрузка...' : 'Загрузить пользователей' }}
    </button>
    
    <ul v-if="store.users.length">
      <li v-for="user in store.users" :key="user.id" style="margin-bottom: 10px;">
        <strong>{{ user.name }}</strong> - {{ user.email }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { useAppStore } from '@/store/store'
const store = useAppStore()
</script>