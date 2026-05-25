<template>
  <nav class="navbar">
    <div class="nav-container">
      <router-link to="/" class="nav-logo">🚀 Vue SPA</router-link>
      <div class="nav-links">
        <router-link to="/" class="nav-link" active-class="active">Главная</router-link>
        <router-link to="/users" class="nav-link" active-class="active">Пользователи</router-link>
        <router-link to="/contact" class="nav-link" active-class="active">Контакты</router-link>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background: linear-gradient(135deg, #42b883, #35495e);
  padding: 1rem 2rem;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}
.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.nav-logo {
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  text-decoration: none;
}
.nav-links {
  display: flex;
  gap: 1.5rem;
}
.nav-link {
  color: rgba(255,255,255,0.9);
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 5px;
  transition: all 0.3s;
}
.nav-link:hover,
.nav-link.active {
  background: rgba(255,255,255,0.2);
  color: white;
}
</style>