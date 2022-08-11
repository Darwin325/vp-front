<template>
  <div id="allsettings" class="d-flex">
    <MainBarMenuV2 />
    <div class="layout-content container-fluid">
      <HeadingUser />
      <div class="row-center">
          <div class="col-xs-12 col-md-8 col-lg-8 mx-auto">
            <b-tabs content-class="">
                <b-tab title="Cómo Funciona" active class="cont-carousel mt-5">
                  <b-carousel
                  id="carousel-1"
                  v-model="slide"
                  :interval="5000"
                  controls
                  indicators
                  background="#fffff"
                  img-width="1024"
                  img-height="350"
                  style="text-shadow: #000000;"
                  @sliding-start="onSlideStart"
                  @sliding-end="onSlideEnd"              
                >
                  <b-carousel-slide img-blank v-for="slide in data" :key="slide.id">
                    <div class="row">
                      <div class="col-xs-12 col-lg-6 col-xl-6 text-left">
                        <h2 class="mb-5">{{slide.title}}</h2>
                        <p class="p2" style="color:black">{{slide.text}}</p>
                      </div>
                      <div class="col-xs-12 col-lg-6 col-xl-6 text-center">                    
                        <img
                          width="100%"
                          :src="require('@/assets/images/icons/' + slide.image)"
                          alt="user print"
                          class="mb-0 mb-md-0"
                        />
                      </div>
                    </div>
                  </b-carousel-slide>
                </b-carousel>

                </b-tab>
                <b-tab title="Ajuste de puntajes"><p><UpdatePoints/></p></b-tab>
                <b-tab title="Actualización de la información"><UpdateInfo/></b-tab>
            </b-tabs>
          </div>
      </div>
    </div>
  </div>
  <!-- #page-onboarding -->
</template>

<script>
import MainBarMenuV2 from "../../components/layouts/MainBarMenuV2.vue";
import HeadingUser from "../../components/user/HeadingUser.vue";
import UpdateInfo from "../platformsettings/updateInfo.vue";
import UpdatePoints from "../platformsettings/updatePoints.vue";
import serverConfig from "./../../services/config";

export default {
    name: "AllSettings",
    components: {
    MainBarMenuV2,
    HeadingUser,
    UpdateInfo,
    UpdatePoints,
  },
  data() {
      return {
        serverPath: serverConfig.permisosURL,
        data:[
          {image:'Documents.svg',title:'Ten el control de la información',text:'Hemos creado increibles funcionalidades para que puedas editar toda la información de los negocios retail de la compañia. ¡Anímate a probarlo!'},
          {image:'Documents.svg',title:'Modifica los puntajes al instante',text:'Ahora podras editar y actualizar en tiempo real las decisiónes tomadas en los Comites de Propina. ¿Qué esperas para probarlo?'},
        ],
        slide: 0,
        sliding: null
      }
    },
  methods: {
    onSlideStart() {
        this.sliding = true
      },
      onSlideEnd() {
        this.sliding = false
      }
  },
}
</script>

<style lang="scss">
#allsettings{
  .cont-carousel {

    .carousel-control-next-icon,
    .carousel-control-prev-icon,
    .carousel-indicators {
      filter: invert(1);
    }
  }
    .nav-tabs{
        a{
            color:black;
            padding: 5px 15px;
        }
        a.active {
            background: rgba(38, 152, 135, 0.06);
            border-radius: 4px;
            border: 0;
            border-bottom: solid 3px;
            border-color: #269887;
    }
    }
}

</style>