<template>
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
      <router-link
        to="/on-boarding"
        class="mt-5 btn btn-block btn-darkblue-1">
        Iniciar sesión
      </router-link>
      <!--button type="submit" class="mt-5 btn btn-block btn-darkblue-1">Iniciar sesión</button-->
    </form>
    <a href="#" class="mt-3">¿Olvidaste tu contraseña?</a>
  </div>
</template>

<script>
export default {
  name: "LoginValidate",
  components: {},
};
</script>

<style lang="scss">
.page-login {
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