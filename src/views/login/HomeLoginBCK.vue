<template>
  <div id="app">
    <div class="page-login py-3">
      <div class="container">
        <div class="row">
          <div class="col-12 col-md-6 col-lg-7 col-xl-8">
            <div class="cont-login-text d-flex flex-column justify-content-around mt-0 mt-md-5">
              <div class="cont-title">
                <p class="title-1 mb-0">¡Bienvenido a tu</p>
                <p class="title-2 mb-0">Virtual Partner!</p>
                <p
                  class="desc mt-5 pr-0 pr-md-5"
                >Si quieres información sobre tus permisos sindicales, procesos disciplinarios o derechos de petición, introduce tu cédula.</p>
              </div>
              <!-- .cont-title -->
              <form
                action="#"
                class="form-identification mt-5 mb-0 mb-md-5 d-flex flex-column flex-md-row align-items-center"
              >
                <div class="form-group position-relative mr-0 mr-md-5 mb-4 mb-md-0">
                  <label for="identification">Cédula</label>
                  <input id="identification" type="text" required="required" />
                </div>
                <button class="btn d-flex align-items-center px-4">
                  <span class="mr-3">Buscar</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M17.0909 15.9075L13.9992 12.8409C15.1993 11.3445 15.7804 9.44527 15.6232 7.5336C15.466 5.62194 14.5822 3.84317 13.1538 2.56306C11.7253 1.28294 9.86069 0.59878 7.94329 0.651247C6.02589 0.703714 4.20146 1.48882 2.84514 2.84514C1.48882 4.20146 0.703714 6.02589 0.651247 7.94329C0.59878 9.86069 1.28294 11.7253 2.56306 13.1538C3.84317 14.5822 5.62194 15.466 7.5336 15.6232C9.44527 15.7804 11.3445 15.1993 12.8409 13.9992L15.9075 17.0659C15.985 17.144 16.0772 17.206 16.1787 17.2483C16.2803 17.2906 16.3892 17.3124 16.4992 17.3124C16.6092 17.3124 16.7181 17.2906 16.8197 17.2483C16.9212 17.206 17.0134 17.144 17.0909 17.0659C17.2411 16.9105 17.325 16.7028 17.325 16.4867C17.325 16.2706 17.2411 16.0629 17.0909 15.9075ZM8.16585 13.9992C7.01213 13.9992 5.88432 13.6571 4.92503 13.0161C3.96574 12.3751 3.21807 11.4641 2.77656 10.3982C2.33505 9.33227 2.21953 8.15938 2.44461 7.02783C2.66969 5.89627 3.22526 4.85687 4.04106 4.04107C4.85687 3.22526 5.89627 2.66969 7.02783 2.44461C8.15938 2.21953 9.33227 2.33505 10.3982 2.77656C11.4641 3.21807 12.3751 3.96574 13.0161 4.92503C13.6571 5.88432 13.9992 7.01213 13.9992 8.16585C13.9992 9.71295 13.3846 11.1967 12.2906 12.2906C11.1967 13.3846 9.71295 13.9992 8.16585 13.9992Z"
                      fill="white"
                    />
                  </svg>
                </button>
              </form>
              <div class="cont-img text-center mt-0 mt-md-5">
                <img src="@/assets/images/login/computer.svg" class="mt-5" alt="computer" />
              </div>
            </div>
            <!-- .cont-login-text -->
          </div>
          <!-- .col -->
          <div class="col-12 col-md-6 col-lg-5 col-xl-4">
            <div
              class="cont-form-login px-4 px-md-5 py-5 mt-5 mt-md-0 d-flex flex-column justify-content-center align-items-center"
            >
              <p class="title text-center mb-5">Para abrir o gestionar solicitudes inicia sesión.</p>
              <form class="login-form w-100" action="#">
                <div class="form-group mb-5">
                  <label for="inputEmail">Correo electrónico</label>
                  <input
                    type="email"
                    class="form-control"
                    id="inputEmail"
                    aria-describedby="emailHelp"
                    required="required"
                    placeholder="ejemplo@ab-inbev.com"
                  />
                </div>
                <div class="form-group">
                  <label for="inputPassword">Contraseña</label>
                  <input
                    type="password"
                    class="form-control"
                    id="inputPassword"
                    required="required"
                    autocomplete="off"
                    placeholder="Contraseña"
                  />
                </div>
                <button type="submit" class="mt-5 btn btn-block btn-darkblue-1">Iniciar sesión</button>
              </form>
              <a href="#" class="mt-3">¿Olvidaste tu contraseña?</a>
            </div>
            <!-- .cont-form-login -->
          </div>
          <!-- .col -->
        </div>
        <!-- .row -->
      </div>
      <!-- .container -->
    </div>
    <!-- .page-login -->
  </div>
</template>

<script>
export default {
  name: "Login",
  components: {},
};
</script>

<style lang="scss">
.page-login {
  .cont-login-text {
    .cont-title {
      color: #1c3a4e;
      .title-1 {
        font-size: 32px;
      }
      .title-2 {
        font-weight: bold;
        font-size: 34px;
        line-height: 36px;

        @media (min-width: 768px) {
          font-size: 80px;
          line-height: 80px;
        }
      }
    }
    .form-identification {
      .form-group {
        label {
          position: absolute;
          color: #454545;
          font-size: 12px;
          background-color: #ffffff;
          padding: 4px;
          top: -16px;
          left: 10px;
        }
        input[type="text"] {
          height: 36px;
          border: 1px solid #454545;
          border-radius: 4px;
          padding: 0 10px;
        }
      }
      button {
        background: #269887;
        color: #ffffff;
        border-radius: 50px;
        height: 36px;
        font-size: 16px;

        &:hover {
          background: darken(#269887, 5);
        }
      }
    }
  }

  .cont-form-login {
    background-color: #1c6776;
    border-radius: 25px;

    .title {
      color: #ffffff;
      font-size: 18px;
      line-height: 24px;

      @media (min-width: 576px) {
        font-size: 24px;
        line-height: 30px;
      }
    }

    .login-form {
      .form-group {
        label {
          color: #fff;
          font-size: 12px;
        }

        input[type="email"],
        input[type="password"] {
          height: 36px;
          border: 0;
          border-radius: 4px;
          outline: 0;
          font-size: 14px;

          &:focus {
            outline: 0;
          }

          &::placeholder {
            color: #bbbbbb;
            font-style: italic;
          }
        }
      }
    }

    a {
      font-size: 1.2rem;
      color: #ffffff;
    }

    @media (min-width: 768px) {
      min-height: 100%;
    }
  }
}
</style>