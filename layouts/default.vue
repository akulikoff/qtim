<template>
  <div class="layout">
    <AppHeader />

    <main class="main">
      <slot />
    </main>

    <AppFooter />
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.container {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 20px;
}

.header {
  padding: 20px 0;
  border-bottom: 1px solid #e5e5e5;
}

.header .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 20px;
  font-weight: 700;
  color: #111;
  text-decoration: none;
}

.nav-link {
  color: #111;
  text-decoration: none;
  font-weight: 500;
}

.main {
  flex: 1;
  padding: 40px 0;
}

.footer {
  padding: 30px 0;
  border-top: 1px solid #e5e5e5;
  color: #111;
}

.footer .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

@media (max-width: 768px) {
  .footer .container {
    flex-direction: column;
    gap: 10px;
  }
}
</style>
