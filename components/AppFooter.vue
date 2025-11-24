<template>
  <footer class="app-footer">
    <div class="container">
      <div class="footer-content">
        <!-- Левая часть -->
        <div class="footer-left">
          <p class="footer-label">Is there a project?</p>
          <h2 class="footer-title">
            Let's work<br>
            together
          </h2>
        </div>

        <!-- Правая часть -->
        <div class="footer-right">
          <div class="contact-block">
            <p class="contact-label">For all questions</p>
            <a
              href="tel:+79202780068"
              class="contact-phone"
              >+7 (920) 278–00–68</a
            >
            <a
              href="mailto:qtim@agency.com"
              class="contact-email"
              >qtim@agency.com</a
            >
          </div>

          <div class="office-block">
            <p class="office-label">Office in Russia</p>
            <p class="office-address">
              139 Ruben Station Lake<br>
              Drew, NM 52678
            </p>
            <button
              class="map-button"
              aria-label="Show on map"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                  fill="currentColor"
                />
              </svg>
            </button>
          </div>

          <div class="office-block">
            <p class="office-label">Office in Dubai</p>
            <p class="office-address">
              139 Ruben Station Lake<br>
              Drew, NM 52678
            </p>
            <button
              class="map-button"
              aria-label="Show on map"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                  fill="currentColor"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Нижняя часть -->
      <div class="footer-bottom">
        <div class="footer-socials-bottom">
          <a
            href="#"
            class="footer-link"
            >Facebook</a
          >
          <a
            href="#"
            class="footer-link"
            >Instagram</a
          >
          <a
            href="#"
            class="footer-link"
            >Telegram</a
          >
        </div>
        <div class="footer-links">
          <a
            href="#"
            class="footer-link"
            >Behance</a
          >
          <a
            href="#"
            class="footer-link"
            >Linkedin</a
          >
          <a
            href="#"
            class="footer-link"
            >Privacy Policy</a
          >
        </div>
      </div>
    </div>
    <div class="go-button-wrapper">
      <button class="go-button">Go</button>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  background: linear-gradient(180deg, #d4b5f6 0%, #c9a8f3 100%);
  padding: 80px 0 0;
  color: #111111;
  font-family: 'Inter', sans-serif;
  position: relative;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  gap: 60px;
  margin-bottom: 100px;
}

/* Левая часть */
.footer-left {
  flex: 1;
  max-width: 500px;
}

.footer-label {
  font-size: 16px;
  font-weight: 400;
  margin: 0 0 40px 0;
  opacity: 0.8;
}

.footer-title {
  font-size: 80px;
  font-weight: 400;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
  line-height: 1.1;
  margin: 0 0 80px 0;
  color: #111111;
}

.footer-socials {
  display: flex;
  gap: 32px;
}

.social-link {
  font-size: 16px;
  font-weight: 400;
  color: #111111;
  text-decoration: none;
  opacity: 0.8;
  transition: opacity 0.2s;
}

.social-link:hover {
  opacity: 1;
}

/* Правая часть */
.footer-right {
  display: flex;
  flex-direction: column;
  gap: 40px;
  flex: 1;
  max-width: 400px;
}

.contact-block,
.office-block {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.contact-label,
.office-label {
  font-size: 14px;
  font-weight: 400;
  margin: 0;
  opacity: 0.6;
}

.contact-phone {
  font-size: 20px;
  font-weight: 500;
  color: #111111;
  text-decoration: none;
  margin-top: 4px;
}

.contact-email {
  font-size: 16px;
  font-weight: 400;
  color: #111111;
  text-decoration: none;
  opacity: 0.8;
}

.office-address {
  font-size: 16px;
  font-weight: 400;
  line-height: 1.5;
  margin: 4px 0 8px 0;
  opacity: 0.8;
}

.map-button {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #111111;
  color: #ffffff;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s;
}

.map-button:hover {
  transform: scale(1.05);
}

/* Нижняя часть */
.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 60px;
}

.footer-socials-bottom {
  display: flex;
  gap: 32px;
}

.footer-links {
  display: flex;
  gap: 32px;
}

.go-button-wrapper {
  position: absolute;
  left: 50%;
  bottom: 0;
  transform: translateX(-50%);
  width: 280px;
  height: 140px;
  overflow: hidden;
}

.go-button {
  width: 280px;
  height: 280px;
  padding-bottom: 9rem;
  border-radius: 50%;
  background-color: #111111;
  color: #ffffff;
  border: 4px solid rgba(255, 255, 255, 0.2);
  font-size: 28px;
  font-weight: 400;
  cursor: pointer;
  transition: transform 0.2s;
  position: absolute;
  top: 0;
  left: 0;
}

.go-button:hover {
  border: 4px solid rgba(255, 255, 255, 0.4);
}

.footer-link {
  font-size: 16px;
  font-weight: 400;
  color: #111111;
  text-decoration: none;
  opacity: 0.8;
  transition: opacity 0.2s;
}

.footer-link:hover {
  opacity: 1;
}

/* Адаптив */
@media (max-width: 968px) {
  .footer-content {
    flex-direction: column;
    gap: 60px;
    margin-bottom: 100px;
  }

  .footer-left,
  .footer-right {
    max-width: 100%;
  }

  .footer-title {
    font-size: 56px;
    margin-bottom: 60px;
  }

  .footer-bottom {
    flex-direction: column;
    gap: 40px;
    align-items: flex-start;
    padding-bottom: 80px;
  }

  .footer-socials-bottom,
  .footer-links {
    flex-wrap: wrap;
  }
}

@media (max-width: 640px) {
  .app-footer {
    padding: 60px 0 40px;
  }

  .footer-title {
    font-size: 40px;
    margin-bottom: 40px;
  }

  .footer-label {
    margin-bottom: 24px;
  }

  .footer-socials {
    gap: 24px;
  }

  .footer-content {
    margin-bottom: 80px;
  }

  .go-button-wrapper {
    width: 200px;
    height: 100px;
  }

  .go-button {
    width: 200px;
    height: 200px;
    font-size: 20px;
  }
}
</style>
