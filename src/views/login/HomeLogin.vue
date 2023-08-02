<template>
  <div id="login" class="homelogin login-one">
    <div class="page-login py-5">
      <div class="container">
        <div class="row">
          <div>
            <login-validate />
          </div>
          <div class="col-12 col-md-6 col-lg-5 col-xl-4" hidden>
            <login-info />
          </div>
        </div>
      </div>
    </div>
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
  }
  , data: () => ({
    background_image: ''
  })
  , created () {
    setInterval(() => {
      const app = document.getElementById('login')
      if (
          app
      ) {
        if (
            this.background_image === 'login-one'
        ) {
          this.background_image = 'login-two'
          return app.classList.replace('login-one', 'login-two')
        }
        this.background_image = 'login-one'
        return app.classList.replace('login-two', 'login-one')
      }
    }, 10000)
  }
}
  
</script>

<style scoped>
.login-one {
  background-image: url('../../assets/images/login/1_login.svg');
}
.login-two {
  background-image: url('../../assets/images/login/2_login.svg');
}
@media only screen and (min-width: 767px) {
  .homelogin {
    width: 100%;
    min-height:  max-content;
    background-repeat: no-repeat;
    -webkit-background-size: cover;
    -moz-background-size: cover;
    -o-background-size: cover;
    background-size: cover;
    transition: opacity 3s ease-in-out;
    -webkit-transition: opacity 3s ease-in-out;
    -moz-transition: opacity 3s ease-in-out;
    -o-transition: opacity 3s ease-in-out;
  }

  .homelogin img {
    position: fixed;
    width: 100%;
    -webkit-background-size: cover;
    -moz-background-size: cover;
    -o-background-size: cover;
    background-size: cover;
    -moz-transition: all 3s ease-in-out;
    -webkit-transition: all 3s ease-in-out;
    -o-transition: all 3s ease-in-out;
    transition: all 3s ease-in-out;
    background-repeat: no-repeat;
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
