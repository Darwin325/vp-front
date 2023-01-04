<template>  
  <div class="cont-login-text d-flex flex-column justify-content-around mt-0 mt-md-0">
    <form 
      @submit="findInfo"
      class="form-identification"
    >
      <div  class="baseline_box_info"  id="baseline_box_info">
       
        <input
          v-model="info"
          id="identification"
          type="text"
          class="input-text"
          required="required"
          autocomplete="off"
          placeholder="Cédula o correo electrónico"   
          @click="changeborderinfo(true)"
          @blur="changeborderinfo(false)"  
          />
            <label class="label-helper" for="iidentification">Cédula o correo electrónico</label>
     
      </div>

   



      <div>
        <input 
        type="checkbox" 
        id="cbox_mail"
        v-model="remember_mail"
        value="true"
        unchecked-value="false"  > <label for="cbox_mail" class="cta-small" style="color: #546E7A; margin-top:35px;">Recordar cédula o correo electrónico</label>
      </div>
        <button type="submit" class="btn_login" @click="persist_mail">
        <span class="cta" style="color: #FFFFFF;"  > Buscar reportes </span>
        <span class="cta" style="color: #5D5FEF;">--</span>
       <svg width="20" height="20" viewBox="0 0 20 20" 
       style="margin-top:3px;" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 0C13.968 0 18 4.032 18 9C18 13.968 13.968 18 9 18C4.032 18 0 13.968 0 9C0 4.032 4.032 0 9 0ZM9 16C12.867 16 16 12.867 16 9C16 5.132 12.867 2 9 2C5.132 2 2 5.132 2 9C2 12.867 5.132 16 9 16ZM17.485 16.071L19.6066 18.1919C19.9973 18.5824 19.9971 19.2159 19.6065 19.6065C19.2159 19.9971 18.5824 19.9973 18.1919 19.6066L16.071 17.485L17.485 16.071Z" fill="white"/>
</svg>
         
        </button>      
    </form>
    <!--div class="cont-img text-center mt-md-5">
      <img src="@/assets/images/login/computer.svg" width="30%" class="mt-0" alt="computer" />
    </div-->
  </div>   
</template>

<script>
export default {
  name: "LoginInfo",
  components: {},
   data() {
    return {
      info: '',
      remember_mail: false,
      
    }
  }, 
  mounted() {
     if (localStorage.mail) {
      this.info = localStorage.mail;
    }
    
  },
  methods:{
    changeborderinfo(change){
  if(change){
    document.getElementById("baseline_box_info").style.borderColor = "#5D5FEF";
  }else{
    document.getElementById("baseline_box_info").style.borderColor = "#78909C";
  } 
},
persist_mail() {
     
     if (this.remember_mail==true) {
      localStorage.mail = this.info;
      }  else {
    localStorage.mail = "";
    
  }
     },
    findInfo(){
      if(isNaN(this.info)){
        this.$router.push('/informer/'+this.info);
      }
      else{
        this.$router.push('/freeuser/'+this.info);
      }
    },
  }
};
</script>

<style lang="scss" scoped>
.page-login {
  .cont-login-text {
 left: 1.88%;
right: 49.61%;
top: 3.33%;
bottom: 3.33%;
    /*  .form-identification {
    .form-group {
       
        input[type="text"] {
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
margin-bottom: 60px;

          &:focus {
            outline: 0;
          }

          &::placeholder {
            color: #78909C;
            //font-style: italic;
          }


        }     
      }

    } */  
  }
}

.btn_login{
display: flex;
flex-direction: row;
align-items: flex-start;
padding-left: 26px;
padding-right: 26px;
padding-top:6px;

position: static;
width: auto;
height: 40px;
left: calc(50% - 153px/2 - 206px);
top: calc(50% - 40px/2 + 220px);

/* CTA/03 */

background: #5D5FEF;
border-radius: 8px;
border:0;

/* Inside auto layout */

flex: none;
order: 5;
flex-grow: 0;
margin-top:30px;
}
.btn_login:hover{
  background: #7A7CFF;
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


.baseline_box_info  {
position: relative;
margin-top: 0px;
margin-bottom: 74px;
background: #FFFFFF;
border: 1px solid #ECEFF1;
box-sizing: border-box;
border-radius: 8px;
width: 380px;

  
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
width: 95%;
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


}

@media (max-width: 768px) {
.baseline_box_info {
width: 95%;
input[type=text]{
width: 95%;
font-size:1rem;
  }
}
}
</style>