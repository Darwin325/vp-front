<template>
  <div id="page-onboarding" class="d-flex">
    <MainBarMenu />
    <div class="layout-content container-fluid">
      <HeadingUser />
      <div class="row">
        <div class="col-12 col-lg-8 mx-auto">
          <div class="cont-carousel">
            <flickity ref="flickity" :options="flickityOptions">
              <!--div v-for="data in onboarding.dta" :key="data.id" class="carousel-cell">
                <div class="row">
                  <div class="col-lg-6 text-center">
                    <img
                      :src="serverPath+'/'+data.image"
                      alt="user print"
                      class="mb-4 mb-md-0"
                    />
                  </div>
                  <div class="col-lg-6">
                    <h2 class="mb-5">{{data.title}}</h2>
                    <p>{{data.text}}</p>
                    <button @click="next()" class="btn-darkblue-1 px-5 py-2 mt-3 mt-md-5">Siguiente</button>
                  </div>
                </div>
              </div-->
              <div class="carousel-cell">
                <div class="row">
                  <div class="col-lg-6 text-center">
                    <img
                      :src="serverPath+'/'+this.onboardingData[0].image"
                      alt="user print"
                      class="mb-4 mb-md-0"
                    />
                  </div>
                  <div class="col-lg-6">
                    <h2 class="mb-5">{{this.onboardingData[0].title}}</h2>
                    <p>{{this.onboardingData[0].text}}</p>
                    <button @click="next()" class="btn-darkblue-1 px-5 py-2 mt-3 mt-md-5">Siguiente</button>
                  </div>
                </div>
              </div>
              <div class="carousel-cell">
                <div class="row">
                  <div class="col-lg-6 text-center">
                    <img
                      :src="serverPath+'/'+this.onboardingData[1].image"
                      alt="user table"
                      class="mb-4 mb-md-0"
                    />
                  </div>
                  <div class="col-lg-6">
                    <h2 class="mb-5">{{this.onboardingData[1].title}}</h2>
                    <p>{{this.onboardingData[1].text}}</p>
                    <button @click="next()" class="btn-darkblue-1 px-5 py-2 mt-3 mt-md-5">Siguiente</button>
                  </div>
                </div>
              </div>
              <div class="carousel-cell">
                <div class="row">
                  <div class="col-lg-6 text-center">
                    <img
                      :src="serverPath+'/'+this.onboardingData[2].image"
                      alt="user print"
                      class="mb-4 mb-md-0"
                    />
                  </div>
                  <div class="col-lg-6">                    
                    <h2 class="mb-5">{{this.onboardingData[2].text}}</h2>
                    <p>{{this.onboardingData[2].text}}</p>
                    <div class="mt-3 mt-md-5 mb-3">
                      <router-link to="/solicitudes" class="btn-darkblue-1 px-5 py-2">Empezar</router-link>
                    </div>
                  </div>
                </div>
              </div>
              <!--div class="carousel-cell">
                <div class="row">
                  <div class="col-lg-6 text-center">
                    <img
                      src="@/assets/images/onboarding/user-table.svg"
                      alt="user table"
                      class="mb-4 mb-md-0"
                    />
                  </div>
                  <div class="col-lg-6">
                    <h2 class="mb-5">Registro y control!</h2>
                    <p>Podrás visualizar de manera gráfica el uso y disponibilidad de los permisos de tu sindicato.</p>
                    <button @click="next()" class="btn-darkblue-1 px-5 py-2 mt-3 mt-md-5">Siguiente</button>
                  </div>
                </div>
              </div>
              <div class="carousel-cell">
                <div class="row">
                  <div class="col-lg-6 text-center">
                    <img
                      src="@/assets/images/onboarding/user-print.svg"
                      alt="user print"
                      class="mb-4 mb-md-0"
                    />
                  </div>
                  <div class="col-lg-6">
                    <h2 class="mb-2">Formatos y plantillas</h2>
                    <h2 class="mb-5">para tu sindicato</h2>
                    <p>Tendrás la autonomía para modificar y personalizar los formatos de tu sindicato para realizar solicitudes.</p>
                    <div class="mt-3 mt-md-5 mb-3">
                      <router-link to="/solicitudes" class="btn-darkblue-1 px-5 py-2">Empezar</router-link>
                    </div>
                  </div>
                </div>
              </div-->
            </flickity>
          </div>
        </div>
        <!-- .col -->
      </div>
      <!-- .row -->
    </div>
    <!-- .layout-content -->
  </div>
  <!-- #page-onboarding -->
</template>

<script>
import Flickity from "vue-flickity";

import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";
import { mapActions, mapState } from "vuex";
import serverConfig from "./../../services/config";

export default {
  name: "HomeOnBoarding",
  components: {
    MainBarMenu,
    HeadingUser,
    Flickity,
  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
      error: {
        flag: false,
        class: "", //is-valid
        message: "",
      },
      success: {
        flag: false,
        class: "", //is-invalid
        message: "",
      },
      onboardingData: [],
      flickityOptions: {
        initialIndex: 0,
        prevNextButtons: false,
        pageDots: false,
        wrapAround: true,
        adaptiveHeight: true,
      },
    };
  },
  beforeMount() {      // this.user.core_role_id
    this.actGetOnboarding(4).then(() =>{
                   this.onboardingData = this.onboarding.data;
                })
                .catch((response) => {
                  this.error.flag = true;
                  this.error.class = "is-invalid";
                  this.error.message = "No se pudo conectar al servicio: error: "+response;
                });
  },

  computed: {    
    ...mapState("modCore", [
      "user",
      "onboarding",
      "loadingOn"
      ]),
  },

  methods: {
    ...mapActions("modCore", ["actGetOnboarding"]),

    next() {
      this.$refs.flickity.next();
    },

    previous() {
      this.$refs.flickity.previous();
    },
  },
};
</script>

<style lang="scss">
/** Carousel */
#page-onboarding {
  .cont-carousel {
    height: calc(100vh - 70px);
    padding-top: 50px;
    margin-bottom: 70px;

    @media (min-width: 768px) {
      padding-top: calc(50% - 300px);
    }

    @media (min-width: 992px) {
      padding-top: calc(50% - 150px);
    }

    @media (min-width: 1200px) {
      padding-top: calc(50% - 300px);
    }

    .carousel-cell {
      width: 100%;
      min-height: 300px;
      height: auto;

      img {
        width: 100%;
        max-width: 380px;
        height: auto;
      }

      h2 {
        color: #303030;
        font-size: 25px;

        @media (min-width: 768px) {
          font-size: 32px;
        }
      }

      p {
        font-size: 16px;

        @media (min-width: 768px) {
          font-size: 20px;
        }
      }
    }
  }
}
</style>