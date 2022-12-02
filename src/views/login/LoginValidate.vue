<template>
  <div
    class="cont-form-login mt-mb-0"
  >
     <form @submit="validateLogin" onsubmit="return false" class="login-form">
      <div class="form-group mb-5">
        <img class="image" src="../../assets/images/login/Logo_Virtual_Partner.svg" alt="logo" />
        <span class="title " style="font-family:ubuntu;">¡Bienvenido a tu Virtual Partner!</span>
        <span class="subtitle ">Para abrir o gestionar solicitudes inicia sesión</span>
      <div class="content-toggle">
        <div class="toggle-search">

          <button
                        type="button"
                        name="btn_sesionstart"
                        class="btn_optionlogin"
                        @click="ActiveBtnSesionStart"
                        :class="{ bn_active: activeBtn === 'login' }"

                      >
                      <span class="cta" > Iniciar sesión</span>
                      </button>
                      <button
                        type="button"
                        name="btnseacrhstart"
                        class="btn_optionlogin"
                        @click="ActiveBtnSearch" 
                        :class="{ bn_active: activeBtn === 'search' }"
                      >
                        <span class="cta" > Consultar propinas</span>
                      </button>
        </div>
      </div>
        <!--label for="inputCedula">Cédula</label-->
        <div v-if="activeBtn === 'login'">
          <div class="baseline_box" id="baseline_box1">
           
        <input
          type="number"
          v-model="login.cc"
          class="input-text"
          id="inputCedula"
          aria-describedby="numberHelp"
          required
          placeholder="Cédula"
          autocomplete="off"
          @click="changeborder1(true)"
          @blur="changeborder1(false)"
        />
         <label  class="label-helper" for="inputCedula">Cédula</label>
      </div>
      <div  class="baseline_box"  id="baseline_box2">
     
        <input
          type="password"
          v-model="login.password"
          class="input-text"
          id="inputPassword"
          required
          autocomplete="off"
          placeholder="Contraseña"
          @click="changeborder2(true)"
          @blur="changeborder2(false)"          
        />
        <label class="label-helper" for="inputPassword">Contraseña</label>
      </div>

      <div>
        <input 
        type="checkbox" 
        id="cbox"
        v-model="login.remember"
        value="true"
        unchecked-value="false" > <label for="cbox" class="cta-small" style="color: #546E7A; margin-top:30px;">Recordar cédula</label>
      </div>
      <div>
        <button  v-if="!loadingOn"
          type="submit"
          class="btn btn_login"
          @click="persist"
          
          >
          <span class="cta" style="margin:auto;color: #FFFFFF;"  > Iniciar sesión</span>

      
        </button>
         <button v-else-if="loadingOn" class="btn btn_login" role="status" >
        <img class="spinner-logo"  src="../../assets/images/login/master_isotipo_VP.svg" style="margin:auto;width:20px; height:20px;"  alt="logo" />
        <span class="sr-only">Loading...</span>
      </button>  

      </div>
      <!--div v-else-if="loadingOn" class="spinner-border" role="status" style="margin:30px;">
        <span class="sr-only">Loading...</span>
      </div-->  

     
      </div>
      <div v-if="activeBtn === 'search'" class="form-group mb-5">
       <LoginInfo></LoginInfo>
      </div>



      </div>
                
    </form>
    <router-link to="/emailrecovery" class=" cta-small" style="color:#7A7CFF;position: relative;
 left: 18px; font-weight:900">
      ¿Olvidaste tu contraseña?
    </router-link>
  
    <small v-show="error.flag" class="alert-danger">{{ error.message }}</small>
  </div>
</template>

<script>
import { mapActions,mapState } from "vuex";
import serverConfig from "./../../services/config";
import LoginInfo from "./LoginInfo.vue";


export default {
  name: "LoginValidate",
  components: {
    LoginInfo
  },
  data() {
    
    return {
      activeBtn: "login",
      serverPath: serverConfig.permisosURL,
        error: {
        flag: false,
        class: "", //is-invalid
        message: "",
      },
      login: {
          cc: "",
          password: "",
          remember: false,
        },
    }
  },
  mounted() {
     if (localStorage.name) {
      this.login.cc = localStorage.name;
    }
    
  },
  watch: {
    activeBtn: function(val) {
        if (val === "search") {
        this.login.cc = "";
        this.login.password = "";
      }
    },
  },
  beforeMount() {
    this.activeBtn = "login";


  },
  computed: {
    ...mapState("modCore", ["user","loadingOn"]),
  },
  methods: {
changeborder1(change){
  if(change){
    document.getElementById("baseline_box1").style.borderColor = "#5D5FEF";
  }else{
    document.getElementById("baseline_box1").style.borderColor = "#78909C";
  } 
},

changeborder2(change){
  if(change){
    document.getElementById("baseline_box2").style.borderColor = "#5D5FEF";
  }else{
    document.getElementById("baseline_box2").style.borderColor = "#78909C";
  } 
},

persist() {
     
     if (this.login.remember==true) {
      localStorage.name = this.login.cc;
      }  else {
    localStorage.name = "";
    
  }
     },
     

    ...mapActions("modCore", [
      "actAuthLogin",
    ]),
    ActiveBtnSesionStart() {
      this.activeBtn = "login";
       // alert(this.activeBtn);
    },
    ActiveBtnSearch() {
      this.activeBtn = "search";
       // alert(this.activeBtn);
    },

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

<style lang="scss" scoped>
.page-login {
  .cont-form-login {
    /* Auto layout */

display: flex;
flex-direction: column;
align-items: flex-start;
padding: 28px;
  max-width: 600px;
width: 100%;
position: absolute;
left: 1.88%;
right: 60%;
top: 3.33%;
bottom: 3.33%;


/* content/00 */

background: #FFFFFF;
/* baseline */

box-shadow: inset 0px -1px 0px #CFD8DC;
border-radius: 24px;
    .image{
      /* Logo Virtual Partner */


position: static;
width: 164px;
height: 52px;
left: 28px;
top: 28px;


/* Inside auto layout */

flex: none;
order: 0;
flex-grow: 0;
margin-bottom: 30px;
    }
  
    .login-form {
      .form-group {
          .title {
      position: static;
width: 565px;
height: 36px;
left: 0px;
top: 0px;

/* h2 */

font-family: "Ubuntu", sans-serif;
font-style: normal;
font-weight: 900;
font-size: 26px;
line-height: 36px;
/* identical to box height, or 138% */

display: flex;
align-items: center;
//letter-spacing: -0.02em;

/* CTA/07 bg */

color: #425777;

     /* @media (min-width: 576px) {
        font-size: 18px;
        line-height: 24px;
      }*/
    }
    .subtitle {
      position: static;
width: 565px;
height: 28px;
left: 0px;
top: 30px;

/* body regular */

font-family: "Ubuntu", sans-serif;
font-style: normal;
font-weight: normal;
font-size: 16px;
line-height: 28px;
/* identical to box height, or 175% */

display: flex;
align-items: center;

/* content/05 */

color: #607D8B;


/* Inside auto layout */

flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;
margin: 4px 0px;
    }
    .content-toggle{
      /* _tab variants / horizontal */


/* Auto layout */
display: flex;
flex-direction: row;
align-items: flex-start;
padding: 0px;

border:none;
box-sizing: border-box;


position: static;
width: 376px;
height: 56px;
left: 28px;
top: 228px;


/* Inside auto layout */

flex: none;
order: 2;
flex-grow: 0;
margin: 30px 0px;
.toggle-search{
        /* Auto layout */

display: flex;
flex-direction: row;
align-items: flex-start;
padding: 8px;

position: static;
left: 0%;
right: 0%;
top: 0%;
bottom: 0%;

/* CTA/00 */

background: #ECECFF;
/* CTA/01 */

border: 1px solid #C9CAFF;
box-sizing: border-box;
border-radius: 48px;

/* Inside auto layout */

flex: none;
order: 0;
flex-grow: 0;
margin: 0px 0px;
    }
    }
        

      /*  input[type="number"],
        input[type="password"] {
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


.baseline_box  {
position: relative;
margin-top: 16px;
margin-bottom: 16px;
background: #FFFFFF;
border: 1px solid #ECEFF1;
box-sizing: border-box;
border-radius: 8px;
width: 424px;
/*& > .input-text:focus::before {
border: 1px solid #5D5FEF;   } */
 
  
label{
  position:absolute;
  left:4px;
  top:-8px;
  line-height:1;
  font-weight:bold;
  //display:none;

font-family: Ubuntu;
font-style: normal;
font-weight: normal;
font-size: 12px;
line-height: 16px;
color: #2c424b;
background: #ffffff;
flex: none;
order: 0;
flex-grow: 0;
margin: 0px 4px;
padding: 0px 4px;
opacity: 0;
}

input[type="text"]{
position: static;
width: 412px;
height: 28px;
left: calc(50% - 412px/2);
top: calc(50% - 28px/2);
background: #ffffff;

font-family: Ubuntu;
font-style: normal;
font-weight: normal;
font-size: 16px;
line-height: 28px;


color: #78909C;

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



.input.password {
  padding: 15px 35px 15px 15px;
}

.input-icon {
  color: #191919;
  position: absolute;
  width: 20px;
  height: 20px;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
}

.input-icon.password {
  left: unset;
  right: 12px;
}

 
}



.content-input{
	position: relative;
	margin-bottom: 30px;
	padding:5px 0 5px 20px; /* Damos un padding de 60px para posicionar 
        el elemento <i> en este espacio*/
	display: block;
  
}
input[type="checkbox"]{
    display: none;
   
    
  }
input[type="checkbox"]+label{
   
    margin-left:25px;
    
  }

  input[ type=checkbox ] + label:before
{ 
	content: "";
	display:inline-block;  


  width: 20px;
height: 20px;


	border: 1px solid #7A7CFF;
box-sizing: border-box;
border-radius: 2px;
	text-align:center;  
	line-height:14px;
	margin:0px 3px 0px 0px;
	padding:0px; 
	position:absolute;  
	left:28px;
  
	}
  
	
input[ type=checkbox ]:checked + label:before{ 
	content: "\02713"; 
	//font-size:10px;
	background: #5D5FEF;
border-radius: 2px;
color: #fff;
	}
 
input[ type=checkbox ]:focus + label:before
{box-shadow : 0px 0px 3px 1px #ccc;}

input[ type=checkbox ]:hover + label:before
{box-shadow: 0px 0px 4px #5D5FEF;}


 
    @media (min-width: 768px) {
     // min-height: 100%;
    }
  }
}
</style>
<style scoped>
.btn_optionlogin {

display: flex;
flex-direction: row;
justify-content: center;
align-items: center;


position: static;
left: 0%;
right: 0%;
top: 0%;
bottom: 0%;

/* content/00 overlay */

color: #5D5FEF;
border-radius: 100px;
border:none;
background: none;

/* Inside auto layout */

flex: none;
order: 0;
flex-grow: 0;
margin: 0px 1px;
padding: 5px 25px;

}

.btn_optionlogin:hover{
  background: #C9CAFF;
  color: #5D5FEF;
}
.btn_optionlogin:active,
.btn_optionlogin:visited,
.btn_optionlogin:link,
.btn_optionlogin:focus,
.bn_active{
    /* _cta base master */

/* Auto layout */

display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 5px 25px;

position: static;
left: 0%;
right: 0%;
top: 0%;
bottom: 0%;

/* content/00 overlay */
color:#263238;
background: rgba(255, 255, 255, 0.88);
border-radius: 100px;
border:none;

/* Inside auto layout */

flex: none;
order: 0;
flex-grow: 0;
margin: 0px 1px;
  
}
.btn_login{
display: flex;
flex-direction: row;
align-items: center;
align-content: center;
text-align: center;
/*padding-left: 26px;
padding-right: 26px;
padding-top: 5px;*/
position: static;
width: 153px;
height: 40px;
/*left: calc(50% - 153px/2 - 206px);*/
top: calc(50% - 40px/2 + 220px);
/* CTA/03 */
background: #5D5FEF;
border-radius: 8px;
/* Inside auto layout */
margin: 30px 0px;
}

.btn_login:hover{
  background: #7A7CFF;
}
.btn_login:active{
background: #1719DA;
}



</style>
