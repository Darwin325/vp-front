<template>
  <div id="app">
    <div class="page-login py-3">
      <div class="container">
        <div class="row">
          <div class="col-12 col-md-6 col-lg-7 col-xl-8">
            <LoginInfo></LoginInfo>
            <!-- .cont-login-text -->
          </div>
          <!-- .col -->
          <div class="col-12 col-md-6 col-lg-5 col-xl-4">
            <LoginValidate></LoginValidate>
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
    LoginInfo, LoginValidate
  },
};
</script>
