<template>
  <div class="page-recovery py-3" align="center">
    <div
      class="cont-form-recovery w-50 px-4 px-md-5 py-5 mt-1 mt-md-0 d-flex flex-column justify-content-center align-items-center"
    >
      <!-- <div class="cont-frist-icon mt-0 mb-0 d-none d-lg-block">
        <span class="icon-logovp"></span>
      </div> -->
      <div class="cont-frist-icon " align="center">
        <img class="image" src="../../assets/images/login/master_isotipo_VP.svg" alt="logo" />
      </div>
      <p class="title text-center mb-1"><b>CREA UNA NUEVA CONTRASEÑA</b></p>
      <p class="title2 text-center mb-2">Recuerda que debe tener al menos 8 y maximo 12 caracteres, una mayúscula, un número y un caracter especial ( ! . @ # $ % ... )</p>
      <form @submit="validatePwd" onsubmit="return false" class="recovery-form">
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
        <div class="row pl-4">
          <div class="col-1 text-right form-check">
            <input
              type="checkbox"
              v-model="tratamiento"
              class="form-check-input"
              id="tratamiento"
              autocomplete="off"
              required
            />
          </div>
          <div class="col-10 text-left pl-0">
            <label class="form-check-label" for="tratamiento">
              <p class="title2">Tratamiento de datos
              <b-button v-b-modal.modal-1 class="btn btn-outline-light">
                ver
              </b-button>
              </p>
            </label>
          </div>
        </div>
        <div class="row pl-4">
          <div class="col-1 form-check">
            <input
              type="checkbox"
              v-model="politica"
              class="form-check-input"
              id="privacidad"
              autocomplete="off"
              required
            />
          </div>
          <div class="col-10 text-left pl-0">
            <label for="privacidad">
              <p class="title2">Politica de privacidad
                <b-button v-b-modal.modal-2 class="btn btn-outline-light"> 
                  ver
                </b-button>
              </p>
            </label>
          </div>
        </div>
        <div v-if="!loadingOn">
          <button
            type="submit"
            class="m-0 mt-1  mb-2  btn-block btn btn_search">
            <span class="cta" style="margin: auto; color: rgb(255, 255, 255);"> Continuar</span>
          </button>
        </div>
        <div v-else-if="loadingOn" class="spinner-border" role="status">
          <span class="sr-only">Loading...</span>
        </div>
      </form>
      <router-link to="/">
        <button
          style="background: red;"
          type="button"
          class="mt-1 m-0  btn btn-block  btn_search">
          <span class="cta" style="margin: auto; color: rgb(255, 255, 255);">Cancelar</span>
        </button>
      </router-link>
      <div>
        <b-modal id="modal-1" title="Politica de tratamiento de datos" size="xl">
          <b-img
            fluid 
            alt="Responsive image"
            :src="serverPath+'/docs/data_treatment.pdf'"
          >
          </b-img>
        </b-modal>
        <b-modal id="modal-2" title="Politica de privacidad de datos" size="xl">
          <b-img
            fluid 
            alt="Responsive image"
            :src="serverPath+'/docs/privacy_policy.pdf'"
          >
          </b-img>
        </b-modal>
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
import { mapActions,mapState } from "vuex";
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
  computed: {
    ...mapState("modCore", ["user","loadingOn"]),
  },
  methods: {
    ...mapActions("modCore", [
      "actPwdNew",
    ]),

    async validatePwd() {
      this.error.flag = false;

      if(this.pwd == this.pwd2){
        if(this.checkPassword(this.pwd) == true){
          
          let data = {
            'new_password': this.pwd,
            'data_treatment': 1,
            'privacy_policy': 1
          }

          let response = await this.actPwdNew(data);

          //alert(JSON.stringify(response));
          
          if(response.message == true){
            this.showModal('La contraseña quedó actualizada',1);
          }
          else{
            this.error.flag = true;
            this.error.class = "is-invalid";
            this.error.message = "Error: "+response.detail.new_password+ " por favor valide que tenga mayusculas, caracter especial y minimo 8 caracteres.";
          }

        }
        else{
          this.error.flag = true;
          this.error.class = "is-invalid";
          this.error.message = "La contraseña no cumple con las reglas";
        }
      }
      else{
        this.error.flag = true;
        this.error.class = "is-invalid";
        this.error.message = "Las contraseñas no coinciden, por favor rectificar";
      }
    },

    checkPassword(inputtxt){
      var passw=  /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,12}$/;
      if(inputtxt.match(passw)){       
        return true;
      }
      else{      
        return false;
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
    color: #000000;
  }
  .cont-form-recovery {
    background-color: #1c6776;
    border-radius: 25px;

    .title {
      color: #000000;
      font-size: 18px;
      line-height: 18px;
      @media (min-width: 576px) {
        font-size: 18px;
        line-height: 18px;
      }
    }
    .title2 {
      color: #000000;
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
     // min-height: 100%;
    }
  }
}
</style>
