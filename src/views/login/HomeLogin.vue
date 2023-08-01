<template>
  <div id="app" class="homelogin">
    <img
      id="imagen_1"
      class="visible blur"
      src="../../assets/images/login/1_login.svg"
    />
    <img
      id="imagen_2"
      class="novisible blur"
      src="../../assets/images/login/2_login.svg"
    />
    <div class="page-login py-5">
      <div class="container">
        <div class="row">
          <div>
            <LoginValidate></LoginValidate>

            <!-- .cont-login-text -->
          </div>
          <!-- .col -->
          <div class="col-12 col-md-6 col-lg-5 col-xl-4" hidden>
            <LoginInfo></LoginInfo>
            <!--LoginValidate></LoginValidate-->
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
import LoginInfo from "./LoginInfo.vue";
import LoginValidate from "./LoginValidate.vue";
export default {
  name: "HomeLogin",
  components: {
    LoginInfo,
    LoginValidate,
  },
  data() {
    return {
      /*imagen_1: "../../assets/images/login/1_login.svg",
    imagen_3: "../../assets/images/login/3_login.svg",*/
      ChangeImage: "imagen_1",
    };
  },
  methods: {
	pollData () {
		this.polling = setInterval(() => {
		if(this.ChangeImage === "imagen_1"){
        this.ChangeImage = "imagen_2";
        if(document.getElementById("imagen_1"))
          document.getElementById("imagen_1").classList.replace("visible", "novisible");

        if(document.getElementById("imagen_2"))
          document.getElementById("imagen_2").classList.replace("novisible", "visible");
      }
      else{
        this.ChangeImage = "imagen_1";
        if(document.getElementById("imagen_1"))
          document.getElementById("imagen_1").classList.replace("novisible", "visible");
        if(document.getElementById("imagen_2"))
          document.getElementById("imagen_2").classList.replace("visible", "novisible");
      }
		}, 10000)
	}
},
created () {
	this.pollData()
}
 

  }
  //setInterval('ChangeImage()',5000);
 

	/*function contador(){
	
    if(document.getElementById("imagen_1").className == "novisible"){
      document.getElementById("imagen_1").className = "visible";
      document.getElementById("imagen_3").className = "novisible";
      
    }else{
      document.getElementById("imagen_1").className = "novisible";
      document.getElementById("imagen_3").className = "visible";
    }
	}
  */

  
</script>

<style scoped>
@media only screen and (min-width: 767px) {
  .homelogin {
    width: 100%;
    min-height:  max-content;
    -moz-transition: all 3s ease-in-out;
    -webkit-transition: all 3s ease-in-out;
    -o-transition: all 3s ease-in-out;
    transition: all 3s ease-in-out;
  }

  .homelogin img {
    position: fixed;
    /*background-attachment: fixed;*/
    /*top: 0;*/
    width: 100%;
    /*height: 100%;*/
    -webkit-background-size: cover;
    -moz-background-size: cover;
    -o-background-size: cover;
    background-size: cover;
    -moz-transition: all 3s ease-in-out;
    -webkit-transition: all 3s ease-in-out;
    -o-transition: all 3s ease-in-out;
    transition: all 3s ease-in-out;
    /*background-position: center;*/
    background-repeat: no-repeat;
    /*height: 100%;*/
    min-height:  max-content;
  }

  img.novisible {
    opacity: 1;
    filter: alpha(opacity=100);
  }
  img.visible {
    opacity: 0;
    filter: alpha(opacity=0);
  }
}
@media only screen and (max-width: 767px){
  .homelogin {  
    background: linear-gradient(45deg,rgb(255, 50, 112) 0%,rgb(46, 192, 202) 30%, rgb(255, 214, 48)60%,  rgb(249, 100, 25) 90%); 
    width: 100%;
    height: auto;
    -moz-transition: none;
    -webkit-transition: none;
    -o-transition: none;
    transition:none;

    
  }
  .homelogin img {
    position: absolute;
    visibility:hidden ;
    
  }
  .homelogin  img.visible {
    visibility: hidden !important;
    opacity: 1;
    filter: alpha(opacity=100);
  }
  .homelogin  img.novisible {
    visibility: hidden;
    opacity: 1;
    filter: alpha(opacity=100);
  }
}
</style>
