<template>
  <div id="page-onboarding" class="d-flex">
    <MainBarMenuV2 v-if="user.core_role_id > 10 && user.core_role_id < 21" />
    <MainBarMenu v-if="user.core_role_id < 11 && user.core_role_id > 0" />
    <div class="layout-content container-fluid">
      <HeadingUser />
      <div class="content-loader" v-if="loadingOn">
        <div id="loader2"></div>
        <div class="cssload-dots">
          <div class="cssload-dot"></div>
          <div class="cssload-dot"></div>
          <div class="cssload-dot"></div>
          <div class="cssload-dot"></div>
          <div class="cssload-dot"></div>
        </div>
      </div>
      <div class="row">
        <div class="col-12">
          <toaster-informative
            :show="getterTicket.show && can('3')"
            :type="'notification'"
            :hide-circle-to-icon="true"
            :contains-link="true"
            :link-path="'/solicitudes'"
            :message="getterTicket.message"
          />
        </div>
        <div class="col-xs-12 12 col-md-18 col-lg-8">
          <div class="cont-carousel">
            <div style="margin-bottom: 47px">
              <h3 style="color: #546e7a">
                &#128075; Hola <b> {{ user.name }}</b>
              </h3>
              <h2 style="color: #263238">Te damos la bienvenida a Propinas</h2>
            </div>

            <b-carousel
              id="carousel-1"
              v-model="slide"
              :interval="5000"
              controls
              indicators
              background="#fffff"
              img-width="524"
              img-height="280"
              style="text-shadow: #00000"
              @sliding-start="onSlideStart"
              @sliding-end="onSlideEnd"
            >
              <b-carousel-slide
                img-blank
                v-for="(data, index) in onboardingData"
                :key="data.id"
              >
                <img
                  :src="serverPath + '/' + data.image"
                  alt="user print"
                  class="mb-0 mb-md-0 img_carousel"
                />
                <div class="row">
                  <div class="col-xs-12 col-lg-12 col-xl-12 text-center"></div>
                  <div
                    class="mt-0 text-left"
                    style="
                      width: 428px;
                      heigh: 84px;
                      position: absolute;
                      top: 20px;
                      left: 60px;
                    "
                  >
                    <h3 style="color: #f96419; margin-top: 48px">
                      {{ data.title }}
                    </h3>
                    <p class="body_regular" style="color: #37474f">
                      {{ data.text }}
                    </p>
                    <div
                      v-if="
                        index + 1 == onboardingData.length &&
                        user.core_role_id != 6
                      "
                      class="mt-3 mt-md-5 mb-3"
                      align="left"
                    >
                      <router-link
                        to="/solicitudes"
                        class="button-primary"
                        style="
                          position: static;
                          width: 89px;
                          height: 32px;
                          left: 0px;
                          top: 140px;
                        "
                        ><span class="cta-small" style="width: 100%"
                          >Empezar</span
                        ></router-link
                      >
                    </div>
                    <div
                      v-else-if="
                        index + 1 == onboardingData.length &&
                        user.core_role_id == 6
                      "
                      class="mt-3 mt-md-5 mb-3"
                      align="left"
                    >
                      <router-link
                        to="/settle"
                        class="button-primary"
                        style="
                          position: static;
                          width: 89px;
                          height: 32px;
                          left: 0px;
                          top: 140px;
                        "
                        ><span class="cta-small" style="width: 100%"
                          >Empezar</span
                        ></router-link
                      >
                    </div>

                    <div
                      v-else-if="data.link != null && onboardingData.length > 0"
                      class="mt-3 mt-md-5 mb-3"
                      align="left"
                    >
                      <router-link
                        :to="{ path: data.link }"
                        class="button-primary"
                        style="
                          position: static;
                          width: 89px;
                          height: 32px;
                          left: 0px;
                          top: 140px;
                        "
                        ><span class="cta-small" style="width: 100%"
                          >Empezar</span
                        ></router-link
                      >
                    </div>
                  </div>
                </div>
              </b-carousel-slide>
            </b-carousel>
          </div>
        </div>
        <ComingSoon
          v-if="userData.core_role.module == 'health_tracker'"
          class="col-10 mx-auto"
        />
        <!-- .col -->
      </div>
      <!-- .row -->
    </div>
    <!-- .layout-content -->
    <!-- modal -->
    <b-modal
      hide-footer
      :visible="getterTicket.show && can('3')"
      no-close-on-esc
      no-close-on-backdrop
      centered
    >
      <template #modal-title />
      <div class="d-block text-center">
        <div class="col-12 pb-3">
          <i
            class="icon-notification fa-9x"
            style="color: #e06100; font-size: 60px"
          />
        </div>
        <toaster-informative
          :show="true"
          :type="'notification'"
          :hide-circle-to-icon="true"
          :message="getterTicket.message"
        />
        <a
          class="h5"
          style="cursor: pointer; color: #000000"
          @click.prevent="$router.push('/solicitudes')"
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
/* etiqueta las imágenes pra poder rastrearlas, solo por conveniencia */
let i = 1;
for (let li of document.getElementById("carousel").querySelectorAll("li")) {
  li.style.position = "relative";
  li.insertAdjacentHTML(
    "beforeend",
    `<span style="position:absolute;left:0;top:0">${i}</span>`
  );
  i++;
}

/* configuración */
let width = 130; // ancho de las imágenes
let count = 2; // conteo de las imágenes visibles

let list = document.getElementById("carousel").querySelector("ul");
let listElems = document.getElementById("carousel").querySelectorAll("li");

let position = 0; // posición del desplazamiento del carrete

document.getElementById("carousel").querySelector(".prev").onclick =
  function () {
    // desplazamiento izquierdo
    position += width * count;
    // no podemos mover demasiado a la izquierda, se acaban las imágenes
    position = Math.min(position, 0);
    list.style.marginLeft = position + "px";
  };

document.getElementById("carousel").querySelector(".next").onclick =
  function () {
    // desplazamiento derecho
    position -= width * count;
    // solo se puede desplazar el carrete de imágenes (longitud total de la cinta - conteo visibles)
    position = Math.max(position, -width * (listElems.length - count));
    list.style.marginLeft = position + "px";
  };
</script>
<script>
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";
import { mapActions, mapState, mapGetters } from "vuex";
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
      import("@/components/common/toasters/Informative.vue"),
    // modalMixed: () => import('@/components/common/Modals/ModalMixed.vue')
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
      slide: 0,
      sliding: null,
      onboardingData: [],
    };
  },
  created() {
    this.actUser();
  },
  async beforeMount() {
    await this.getCount();
    await this.actGetOnboarding(this.user.core_role_id)
      .then(() => {
        this.onboardingData = this.onboarding.data;
      })
      .catch((response) => {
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
  },

  methods: {
    ...mapActions("modCore", [
      "actGetOnboarding",
      "actUser",
      "actUserLocalStorage",
    ]),
    ...mapActions("modLicenseTickets", ["getCount"]),

    onSlideStart() {
      this.sliding = true;
    },
    onSlideEnd() {
      this.sliding = false;
    },
    modalNPS(){
      if(this.validateNPS(this.user)){
        window.test(this.user.sharp_id);
      }
    },

    validateNPS(user){
      if(
        typeof user === 'object' 
        && user.sharp_id !== undefined
        && user.sharp_id !== null
      )
        return true;

      return false;
    }
  },
};
</script>
<style lang="scss">
/** Carousel */
#page-onboarding {
   .carousel-inner {
      overflow:inherit;
      left:-15%;
    }
  .cont-carousel {
    width: 640px;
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
    margin-left: 34px;
    margin-top: 44px;
    .carousel-control-next-icon,
    .carousel-control-prev-icon,
    .carousel-indicators {
      filter: invert(0);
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


  #loader2 {
    position: absolute;
    left: 50%;
    top: 50%;
    z-index: 1;
    width: 150px;
    height: 150px;
    margin: 150px 0 0 -75px;
  }
  #myDiv {
    display: none;
    text-align: center;
  }
}

.carousel {
  /* _carousel */
  position: static;
  //width: 712px;
  //height: 288px;
  left: auto;
  right: auto;
  top: 0px;
  /* CTA/00 */
  //background: #ECECFF;
  /* content/01 */

  margin: 16px 0px;
}
.carousel-caption {
  top: 0px;
  width: 712px;
  height: 288px;
  border: 1px solid #eceff1;
  box-sizing: border-box;
  border-radius: 16px;
  box-shadow: rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px;
}

.content-loader {
  position: absolute;
  width: 100%;
  height: 100%;
  z-index: 1071;
  background-color: #fff;
  opacity: 0.9;
}
.carousel-control-prev {
  position: absolute !important;
  top: -30px !important;
  left: 630px !important;
  width: 5% !important;
  align-items: flex-start !important;
  opacity: 1 !important;
}
.carousel-control-next {
  position: absolute !important;
  top: -30px !important;
  right: -50px !important;
  width: 5% !important;
  align-items: flex-start !important;
  opacity: 1 !important;
}
.img-fluid {
  max-width: 100%;
  height: 380px !important;
}
.carousel-indicators {
  margin-right: 0px !important;
  top: 300px !important;
}
.carousel-indicators li {
  list-style-image: url("../../assets/images/onboarding/li_circulo.svg") !important;
  background-color: transparent !important;
}
.carousel-indicators .active {
  list-style-image: url("../../assets/images/onboarding/li_circulo_active.svg") !important;
  background-color: transparent !important;
  margin-top: 5px !important;
}
.img_carousel {
  position: absolute;
  right: 0;
  top: 0;
  border-radius: 16px;
}
span.carousel-control-prev-icon {
  background-image: url("../../assets/images/onboarding/icon_previus.svg") !important;
  width: 28px;
  height: 28px;
  background: #ffffff;
  border-radius: 100px;
}
span.carousel-control-next-icon {
  background-image: url("../../assets/images/onboarding/icon_next.svg") !important;
  width: 28px;
  height: 28px;
  background: #ffffff;
  //color: navy;
  // content: ">";
  border-radius: 100px;
}
span.carousel-control-next-icon:hover {
  background-image: url("../../assets/images/onboarding/icon_next_hover.svg") !important;
}
span.carousel-control-prev-icon:hover {
  background-image: url("../../assets/images/onboarding/icon_next_hover.svg") !important;
  transform: rotate(180deg);
}
</style>