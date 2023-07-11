<template>
  <div id="page-letter-request" class="d-flex">    
    <div class="layout-content container-fluid">
      <!--HeadingUser /-->      
      <div class="page-letter-request py-0">
        <div class="container" style="border:1px solid #cecece;">                      
          <div class="row">
            <!--iv class="col-12 col-md-12 col-lg-12 col-xl-6"-->
              <img 
                :src="serverPath+'/'+templateLetter.header_img"
                @error="imageLoadError"
                id="myButton"
              >
            <!--/div-->
          </div>
          <div class="row">
            <div class="col-12 layout-content container-fluid d-flex">
              <p class="p3"><br>
                <i>{{this.city}}, {{this.dateString}} </i><br>
                Sres.<br>
                {{this.society}}<br>                
                <b class="p1">{{bp}}</b><br>
                <i>Business Partner</i><br>
                <br>
                Ref: Permisos Sindicales<br>
                <br>
                Cordial saludo,<br>
                <b class="p1">{{this.user.name}}, {{this.user.core_role_name}} de {{this.user.labor_union_admin_name}}</b>, me dirijo a 
                ustedes para informarles entre los días<b class="p1"> {{fechaIni}} al {{fechaFin}}</b> 
                <span v-show="unDiaPermiso"> entre las horas {{horaIni}} a {{horaFin}} (Formato 24H),</span>
                con motivo de <b class="p1"> {{motivoPermiso}} </b> solicitamos los permisos sindicales correspondientes para 
                los siguientes socios:<br>
                <b class="p1">
                  <span v-for="(colaborador, index) in colaboradores" :key="index">
                    <span v-if="colaborador && colaborador != null">
                      {{ colaborador.name }},
                    </span>
                  </span>
                </b>
                <br>

                <span v-show="tiquetes">
                  <br>
                  De acuerdo a la convención colectiva de trabajo también solicitamos viáticos y tiquetes.
                  <br>
                </span>                
                <br>

                <template v-if="isNational && !tiquetes">
                    <br>
                    Ciudad Destino:
                    <b class="p1">
                      {{this.ciudadInter}}
                    </b>.
                    <br>
                </template>

                <template v-if="tiquetes">
                    <template v-if="isNational">
                      <br>
                      Ciudad Destino:
                      <b class="p1">
                        {{ this.ciudadInter }}
                      </b>.
                      <br>
                      <br>
                      Ciudad Origen:
                      <b class="p1">
                        {{ this.ciudadActividad }}
                      </b>.
                      <br>
                    </template>
                  <template v-else>
                     <span v-if="isInternational">
                      Pais Destino:
                      <b class="p1">
                        {{ this.countryDestino }}
                      </b>.
                    </span>
                    <br>
                    Ciudad Destino:
                    <b class="p1">
                      {{ this.ciudadInter }}
                    </b>.
                    <br>
                    Ciudad Origen:
                    <b class="p1">
                      {{ this.ciudadActividad }}
                    </b>.
                    <br>
                  </template>
                </template>

                <br>
                {{templateLetter.legal_context}}<br><br>
                <b class="p1">{{infoAdicional}}</b><br><br>
                Agradezco la atención prestada y quedo atento a su pronta respuesta.<br> 
                Cordialmente,
              </p>
            </div>
          </div>
          <div class="row">
            <div class="col-6">
              <img align="center" style="width:100px;height:100px;"
                :src="serverPath+'/'+templateLetter.signature1"
                @error="imageLoadError"
              >
            </div>
            <div class="col-6">
              <img align="center" style="width:100px;height:100px;"
                :src="serverPath+'/'+templateLetter.signature2"
                @error="imageLoadError"
              >
            </div>
          </div>
          <div class="row">
            <div class="col-6">
              <p class="p3">{{templateLetter.name1}}</p>
            </div>
            <div class="col-6">
              <p class="p3">{{templateLetter.name2}}</p>
            </div>
          </div>
          <div class="row">
            <div class="col-6">
              <p class="p3">{{templateLetter.position1}}</p>
            </div>
            <div class="col-6">
              <p class="p3">{{templateLetter.position2}}</p>
            </div>
          </div>
          <div class="row">
            <div class="col-12">
              <img align="center" width="455" height="100" 
              :src="serverPath+'/'+templateLetter.footer_img"
              @error="imageLoadError"              
              >
              <b-tooltip 
                target="myButton"
                custom-class="veryLongTooltip"
                placement="top"
                :show.sync="show"
                variant="warning">
                <b>
                  Recuerda que puedes personalizar tu plantilla<br> en la sección 
                  <router-link to="/editletter">
                    <u>"Editar plantilla"</u>
                  </router-link>
                </b>
              </b-tooltip>
            </div>
          </div>
        </div>          
      <!-- .layout-content -->
      </div>
    </div>
  </div>
  <!-- #page-request -->
</template>

<script>
import { mapActions, mapState } from "vuex";
import serverConfig from "./../../services/config";

export default {
  props: {
    bp: {
      type: String,
    },
    city: {
      type: String
    },
    society: {
      type: String
    },
    fechaIni: {
      type: String
    },
    fechaFin: {
      type: String
    },
    motivoPermiso: {
      type: String
    },
    colaboradores:{
      type: Array
    },
    infoAdicional:{
      type: String
    },
    tiquetes: {
      type: Boolean
    },
    ciudadActividad: {
      type: String
    },
    countryDestino: {
      type: String
    },
    ciudadInter: {
      type: String
    },
    horaIni: {
      type: String
    },
    horaFin: {
      type: String
    },
    unDiaPermiso: {
      type: Boolean
    },
    optionCountry: {
      type: String
    }
    , isNational: {
      type: Boolean
    }
    , isInternational: {
      type: Boolean
    }
  },
  name: "TemplateLetter",
  components: {  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
      date: new Date(),
      show: true,
      templateLetter: [],
    };
  },
  beforeMount() {
    this.actGetTemplate().then(() =>{
        this.templateLetter = this.template.data;
      });
  },
  mounted() {
    setTimeout(() => {
      this.show = false;
    }, 9000);
  },
  computed: {
    ...mapState("modCore", ["user"]),
    ...mapState("modEditLetter", ["template"]), 

    dateString: function(){
      return new Date(this.date.getTime() - (this.date.getTimezoneOffset() * 60000 ))
              .toISOString()
              .split("T")[0];
    }
  },
  methods: {
    ...mapActions("modEditLetter", [
      "actGetTemplate",
    ]),

    imageLoadError(event) {
      event.target.src = "";
    }
  },
};
</script>

<style lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Open+Sans&display=swap');
.page-letter-request {
  .p2 {
    font-family: "Open Sans";
    font-style: normal;
    font-weight: bold;
    font-size: 10px;
    line-height: 16px;
    color: #303030;
    padding-left: 5%;
    text-align: right;
    vertical-align: bottom;
    text-decoration: underline;
  }
  .p3 {
    font-family: "Open Sans";
    font-style: normal;
    font-weight: normal;
    font-size: 12px;
    line-height: 18px;
    color: #454545;
  }

  img {
    width: 100%;
    height: auto;
  }

  .longTooltip .tooltip-inner {
    max-width: 400px;
  }

  .veryLongTooltip .tooltip-inner {
  /* This will make the max-width relative to the tooltip's container, by default this is body */
    max-width: 400px; 
  
  /* This will remove any limits, but should still wrap if overflowing the viewport */
  /* max-width: none; */ 
  }
}
</style>