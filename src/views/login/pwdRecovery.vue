<template>
  <div class="page-recovery py-3" align="center">
    <div
      class="cont-form-recovery w-50 px-4 px-md-5 py-5 mt-5 mt-md-0 d-flex flex-column justify-content-center align-items-center"
    >
      <div class="cont-frist-icon mt-0 mb-0 d-none d-lg-block">
        <span class="icon-logovp"></span>
      </div>
      <p class="title text-center mb-3"><b>CREA UNA NUEVA CONTRASEÑA</b></p>
      <p class="title2 text-center mb-5">Recuerda que debe tener al menos 8 caracteres, una mayúscula, un número y un caracter especial ( ! . @ # $ % ... )</p>
      <form @submit="validatePwd" onsubmit="return false" class="recovery-form w-100">
        <div class="form-group mb-3 text-left">
          <label for="inputCedula">Nueva contraseña</label>
          <input
            type="password"
            v-model="pwd"
            class="form-control"
            id="inputCedula"
            aria-describedby="numberHelp"
            required
            autocomplete="off"
          />
        </div>
        <div class="form-group text-left">
          <label for="inputPassword">Confirmar contraseña</label>
          <input
            type="password"
            v-model="pwd2"
            class="form-control"
            id="inputPassword"
            required
            autocomplete="off"            
          />
        </div>
        <div class="form-group text-left">
          <div class="form-check form-check-inline">
            <input
              type="checkbox"
              v-model="tratamiento"
              class="form-control"
              id="tratamiento"
              required
              autocomplete="off"            
            />
            <label class="form-check-label" for="tratamiento">Tratamiento de datos</label>
          </div>
        </div>
        <div class="form-group text-left">
          <div class="form-check form-check-inline">
            <input
              type="checkbox"
              v-model="politica"
              class="form-control"
              id="privacidad"
              required
              autocomplete="off"            
            />
            <label class="form-check-label" for="privacidad">Politica de privacidad</label>
          </div>
        </div>
        <button
          type="submit"
          class="mt-5 btn btn-block btn-darkblue-1">
          Continuar
        </button>      
      </form>
      <router-link to="/">
        <button
          type="button"
          class="mt-5 btn btn-block btn-darkblue-1">
          Cancelar
        </button>
      </router-link>
      <div>
        <b-modal 
          ref="my-modal" 
          hide-footer 
          centered 
          title="Atención al mensaje:"
          no-close-on-backdrop
          @hidden="hideModal">
          <div class="d-block text-center">
            <h3>{{this.msjModal}}</h3>
          </div>
          <b-button class="mt-3" variant="outline-danger"
            block 
            @click="hideModal">
              Cerrar
          </b-button>
        </b-modal>
      </div>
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
      msjModal: '',
      error: {
        flag: false,
        class: "", //is-invalid
        message: "",
      },
      pwd: '',
      pwd2: '',
      tratamiento: '',
      politica: ''
    }
  },
  components: {},
  methods: {
    ...mapActions("modCore", [
      "actPwdNew",
    ]),

    async validatePwd() {
      this.error.flag = false;

      if(this.pwd == this.pwd2){
        if(this.pwd.length > 7){
          
          let data = {
            'new_password': this.pwd
          }

          let response = await this.actPwdNew(data);

          //alert(JSON.stringify(response));
          
          if(response.message == true){
            this.showModal('La contraseña quedó actualizada',1);
          }
          else{
            this.error.flag = true;
            this.error.class = "is-invalid";
            this.error.message = "Error: "+response.message;
          }

        }
        else{
          this.error.flag = true;
          this.error.class = "is-invalid";
          this.error.message = "La contraseña debe contener al menos 8 caracteres";
        }
      }
      else{
        this.error.flag = true;
        this.error.class = "is-invalid";
        this.error.message = "Las contraseñas no coinciden, por favor rectificar";
      }
    },

    showModal(msj,flag) {
      this.msjModal = msj;
      this.flagPath = flag;
      this.$refs['my-modal'].show()
    },
    hideModal() {
      this.$refs['my-modal'].hide()
      if(this.flagPath == 1){
        this.$router.push({ path: '/' });
      }
    },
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