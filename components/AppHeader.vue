<template>
  <header class="app-header">
    <div class="container">
      <NuxtLink
        to="/"
        class="logo"
        >QTIM</NuxtLink
      >

      <div class="nav-and-buttons">
        <nav class="nav">
          <span class="nav-link">Works</span>
          <span class="nav-link">About</span>
        </nav>

        <div class="header-buttons">
          <button class="lang-switch-btn">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 512 512"
            >
              <!-- Icon from Circle Flags by HatScripts - https://github.com/HatScripts/circle-flags/blob/gh-pages/LICENSE -->
              <mask id="circleFlagsEn0">
                <circle
                  cx="256"
                  cy="256"
                  r="256"
                  fill="#fff"
                />
              </mask>
              <g mask="url(#circleFlagsEn0)">
                <path
                  fill="#eee"
                  d="m0 0l8 22l-8 23v23l32 54l-32 54v32l32 48l-32 48v32l32 54l-32 54v68l22-8l23 8h23l54-32l54 32h32l48-32l48 32h32l54-32l54 32h68l-8-22l8-23v-23l-32-54l32-54v-32l-32-48l32-48v-32l-32-54l32-54V0l-22 8l-23-8h-23l-54 32l-54-32h-32l-48 32l-48-32h-32l-54 32L68 0z"
                />
                <path
                  fill="#0052b4"
                  d="M336 0v108L444 0Zm176 68L404 176h108zM0 176h108L0 68ZM68 0l108 108V0Zm108 512V404L68 512ZM0 444l108-108H0Zm512-108H404l108 108Zm-68 176L336 404v108z"
                />
                <path
                  fill="#d80027"
                  d="M0 0v45l131 131h45zm208 0v208H0v96h208v208h96V304h208v-96H304V0zm259 0L336 131v45L512 0zM176 336L0 512h45l131-131zm160 0l176 176v-45L381 336z"
                />
              </g>
            </svg>
          </button>

          <button class="cta-button">Let's work</button>
        </div>
      </div>
    </div>
  </header>
</template>
<script setup lang="ts"></script>
<style scoped>
.app-header {
  padding: 24px 0;
  border-bottom: 1px solid #e5e5e5;
  background-color: #ffffff;
}

.container {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 20px;
  font-weight: 700;
  color: #111111;
  text-decoration: none;
}

.nav-and-buttons {
  display: flex;
  align-items: center;
  gap: 24px;
}

.nav {
  display: flex;
  gap: 24px;
}

.nav-link {
  font-size: 16px;
  font-weight: 500;
  color: #111111;
  text-decoration: none;
}

.nav-link:hover {
  opacity: 0.8;
}

.header-buttons {
  display: flex;
  align-items: center;
  gap: 16px;
}

.lang-switch-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #f0f0f0; /* или другой фон по макету */
  border: 1px solid #e5e5e5;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 14px;
  color: #111111;
}

.lang-switch-btn:hover {
  background-color: #e5e5e5;
}

.cta-button {
  padding: 10px 24px;
  border-radius: 24px; /* скругление */
  background-color: #111111; /* черная */
  color: white;
  text-decoration: none;
  font-size: 16px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.cta-button:hover {
  background-color: #333333; /* чуть светлее при наведении */
}

/* Адаптив */
@media (max-width: 768px) {
  .container {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .nav-and-buttons {
    width: 100%;
    justify-content: space-between;
  }

  .nav {
    gap: 16px;
  }

  .header-buttons {
    gap: 12px;
  }

  .cta-button {
    padding: 8px 16px;
    font-size: 14px;
  }
}
</style>
