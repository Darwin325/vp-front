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

<style lang="scss">
.page-login {
  .cont-login-text {
    .cont-title {
      color: #1c3a4e;
      .title-1 {
        font-size: 32px;
      }
      .title-2 {
        font-weight: bold;
        font-size: 34px;
        line-height: 36px;

        @media (min-width: 768px) {
          font-size: 80px;
          line-height: 80px;
        }
      }
    }
    .form-identification {
      .form-group {
        label {
          position: absolute;
          color: #454545;
          font-size: 12px;
          background-color: #ffffff;
          padding: 4px;
          top: -16px;
          left: 10px;
        }
        input[type="text"] {
          height: 36px;
          border: 1px solid #454545;
          border-radius: 4px;
          padding: 0 10px;
        }
      }
      button {
        background: #269887;
        color: #ffffff;
        border-radius: 50px;
        height: 36px;
        font-size: 16px;

        &:hover {
          background: darken(#269887, 5);
        }
      }
    }
  }

  .cont-form-login {
    background-color: #1c6776;
    border-radius: 25px;

    .title {
      color: #ffffff;
      font-size: 18px;
      line-height: 24px;

      @media (min-width: 576px) {
        font-size: 24px;
        line-height: 30px;
      }
    }

    .login-form {
      .form-group {
        label {
          color: #fff;
          font-size: 12px;
        }

        input[type="email"],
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