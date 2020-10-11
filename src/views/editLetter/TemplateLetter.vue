<template>
  <div id="page-Templateletter" class="d-flex">    
    <div class="layout-content container-fluid">
      <!--HeadingUser /-->      
      <div class="page-Templateletter py-3">
        <div class="container" style="border:1px solid #cecece;">                      
          <div class="row">
            <div class="col-12">
              <img align="center" width="475" height="100" 
                :src="serverPath+'/'+template.data.header_img"
              >
            </div> 
          </div>
          <div class="row">
            <div class="col-12">
              <p class="p3"><br>
                <i>/Ciudad, fecha/</i><br>
                <b>Sres.<br>
                Bavaria S.A</b><br>                
                <i>/Nombre Business Partner/</i><br>
                <i>/Cargo Business Partner/</i><br>
                <br>
                <b>Ref: Permisos Sindicales<br>
                <br>
                Cordial saludo,<br></b>
                <i>/Nombre del solicitante/, /Cargo del solicitante/ del /Sindicato/</i>, <b>me dirijo a 
                ustedes para informarles que el día</b><i> /Fecha1/</i><b> con motivo de</b><i> /motivo del permiso/ </i>
                <b>haremos uso de nuestros permisos sindicales para los siguientes socios: </b><br><br>
                <i>/colaborador uno/, /colaborador dos/...</i><br><br>
                <b>{{template.data.legalContext}}</b><br><br>
                <i>/Información Adicional/</i><br><br>
                <b>Agradezco la atención prestada y quedo atento a su pronta respuesta.<br> 
                Cordialmente</b>

              </p>
            </div>
          </div>
          <div class="row">
            <div class="col-6">
              <img align="center" width="150" height="100" 
                :src="serverPath+'/'+template.data.signature1"
              >
            </div>
            <div class="col-6">
              <img align="center" width="150" height="100" 
                :src="serverPath+'/'+template.data.signature2"
              >
            </div>
          </div>
          <div class="row">
            <div class="col-6">
              <p class="p3">{{template.data.name1}}</p>
            </div>
            <div class="col-6">
              <p class="p3">{{template.data.name2}}</p>
            </div>
          </div>
          <div class="row">
            <div class="col-6">
              <p class="p3">{{template.data.position1}}</p>
            </div>
            <div class="col-6">
              <p class="p3">{{template.data.position2}}</p>
            </div>
          </div>
          <div class="row">
            <div class="col-12">
              <img align="center" width="475" height="100" 
              :src="serverPath+'/'+template.data.footer_img"
              >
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
  name: "TemplateLetter",
  components: {  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
    };
  },
  beforeMount() {
    this.actGetTemplate();
  }, 
  computed: {
    ...mapState("modEditLetter", ["template"]), 
  },
  methods: {
    ...mapActions("modEditLetter", [
      "actGetTemplate",
    ]),   
  },
};
</script>

<style lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Open+Sans&display=swap');
.page-letter {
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
}
</style>