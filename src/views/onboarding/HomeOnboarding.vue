<template>
  <div id="page-onboarding" class="d-flex">
    <MainBarMenuV2 v-if="user.core_role_id > 10 && user.core_role_id < 21" />
    <MainBarMenu v-if="user.core_role_id < 11 && user.core_role_id > 0" />
    <div class="header-top">
      <div class="container-fluid">
        <HeadingUser />
      </div>
    </div>
    <div class="layout-content container-fluid mt-5">
      <div class="row mt-5">
        <div class="col-12">
          <toaster-informative
            :contains-link="true"
            :hide-circle-to-icon="true"
            :link-path="'AllDemands'"
            :type-path="'pending'"
            :message="getterTicket.message"
            :show="getterTicket.show && can('3')"
            :type="'notification'"
          />
        </div>
        <div class="col-xs-12 col-md-8 col-lg-8 mx-auto">
          <div v-if="loadingOn" id="loader"></div>
          <div v-else class="cont-carousel">
            <b-carousel
              id="carousel-1"
              v-model="slide"
              :interval="5000"
              background="#fffff"
              controls
              img-height="580"
              img-width="1024"
              indicators
              style="text-shadow: #000000"
              @sliding-start="onSlideStart"
              @sliding-end="onSlideEnd"
            >
              <b-carousel-slide
                v-for="(data, index) in onboardingData"
                :key="data.id"
                img-blank
              >
                <div class="row">
                  <div class="col-xs-12 col-lg-6 col-xl-6 text-center">
                    <img
                      :src="serverPath + '/' + data.image"
                      alt="user print"
                      class="mb-0 mb-md-0"
                      height="300"
                      width="250"
                    />
                  </div>
                  <div class="col-xs-12 col-lg-6 col-xl-6">
                    <h2 class="mb-5">{{ data.title }}</h2>
                    <p class="p2" style="">{{ data.text }}</p>

                    <div v-if="data.link == null">
                      <div
                        v-if="
                          index + 1 == onboardingData.length &&
                            user.core_role_id != 6
                        "
                        align="right"
                        class="mt-3 mt-md-5 mb-3"
                      >
                        <router-link
                          class="btn-darkblue-1 px-5 py-2"
                          to="/solicitudes"
                        >
                          Empezar
                        </router-link>
                      </div>
                      <div
                        v-if="
                          index + 1 == onboardingData.length &&
                            user.core_role_id == 6
                        "
                        align="right"
                        class="mt-3 mt-md-5 mb-3"
                      >
                        <router-link
                          class="btn-darkblue-1 px-5 py-2"
                          to="/settle"
                          >Empezar
                        </router-link>
                      </div>
                    </div>

                    <div
                      v-if="data.link != null"
                      align="right"
                      class="mt-3 mt-md-5 mb-3"
                    >
                      <router-link
                        :to="{ path: data.link }"
                        class="btn-darkblue-1 px-5 py-2"
                      >
                        Empezar
                      </router-link>
                    </div>
                  </div>
                </div>
              </b-carousel-slide>
            </b-carousel>
          </div>
        </div>
        <ComingSoon
          v-if="
            getCoreRoleModule && userData.core_role.module === 'health_tracker'
          "
          class="col-10 mx-auto"
        />
        <!-- .col -->
      </div>
      <!-- .row -->
    </div>
    <!-- .layout-content -->
    <!-- modal -->
    <b-modal
      :visible="getterTicket.show && can('3')"
      centered
      hide-footer
      no-close-on-backdrop
      no-close-on-esc
    >
      <template #modal-title />
      <div class="d-block text-center">
        <div class="col-12 pb-3">
          <i
            class="icon-notification fa-9x"
            style="color: #E06100; font-size: 60px;"
          />
        </div>
        <toaster-informative
          :hide-circle-to-icon="true"
          :message="getterTicket.message"
          :show="true"
          :type="'notification'"
        />
        <a
          class="h5"
          style="cursor: pointer; color: #000000;"
          @click.prevent="
            $router.push({ name: 'AllDemands', params: { type: 'pending' } })
          "
        >
          <u> Haz click acá para gestionar tus solicitudes pendientes. </u>
        </a>
      </div>
    </b-modal>
    <!-- end -->
    <!-- #page-onboarding -->
  </div>
</template>

<script>
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";
import { mapActions, mapGetters, mapState } from "vuex";
import ComingSoon from "@/components/healthTracker/comingSoon.vue";
import serverConfig from "@/services/config";

export default {
  name: "HomeOnBoarding",
  components: {
    MainBarMenu,
    MainBarMenuV2,
    HeadingUser,
    ComingSoon,
    toasterInformative: () =>
      import("@/components/common/toasters/Informative.vue")
    // modalMixed: () => import('@/components/common/Modals/ModalMixed.vue')
  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
      error: {
        flag: false,
        class: "", //is-valid
        message: ""
      },
      success: {
        flag: false,
        class: "", //is-invalid
        message: ""
      },
      slide: 0,
      sliding: null,
      onboardingData: []
    };
  },
  created() {
    this.actUser();
    console.log("creado");
  },
  async beforeMount() {
    await this.getCount();
    await this.actGetOnboarding(this.user.core_role_id)
      .then(() => {
        this.onboardingData = this.onboarding.data;
      })
      .catch(response => {
        this.error.flag = true;
        this.error.class = "is-invalid";
        this.error.message =
          "No se pudo conectar al servicio: error: " + response;
      });
    this.actUserLocalStorage();
    this.modalNPS();
  },

  computed: {
    ...mapState("modCore", ["user", "onboarding", "loadingOn"]),
    ...mapState("modCore", ["userData"]),
    ...mapGetters("modLicenseTickets", ["getterTicket"]),
    getCoreRoleModule() {
      // testing the userData.core_role.module by inclusion as it directly were returning an error
      return (
        typeof this.userData === "object" &&
        this.userData &&
        this.userData.core_role.module === null
      );
    }
  },

  methods: {
    ...mapActions("modCore", [
      "actGetOnboarding",
      "actUser",
      "actUserLocalStorage"
    ]),
    ...mapActions("modLicenseTickets", ["getCount"]),

    onSlideStart() {
      this.sliding = true;
    },
    onSlideEnd() {
      this.sliding = false;
    },
    modalNPS() {
      if (this.validateNPS(this.user)) {
        window.test(this.user.sharp_id);
      }
    },

    validateNPS(user) {
      if (
        typeof user === "object" &&
        user.sharp_id !== null &&
        user.sharp_id.length < 9
      )
        return true;

      return false;
    }
  }
};
</script>

<style lang="scss">
/** Carousel */
#page-onboarding {
  .cont-carousel {
    /*height: calc(100vh - 70px);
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
    }*/

    .carousel-control-next-icon,
    .carousel-control-prev-icon,
    .carousel-indicators {
      filter: invert(1);
    }
  }

  .p2 {
    font-family: "Open Sans";
    font-style: normal;
    font-weight: normal;
    font-size: 14px;
    line-height: 16px;
    color: #1c3a4e;
    padding-left: 5%;
    text-align: justify;
  }

  #loader {
    position: absolute;
    left: 50%;
    top: 50%;
    z-index: 1;
    width: 150px;
    height: 150px;
    margin: 150px 0 0 -75px;
    border: 16px solid #f3f3f3;
    border-radius: 50%;
    border-top: 16px solid #3498db;
    width: 120px;
    height: 120px;
    -webkit-animation: spin 2s linear infinite;
    animation: spin 2s linear infinite;
  }

  @-webkit-keyframes spin {
    0% {
      -webkit-transform: rotate(0deg);
    }
    100% {
      -webkit-transform: rotate(360deg);
    }
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  /* Add animation to "page content" */
  .animate-bottom {
    position: relative;
    -webkit-animation-name: animatebottom;
    -webkit-animation-duration: 1s;
    animation-name: animatebottom;
    animation-duration: 1s;
  }

  @-webkit-keyframes animatebottom {
    from {
      bottom: -100px;
      opacity: 0;
    }
    to {
      bottom: 0px;
      opacity: 1;
    }
  }

  @keyframes animatebottom {
    from {
      bottom: -100px;
      opacity: 0;
    }
    to {
      bottom: 0;
      opacity: 1;
    }
  }

  #myDiv {
    display: none;
    text-align: center;
  }
}
</style>
