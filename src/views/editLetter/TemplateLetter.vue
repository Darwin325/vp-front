<template>
  <div id="page-Templateletter" class="d-flex">    
    <div class="layout-content container-fluid">
      <!--HeadingUser /-->      
      <div class="page-Templateletter py-3">
        <div class="container">                      
          <div class="row">
            <div class="col-12">
              <img align="center" width="520" height="100" src="http://permisos-sindicalesdev.52.248.91.44.nip.io/storage/templates/header.png" alt="">
            </div>
          </div>
          <div class="row">
            <div class="col-12">
              <p class="p3"><br>
                Barranquilla, 20 de Agosto de 2020<br>
                Sres. <br>
                Bavaria S.A<br>
                <b>{{bp}}</b>
                <br>
                Ref: Permisos Sindicales Cordial<br>
                Cordial Saludo<br>
                Jorge Armando Mejía Cervera, presidente del Sindicato nacional de 
                industria de trabajadores de las ramas agroalimentaria, bebidas, 
                alimentos, afines y similares de Colombia, “SINALTRAEMSICOL” me 
                dirijo a ustedes para informarles que el día <b>{{fechaIni}}</b> con motivo de 
                <b>{{motivoPermiso}}</b> haremos uso de nuestros permisos sindicales 
                para los siguientes socios:<br><br>
                {{colabo1}} {{idSharp1}}<br>
                De acuerdo al artículo 57 del código laboral, artículo 38 y 39 de 
                la constitución política de Colombia, artículos 353, 354, 405, 467, 
                468, 475 del CST y el convenio 87 y 98 de la OIT.<br><br>
                Agradezco la atención prestada y quedo atento a su pronta respuesta.<br>
                Cordialmente.
              </p>
            </div>
          </div>
          <div class="row">
            <div class="col-12">
              <img align="center" width="520" height="100" src="http://permisos-sindicalesdev.52.248.91.44.nip.io/storage/templates/header.png" alt="">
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
      error: {
        flag: false,
        class: "", //is-invalid
        message: "",
      },      
      header_img: "",
      footer_img: "",
      legalContext: "",
      name1: "",
      position1: "",
      name2: "",
      position2: "",
      signature1: '',
      signature2: ""
      
    };
  },
  computed: {    
    ...mapState("modCore", ["user"]),
  },
  methods: {
    ...mapActions("modEditLetter", [
      "actChangeLetter",
    ]),

    async sendLetterChgs() {
      this.error.flag = false;
      this.error.class = "";

      var formData = new FormData();
      
      var header = document.querySelector('#header');
      formData.append("header_img", header.files[0]);
      
      var footer = document.querySelector('#footer');
      formData.append("footer_img", footer.files[0]);
      
      var signature1 = document.querySelector('#signature1');
      formData.append("signature1", signature1.files[0]);

      var signature2 = document.querySelector('#signature2');
      formData.append("signature2", signature2.files[0]);

      formData.append("legalContext", this.legalContext);
      formData.append("name1", this.name1);
      formData.append("name2", this.name2);
      formData.append("position1", this.position1);
      formData.append("position2", this.position2);

      let response = await this.actChangeLetter(formData);
      if (response != true) {
        this.error.flag = true;
        this.error.class = "is-invalid";
        this.error.message = "Los datos ingresados no son correctos";
      } 
    }
  },
};
</script>

<style lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Open+Sans&display=swap');
.page-letter {
  .title-3 {
        font-size: 24px;
        font-weight: bold;
        color: #1C3A4E;
      }
  .cont-letter-text {    
    .cont-title {
      color: #1C3A4E;
      .title-1 {
        font-family: "Open Sans";
        font-size: 40px;
        font-weight: bold;
        color: #1C3A4E;
      }
      .title-2 {
        font-weight: bold;
        font-size: 25px;
        line-height: 27px;
        color: #1C3A4E;

        @media (min-width: 768px) {
          font-size: 80px;
          line-height: 80px;
        }
      }
    }
    .form-letter {      
      .boton1 {
        background: #ffffff;
        color: #1C3A4E;
        border-color: #1C3A4E;
        font-family: "Poppins";
        border-radius: 100px;
        height: 32px;
        width: 200px;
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
      .boton3 {
        background: none!important;
        border: none;
        padding: 0!important;
        /*optional*/
        font-family: "Poppins";
        /*input has OS specific font-family*/
        color: #069;
        text-decoration: underline;
        cursor: pointer;
      }
      .p1 {
        font-family: "Open Sans";
        font-style: normal;
        font-weight: 600;
        font-size: 15px;
        line-height: 22px;
        color: #1C3A4E;
      } 
    }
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
  .custom-file-upload {
      border: 1px solid #ccc;
      display: inline-block;
      padding: 1px 12px;
      cursor: pointer;
  }
  input[type="file"] {
    display: none;
  }
}
</style>