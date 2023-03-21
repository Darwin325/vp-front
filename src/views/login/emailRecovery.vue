<template>
  <div id="app" class="page-recovery" align="center">
    <div  class="cont-form-recovery" >
       <router-link to="/" style="color:#7A7CFF;position: absolute;
 left: 18px; font-weight:900;align-items: left;top:20px;left:20px"  >
 <img class="image" src="../../assets/images/login/left_arrow.svg" alt="left arrow" />
      <span> Volver al inicio</span>
       </router-link>
      <div class="cont-frist-icon " align="center">
       
         <img class="image" src="../../assets/images/login/master_isotipo_VP.svg" alt="logo" />
       
      </div>
      <h2 style="color: #425777;"><b>Recuperar contraseña</b></h2>
      <p class="body_regular text-center mb-5" style="color: #607D8B;">Ingresa tu correo electrónico corporativo</p>
      <form @submit="validatePwd" onsubmit="return false" class="recovery-form">
        <div class="baseline_box"  id="baseline_boxpwdCurrent">
            <input
            type="email"
            v-model="email"
            class="input-text"
            id="inputCedula"
            aria-describedby="numberHelp"
            required
            autocomplete="off"
            placeholder="Correo electrónico"
            @click="changeborder(true)"
            @blur="changeborder(false)" 
          />
           <label  class="label-helper"  for="inputCedula">Correo electrónico</label>
                 
        </div>
        <div >
        <button v-if="!loadingOn"
          type="submit"
          class="btn btn_search">
          <span class="cta" style="margin:auto;color: #FFFFFF;">Recuperar</span>
        </button>
        <button v-else-if="loadingOn"  role="status" class="btn btn_search">
          <img class="ner-logo"  src="../../assets/images/login/master_isotipo_VP.svg" style="margin:auto;width:20px; height:20px;"  alt="logo" />
          <span class="sr-only">Loading...</span>
        </button>
        </div>
        
      </form>
      
      <small v-show="error.flag" class="alert-danger">{{ error.message }}</small>
    </div>
    <div>
      <b-modal 
        ref="my-modal" 
       
        centered 
        id="modal-1" class="mymodal"
        title=""
        no-close-on-backdrop
        hide-footer="false"
        @hidden="hideModal">
        <div style="margin-top:15%;">
       <h3 class=" mb-12 title-card" style="color: #263238;">{{this.msjModal}}</h3>
         </div>
        <button 
                type="button" 
                class=" btn button-primary btn_return" @click="hideModal">
                <span class="cta">Volver</span>
        </button>
      </b-modal>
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
      msjModal: '',
    }
  },
  components: {},
  computed: {
    ...mapState("modCore", ["loadingOn"]),
  },
  methods: {
    ...mapActions("modCore", [
      "actEmailRecovery",
    ]),
  changeborder(change){
      if(change){
        document.getElementById("baseline_boxpwdCurrent").style.borderColor = "#5D5FEF";
      }else{
        document.getElementById("baseline_boxpwdCurrent").style.borderColor = "#78909C";
      } 
    },
    async validatePwd() {

      let data = {
              'email': this.email,             
            };

      this.actEmailRecovery(data).then((response) =>{
          if(response.status == '500'){
            this.showModal('¡Correo no encontrado!, por favor revisar o informar al administrador de VirtualPartner',0);
          }
          if(response.status == '200'){
            this.showModal('Se envio a su correo una contraseña temporal, por favor revise su buzon',1);
          }                
        }).catch((response) => {
        this.error.flag = true;
        this.error.class = "is-invalid";
        this.error.message = "No se pudo conectar al servicio: "+response;
      });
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
  width: 100%;
  // height: auto;
  height: 100%;
  background: url("../../assets/images/login/3_login.svg") ;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  position: fixed;
  overflow: scroll;
  .cont-frist-icon {
    font-size: 80px;
    color: #ffffff;
  }
  .cont-form-recovery {

      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding: 28px;
      position: absolute;
      width: 621px;
      height: fit-content;
      left: calc(50% - 621px/2 + 0.5px);
      top: 20.56%;
      bottom: 20.56%;
      background: #ffffff;
      box-shadow: inset 0px -1px 0px #CFD8DC;
      border-radius: 24px;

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
          color: #000;
          font-size: 12px;
        }
        input {
          border: 1px solid #000 !important;
        }

        
   /*     input[type="email"] {
         position: static;
width: 375px;
height: 44px;
left: calc(50% - 375px/2);
top: calc(50% - 52px/2);
font-size: 16px;
line-height: 28px;
color: #78909C;

background: #FFFFFF;
border: 1px solid #B0BEC5;
box-sizing: border-box;
border-radius: 8px;

          &:focus {
            outline: 0;
          }

          &::placeholder {
            color: #78909C;
            //font-style: italic;
          }
        }*/
      }
    }

    a {
      font-size: 1.2rem;
      color: #ffffff;
    }

    @media (min-width: 768px) {
    /* min-height: 100%;*/
    }

  .btn_search{
    display: flex;
flex-direction: row;
align-items: flex-start;
/*padding-top: 6px;
padding-left: 22px;*/
position: static;
width: 126px;
height: 40px;
left: calc(50% - 153px/2 - 206px);
top: calc(50% - 40px/2 + 220px);
/* CTA/03 */
background: #5D5FEF;
border-radius: 8px;
/* Inside auto layout */

margin: 30px 0px;
  }
.btn_search:hover{
  background: #7A7CFF;
}
  }
}

.modal-dialog .btn_return{
// position: absolute;
// bottom: 16px;
// left: 25%;
// margin: auto;
// width: 189px;
  position: relative ;
  top: 0 ;
  margin: 20px auto 0 !important;
  left: initial ;
  bottom: initial ;
  display: block ;
  padding: initial;
  background: #5d5fef;
}


.baseline_box{
position: relative;
margin-top: 16px;
margin-bottom: 16px;
background: #FFFFFF;
border: 1px solid #ECEFF1;
box-sizing: border-box;
border-radius: 8px;
label{
  position:absolute;
  left:4px;
  top:-8px;
  line-height:1;
  font-weight:bold;
  //display:none;

font-family: Ubuntu;
font-style: normal;
font-weight: 300;
font-size: 12px;
line-height: 16px;
color: #CFD8DC;
background: #ffffff;
flex: none;
order: 0;
flex-grow: 0;
margin: 0px 4px;
padding: 0px 4px;
}

input{
position: static;
width: 412px;
height: 28px;
left: calc(50% - 412px/2);
top: calc(50% - 28px/2);
background: #ffffff;
/* body regular */
font-family: Ubuntu;
font-style: normal;
font-weight: 300;
font-size: 16px;
line-height: 28px;

/* content/03 */
color: #78909C;
/* Inside auto layout */
align-self: stretch;
flex-grow: 1;
margin: 8px;
border:0;
 &:focus, &:active {
            outline: 0;
            border:0;
            appearance: none;
            -moz-appearance: none;
            -webkit-appearance: none;
           box-shadow: none;
          }
}

.input-text:valid + .label-helper {
  color: #78909C;
  opacity: 1;
  }
.input-text:focus  + .label-helper ,.input-text:active + .label-helper{
   color: #5D5FEF;
  opacity: 1;
}
}

@media (max-width: 500px) {
  .page-recovery .cont-form-recovery{
    width: 98%;
    left: 1%;
    right: 1%;
    margin: auto;
    .recovery-form {
    width: inherit;
    }
    .baseline_box  {
width: 95%;
input{
width: 95%;
font-size:1rem;

}

    }
  } 
}

</style>