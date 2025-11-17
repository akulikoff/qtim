<template>
  <footer class="app-footer">
    <div class="container">
      <!-- Основной контент футера -->
      <div class="footer-top">
        <div class="logo">QTIM</div>

        <div class="footer-columns">
          <!-- Колонка 1 -->
          <div class="footer-column">
            <h3 class="column-title">Services</h3>
            <ul class="column-links">
              <li><a href="#" class="footer-link">Website development</a></li>
              <li><a href="#" class="footer-link">Mobile app development</a></li>
              <li><a href="#" class="footer-link">UI/UX Design</a></li>
            </ul>
          </div>

          <!-- Колонка 2 -->
          <div class="footer-column">
            <h3 class="column-title">Company</h3>
            <ul class="column-links">
              <li><a href="#" class="footer-link">About us</a></li>
              <li><a href="#" class="footer-link">Blog</a></li>
              <li><a href="#" class="footer-link">Careers</a></li>
            </ul>
          </div>

          <!-- Колонка 3 -->
          <div class="footer-column">
            <h3 class="column-title">Contact</h3>
            <ul class="column-links">
              <li><a href="#" class="footer-link">Contact us</a></li>
              <li><a href="mailto:hello@qtim.ru" class="footer-link">hello@qtim.ru</a></li>
              <li><a href="tel:+74951234567" class="footer-link">+7 495 123-45-67</a></li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Копирайт -->
      <div class="footer-bottom">
        <div class="copyright">© 2024 QTIM</div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  padding: 64px 0 32px;
  border-top: 1px solid #E5E5E5;
  background-color: #FFFFFF;
  color: #111111;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.footer-top {
  display: flex;
  flex-direction: column;
  gap: 40px;
  margin-bottom: 40px;
}

.logo {
  font-size: 20px;
  font-weight: 700;
  color: #111111;
}

.footer-columns {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
}

.footer-column {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.column-title {
  font-size: 16px;
  font-weight: 700;
  color: #111111;
  margin: 0;
}

.column-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer-link {
  font-size: 16px;
  color: #111111;
  text-decoration: none;
  opacity: 0.8;
}

.footer-link:hover {
  opacity: 1;
}

.footer-bottom {
  padding-top: 32px;
  border-top: 1px solid #E5E5E5;
  text-align: center;
}

.copyright {
  font-size: 16px;
  font-weight: 400;
  color: #111111;
}

/* Адаптив */
@media (max-width: 768px) {
  .footer-top {
    gap: 32px;
  }

  .footer-columns {
    grid-template-columns: 1fr; /* Колонки в столбик */
    gap: 32px;
  }

  .footer-bottom {
    padding-top: 24px;
  }
}
</style>