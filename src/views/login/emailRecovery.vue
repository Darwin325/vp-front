<template>
  <div class="page-recovery py-3" align="center">
    <div
      class="cont-form-recovery w-50 px-4 px-md-5 py-5 mt-5 mt-md-0 d-flex flex-column justify-content-center align-items-center"
    >
      <div class="cont-frist-icon mt-0 mb-0 d-none d-lg-block">
        <span class="icon-logovp"></span>
      </div>
      <p class="title text-center mb-3"><b>RECUPERAR CONTRASEÑA</b></p>
      <p class="title2 text-center mb-5">Ingresa tu correo electronico corporativo</p>
      <form @submit="validatePwd" onsubmit="return false" class="recovery-form w-100">
        <div class="form-group mb-5 text-left">
          <label for="inputCedula">Email</label>
          <input
            type="email"
            v-model="email"
            class="form-control"
            id="inputCedula"
            aria-describedby="numberHelp"
            required
            autocomplete="off"
          />
        </div>
        <button
          type="submit"
          class="mt-5 btn btn-block btn-darkblue-1">
          Recuperar
        </button>      
      </form>
      <router-link to="/">
        <button
            type="button"
            class="mt-5 btn btn-block btn-darkblue-1">
            Volver
          </button>
      </router-link>
      <small v-show="error.flag" class="alert-danger">{{ error.message }}</small>
    </div>
  </div>
</template>

<script>
import { mapActions } from "vuex";
import serverConfig from "./../../services/config";

export default {
  name: "PwdRecovery",
  data() {
    return {
      serverPath: serverConfig.permisosURL,
      success: {
        flag: false,
        class: "", //is-valid
        message: "",
      },
      error: {
        flag: false,
        class: "", //is-invalid
        message: "",
      },
      email: '',
    }
  },
  components: {},
  methods: {
    ...mapActions("modCore", [
      "actEmailRecovery",
    ]),

    async validatePwd() {

      let data = {
              'email': this.email,             
            };

      this.actEmailRecovery(data).then((response) =>{
                if(response.status == '500'){
                  this.error.flag = true;
                  this.error.class = "is-invalid";
                  this.error.message = "Error: "+response.message;
                }
                if(response.status == '200'){
                  this.success.flag = true;
                  this.success.class = "is-invalid";                  
                  this.success.message = "La contraseña quedó actualizada";
                }
                //alert(JSON.stringify(response));
              }).catch((response) => {
              this.error.flag = true;
              this.error.class = "is-invalid";
              this.error.message = "No se pudo conectar al servicio: "+response;
            });
    }
  },
};
</script>

<style lang="scss">
.page-recovery {
  .cont-frist-icon {
    font-size: 80px;
    color: #ffffff;
  }
  .cont-form-recovery {
    background-color: #1c6776;
    border-radius: 25px;

    .title {
      color: #ffffff;
      font-size: 18px;
      line-height: 18px;

      @media (min-width: 576px) {
        font-size: 18px;
        line-height: 18px;
      }
    }
    .title2 {
      color: #ffffff;
      font-size: 12px;
      line-height: 14px;

      @media (min-width: 576px) {
        font-size: 12px;
        line-height: 14px;
      }
    }
    .recovery-form {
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