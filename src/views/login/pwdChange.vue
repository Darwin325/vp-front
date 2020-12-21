<template>
  <div id="page-pwdchange" class="d-flex">
    <MainBarMenu />
    <div class="layout-content container-fluid div1">
      <HeadingUser />      
      <div class="page-pwdchange py-3" align="center">
        <div
          class="cont-form-recovery w-50 px-4 px-md-5 py-5 mt-5 mt-md-0 d-flex flex-column justify-content-center align-items-center"
        >
          <p class="title text-center mb-3"><b>CAMBIAR CONTRASEÑA</b></p>
          <p class="title2 text-center mb-5">Recuerda que debe tener al menos 8 caracteres, una mayúscula, un número y un caracter especial ( ! . @ # $ % ... )</p>
          <form @submit="validatePwd" onsubmit="return false" class="recovery-form w-100">
            <div class="form-group mb-2 text-left">
              <label for="inputCedula">Actual contraseña</label>
              <input
                type="password"
                v-model="pwdCurrent"
                class="form-control"
                id="inputCedula"
                aria-describedby="numberHelp"
                placeholder="Escribe tu actual contraseña..."
                required
                autocomplete="off"
              />
            </div>
            <div class="form-group mb-2 text-left">
              <label for="inputCedula">Nueva contraseña</label>
              <input
                type="password"
                v-model="pwd"
                class="form-control"
                id="inputCedula"
                aria-describedby="numberHelp"
                placeholder="Escribe tu nueva contraseña..."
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
                placeholder="Confirma nueva contraseña..."
                required
                autocomplete="off"
              />
            </div>
            <button
              type="submit"
              class="mt-5 btn btn-block btn-darkblue-1">
              Cambiar
            </button>
          </form>
          <router-link to="/profile">
            <button
                type="button"
                class="mt-5 btn btn-block btn-darkblue-1">
                Volver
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
          <small v-show="error.flag" class="alert-danger">
            {{ error.message }}
          </small>
        </div>
      </div>
      <div class="mb-menu"></div>
    </div>
  </div>
</template>

<script>
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";
import { mapActions } from "vuex";
import serverConfig from "./../../services/config";

export default {
  name: "PwdChange",
  components: {
    MainBarMenu,
    HeadingUser,
  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
      
      error: {
        flag: false,
        class: "", //is-invalid
        message: "",
      },
      pwdCurrent: '',
      pwd: '',
      pwd2: '',
      msjModal: '',
    }
  },
  methods: {
    ...mapActions("modCore", [
      "actPwdChange",
    ]),

    checkPassword(inputtxt){
      var passw=  /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,12}$/;
      if(inputtxt.match(passw)){       
        return true;
      }
      else{      
        return false;
      }
    },

    async validatePwd() {
      this.error.flag = false;

      if(this.pwdCurrent.length > 0){
        if(this.pwd == this.pwd2){
          if(this.checkPassword(this.pwd) == true){

            let data = {
              'current_password': this.pwdCurrent,
              'new_password': this.pwd
            };

            let response = await this.actPwdChange(data);
            
            if(response.status == '500'){
              this.error.flag = true;
              this.error.class = "is-invalid";
              this.error.message = "Error: "+response.message;
            }
            
            if(response.status == '200'){
              this.showModal('La contraseña quedó actualizada',1);
            }
            //alert(JSON.stringify(response));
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
      }
      else{
        this.error.flag = true;
        this.error.class = "is-invalid";
        this.error.message = "Debe ingresar la contraseña actual";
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
        this.$router.push({ path: '/profile' });
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.page-pwdchange {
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