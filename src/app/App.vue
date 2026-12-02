<template>
  <div class="app">
    <header class="header">
      <div class="header-inner">
        <RouterLink class="brand" :to="{ name: 'client' }">Круг</RouterLink>
        <nav aria-label="Разделы приложения">
          <RouterLink :to="{ name: 'client' }">Клиентам</RouterLink>
          <RouterLink :to="{ name: 'cafe' }">Кафе</RouterLink>
          <RouterLink :to="{ name: 'admin' }">Админка</RouterLink>
        </nav>
      </div>
    </header>
    <main class="content">
      <RouterView />
    </main>
  </div>
</template>

<style>
:root {
  font-family: system-ui, sans-serif;
  color: #202625;
  background: #f7f8f6;
  font-synthesis: none;
}
body { margin: 0; }
a { color: inherit; }
.header { background: #fff; border-bottom: 1px solid #e2e8e3; }
.header-inner { max-width: 960px; margin: auto; padding: 1rem 1.5rem; display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; }
.brand { font-weight: 700; text-decoration: none; font-size: 1.25rem; }
nav { display: flex; gap: 1rem; flex-wrap: wrap; }
nav a { color: #52615b; text-decoration: none; }
nav a.router-link-exact-active { color: #187755; font-weight: 600; }
a:focus-visible { outline: 2px solid #187755; outline-offset: 4px; }
.content { max-width: 960px; margin: 0 auto; padding: 3rem 1.5rem; }
h1 { margin: 0 0 0.75rem; }
p { color: #52615b; line-height: 1.5; }
</style>
