<template>
  <div>
    <h1>Форма отправки (POST запрос)</h1>
    <form @submit.prevent="store.submitForm" style="max-width: 400px;">
      <div style="margin-bottom: 15px;">
        <input 
          v-model="store.formTitle" 
          placeholder="Заголовок" 
          required 
          style="width: 100%; padding: 8px;"
        />
      </div>
      <div style="margin-bottom: 15px;">
        <input 
          v-model="store.formBody" 
          placeholder="Текст сообщения" 
          required 
          style="width: 100%; padding: 8px;"
        />
      </div>
      <button type="submit" style="padding: 10px 20px; background: #42b883; color: white; border: none; cursor: pointer;">
        Отправить
      </button>
    </form>
  </div>
</template>

<script setup>
import { useAppStore } from '@/store/store'
const store = useAppStore()
</script>