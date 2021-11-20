<template>
  <div
    class="cont-form-login px-4 px-md-5 py-5 mt-5 mt-md-0 d-flex flex-column justify-content-center align-items-center"
  >
    <p class="title text-center mb-5">Para abrir o gestionar solicitudes inicia sesión.</p>
    <form @submit="validateLogin" onsubmit="return false" class="login-form w-100">
      <div class="form-group mb-5">
        <label for="inputCedula">Cédula</label>
        <input
          type="number"
          v-model="login.cc"
          class="form-control"
          id="inputCedula"
          aria-describedby="numberHelp"
          required
          placeholder="123456789"
          autocomplete="off"
        />
      </div>
      <div class="form-group">
        <label for="inputPassword">Contraseña</label>
        <input
          type="password"
          v-model="login.password"
          class="form-control"
          id="inputPassword"
          required
          autocomplete="off"
          placeholder="Contraseña"          
        />
      </div>
      <div v-if="!loadingOn">
        <button
          type="submit"
          class="mt-5 btn btn-block btn-darkblue-1">
          Iniciar sesión
        </button>
      </div>
      <div v-else-if="loadingOn" class="spinner-border" role="status">
        <span class="sr-only">Loading...</span>
      </div>            
    </form>
    <router-link to="/emailrecovery" class="mt-3">
      ¿Olvidaste tu contraseña?
    </router-link>
    <small v-show="error.flag" class="alert-danger">{{ error.message }}</small>
  </div>
</template>

<script>
import { mapActions,mapState } from "vuex";
import serverConfig from "./../../services/config";

export default {
  name: "LoginValidate",
  components: {},
  data() {
    return {
      serverPath: serverConfig.permisosURL,
      error: {
        flag: false,
        class: "", //is-invalid
        message: "",
      },
      login: {
          cc: "",
          password: "",
        },
    }
  },
  computed: {
    ...mapState("modCore", ["user","loadingOn"]),
  },
  methods: {
    ...mapActions("modCore", [
      "actAuthLogin",
    ]),

     async validateLogin() {
      this.error.flag = false;
      this.error.class = "";
      let response = await this.actAuthLogin(this.login);
      //alert(JSON.stringify(response));
      if (response != true){
        this.error.flag = true;
        this.error.class = "is-invalid";
        this.error.message = "Los datos ingresados no son correctos";
      } 
      else{
        if(this.user.new_pass === 1){
          this.$router.push({ path: "/pwdrecovery" });
        }
        if(this.user.new_pass === 0){
          if(this.user.core_role_id === 2){
            this.$router.push({ path: "/select-module" }); 
          }else{
            this.$router.push({ path: "/on-boarding" });
          }
        }
        /*if(this.user.new_pass === 0 && this.user.on_boarding == false){
          this.$router.push({ path: "/solicitudes" });
        }*/
      }
    }
  },
};
</script>

<style lang="scss">
.page-login {
  .cont-form-login {
    background-color: #1c6776;
    border-radius: 25px;

    .title {
      color: #ffffff;
      font-size: 14px;
      line-height: 20px;

      @media (min-width: 576px) {
        font-size: 18px;
        line-height: 24px;
      }
    }

    .login-form {
      .form-group {
        label {
          color: #fff;
          font-size: 12px;
        }

        input[type="number"],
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