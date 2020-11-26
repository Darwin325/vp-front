<template>
  <div id="page-forum" class="d-flex">    
    <div class="layout-content container-fluid">      
      <div class="page-forum py-0">
        <div class="row header">
          <div class="col-3">
            <div class="cont-first-icon">
              <span class="icon-logovp"></span>
            </div>
          </div>
          <div class="col-9 center">
            Foro de información para el Derecho de petición - DP0012
          </div>
        </div>
        <div class="container">      
          <div class="row">
            <div class="col-12 col-md-12 col-lg-12 col-xl-12">                            
              <div class="cont-forum-text d-flex flex-column justify-content-around mt-0 mt-md-1">
              <!-- .cont-title> -->
                <form
                  action="#"
                  class="form-forum mt-5 mb-2 mb-md-5 align-items-center"
                  >
                  <div class="row">
                    <div class="col-12 mb-md-5">
                      <p class="title-1"><b>Participantes:</b> Diego Franco (Diseñador UX I), Mauricio Reina (Desarrollador FrontEnd), Kevin Herrera (Desarrollador Backend)</p>
                      <p class="title-1"><b>Responsable:</b> Andrea Parra (Relaciones Laborales)</p>
                    </div>  
                  </div>
                  <div class="row">
                    <div class="col-12 mb-md-0">
                      <b-alert show><b>Petición: </b>Diego, para este derecho de petición necesito que me envies la documentación blablabla asociada al proceso entre Septiembre y Noviembre, gracias, quedo atento!</b-alert>
                    </div>  
                  </div>
                  <div class="row">
                    <div class="col-12 mb-md-2 mt-4 mx-5">
                      <p class="title-1"><b>Nueva respuesta</b></p>
                      <p class="title-1"><b>Conversación</b></p>
                    </div>  
                  </div>
                  <div class="row">
                    <div class="col-12 col-lg-8 pr-0 pl-5">
                        <b-card-group deck>
                          <b-card
                            header=""
                            header-tag="header"
                            footer=""
                            footer-tag="footer"
                            title=""
                          >
                            <template #header>
                                <p class="title-1"><b>Diego Franco (Diseñador UX I)</b>
                                <span align="right">16/11/2020</span></p>
                            </template>
                            <b-card-text>
                              <p class="p1">Condimentum enim eget nam posuere venenatis, nibh. Vel facilisis libero quis massa nibh sit odio tristique auctor. Potenti diam enim facilisi ac nisi, at mauris viverra consequat. Dolor eros, congue nibh integer arcu. Donec augue porttitor viverra enim.</p>
                            </b-card-text>
                            <template #footer>
                              <p class="title-1" align="center"><b>0 Respuestas | ver</b></p>
                            </template>
                          </b-card>
                        </b-card-group>
                    </div>
                    <div class="col-12 col-lg-4 pr-0 pr-5">
                      <b-card-group>
                        <b-card 
                          title="" 
                          header=""
                          header-tag="header" 
                          footer-tag="footer">
                            <template #header>
                              <p class="title-1" align="center"><b>Archivos Adjuntos (2)</b></p>
                            </template>
                            <b-card-text>
                              <p class="p1">
                                documentouno.pdf<br>
                                documentodos.csv
                              </p>
                            </b-card-text>
                        </b-card>
                      </b-card-group>
                    </div>
                  </div>
                  <div class="row">
                    <div class="col-12 col-lg-8 pr-0 mt-3 pl-5">
                        <b-card-group deck>
                          <b-card
                            header=""
                            header-tag="header"
                            footer=""
                            footer-tag="footer"
                            title=""
                          >
                            <template #header>
                                <p class="title-1"><b>Andrea Parra (Relaciones Laborales)</b>
                                <span align="right">16/11/2020</span></p>
                            </template>
                            <b-card-text>
                              <p class="p1">Faucibus aliquam ac ornare elit id nisi, amet, odio. Consectetur velit nulla sociis enim in leo volutpat ligula id. Cursus gravida tincidunt sed turpis imperdiet pellentesque neque, purus. Varius nunc mollis quis dolor pretium. Pretium quam vivamus in etiam faucibus quis ut. Lorem egestas amet ut elementum tortor suspendisse et. Congue enim auctor laoreet nisi adipiscing nunc. Condimentum enim eget nam posuere venenatis, nibh. Vel facilisis libero quis massa nibh sit odio tristique auctor. Potenti diam enim facilisi ac nisi, at mauris viverra consequat. Dolor eros, congue nibh integer arcu. Donec augue porttitor viverra enim.</p>
                            </b-card-text>
                            <template #footer>
                              <p class="title-1" align="center"><b>2 Respuestas | ver</b></p>
                            </template>
                          </b-card>
                        </b-card-group>
                    </div>
                    <div class="col-12 col-lg-4 pr-0 mt-3 pr-5">
                      <b-card-group>
                        <b-card 
                          title="" 
                          header=""
                          header-tag="header" 
                          footer-tag="footer">
                            <template #header>
                              <p class="title-1" align="center"><b>Archivos Adjuntos (2)</b></p>
                            </template>
                            <b-card-text>
                              <p class="p1">
                                Formatounoabril.pdf<br>
                                Formatodosabril.csv
                              </p>
                            </b-card-text>
                        </b-card>
                      </b-card-group>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          <!-- .col -->
          </div>
        <!-- .row -->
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
//import TemplateLetter from "../approvals/TemplateLetter.vue";


export default {
  name: "InfoRequest",
  components: {
    
  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
      error: {
        flag: false,
        class: "", //is-invalid
        message: "",
      },
      success: {
        flag: false,
        class: "", //is-valid
        message: "",
      },
      email: '',
      statusSolicitud: '',
      iconSol: 'circle-check.svg',
      statusTicket: '',
      iconTkt: 'circle-check.svg',      
      tiquetes: false,
      permiso: false,
      aprobacion: false,
      tktFile: "",
      sharp_id: "",
      tickets: "",
      license: "",
      approval: "",
      validationEmail: false,
      validationSendEmail: false,
      modalsLocal: [],
    };
  },
  beforeMount(){
  },
  computed: {
    ...mapState("modRequest", ["requestFree","modals"]),
  },
  methods: {
    ...mapActions("modRequest", [
    "actGetRequestFree",
    "actSendEmailDocs",
    "actGetModals",
    ]),    

  },
};
</script>

<style lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Open+Sans&display=swap');
.page-forum {
  .title-3 {
        font-size: 22px;
        font-weight: bold;
        text-align: center;
        color: #1C3A4E;
      }
  .cont-forum-text {
    
    .title-1 {
      font-family: "Open Sans";
      font-size: 13px;
      line-height: 16px;
      font-weight: normal;
      color: #1C3A4E;
    }
    .title-2 {
      font-family: "Open Sans";
      font-size: 13px;
      line-height: 16px;
      font-weight: normal;
      color: #1C3A4E;
      align-content: center;
      text-align: center;
    }
    .title-3 {
      font-family: "Open Sans";
      font-size: 13px;
      line-height: 16px;
      font-weight: normal;
      color: #1C3A4E;
      align-content: center;
      text-align: right;
    }
    
    .form-forum {      
      .boton1 {
        background: #ffffff;
        color: #1C3A4E;
        border-color: #1C3A4E;
        font-family: "Poppins";
        border-radius: 5px;
        height: 32px;
        width: 170px;
        font-size: 14px;
        text-align: center !important;  
        padding-left: 15%;
        padding-right: 5%;
        &:hover {
          background: darken(#f6f8fa, 5);
        }
      }
      .boton2 {
        background: #8d9092;
        color: #ffffff;
        border-color: #8d9092;
        font-family: "Poppins";
        border-radius: 50px;
        height: 32px;
        width: 150px;
        font-size: 14px;
        text-align: center !important;  
        padding-left: 5%;
        padding-right: 5%;
        &:hover {
          background: darken(#7a7c7e, 5);
        }
      }
      .tabla1{  
        border-radius: 5px;
        border: 3px solid #ced2d3;
        border-color: #ced2d3;
        background: #ced2d3;  
        -moz-border-radius: 6px;
        border-collapse: separate;
        border-spacing: 0px;
        width: 530px;
        align-content: center;
        text-align: center;
      }
      .td1 {
        background: #ced2d3;
        color: #454545;
        font-family: "Open Sans";
        font-weight: normal;
        font-size: 12px;
        line-height: 19px;
        padding-left: 1%;
        padding-right: 1%;
        width: 100px;
      }
      .p1 {
        font-family: "Open Sans";
        font-style: normal;        
        font-size: 13px;
        line-height: 16px;
        color: #1C3A4E;
      } 
    }
  }
  .button2 {
    background: #ffffff;
    color: #8d9092;
    border-color: #ffffff;
    font-family: "Poppins";
    height: 32px;
    width: 120px;
    font-size: 14px;
    text-align: center !important;  
    padding-left: 2%;
    padding-right: 2%;
    &:hover {
      background: darken(#ffffff, 5);
    }
  }
  .button4 {
    -webkit-appearance: button;
    -moz-appearance: button;
    appearance: button;
    text-decoration: none;
    color: initial;
  }  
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

  .center {
    display: flex;
    align-items: center;
  }
  .img1 {
    width: 90px;
    height: 130px;
    //position: absolute;
    left: 50%;
    top: 50%; 
    margin-left: -2px;
    margin-top: -2px;
    //float: left;
    //fill: white;
    //clear: right;
    align-content: center;
  }
  .centerImg {
    width: 19px;
    height: 19px;
    //position: absolute;
    //left: 50%;
    top: 100%; 
    //margin-left: -8px;
    //margin-top: 8px;
    float: left;
    fill: white;
    //clear: right;
  }
  .row1 {
    align-content: center;
    background: #ced2d3;
  }
  .mycheck 
  { 
    vertical-align: middle;
    position: relative;
    bottom: 1px;
    margin: 0px 20px 0px 3px;
  }

  .cont-first-icon {
    font-size: 80px;
    color: #ffffff;
  }

  .header {
    background-color: #1C6776;
    font-family: "Poppins";
    padding: 0px;
    text-align: center;
    color: white;
    font-size: 20px;
  }
}

</style>