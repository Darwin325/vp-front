<template>
  <div id="page-inforeq" class="d-flex">
    <!--MainBarMenu /-->
    <div class="layout-content container-fluid">
      <!--HeadingUser /-->      
      <div class="page-inforeq py-3">
        <div class="container">          
          <div class="row">
            <div class="col-12 col-md-6 col-lg-6 col-xl-6">
              <p class="title-3 mb-0">SOLICITUD DE PERMISOS SINDICAL - PS0001</p>
              <div class="cont-inforeq-text d-flex flex-column justify-content-around mt-0 mt-md-1">
              <!-- .cont-title> -->
              <form
                action="#"
                class="form-inforeq mt-5 mb-2 mb-md-5 align-items-center"
                >                
                
                <div class="row">
                  <div class="col-12 mb-md-5">
                    <p class="title-1">Selecciona los archivos que quieres gestionar y luego decide qué quieres hacer con ellos.</p>
                  </div>  
                </div>   
                <div class="row">
                  <div class="col-4 mb-md-0" align="center">
                    <img class="img1" src="@/assets/images/requests/carta1.jpg">
                  </div>  
                  <div class="col-4 mb-md-0" align="center">
                    <img class="img1" src="@/assets/images/requests/carta2.jpg">
                  </div>  
                  <div class="col-4 mb-md-0" align="center">
                    <img class="img1" src="@/assets/images/requests/carta3.jpg">
                  </div>  
                </div>
                <div class="row">
                  <div class="col-4 mb-md-0">
                    <p class="title-2">Solicitud Permiso Sindical</p>
                  </div>                  
                  <div class="col-4 mb-md-0">
                    <p class="title-2">Aprobación Permiso Sindical</p>
                  </div>  
                  <div class="col-4 mb-md-0">
                    <p class="title-2">Tiquetes</p>
                  </div>  
                </div> 
                <div class="row">
                  <div class="col-4 mb-md-0"> 
                    <button class="boton1">                   
                    <img class="centerImg" src="@/assets/images/icons/print.svg">
                      Imprimir
                    </button>
                  </div>
                  <div class="col-4 mb-md-0"> 
                    <button class="boton1">                   
                    <img class="centerImg" src="@/assets/images/icons/mail.svg">
                      Enviar al correo
                    </button>
                  </div>
                  <div class="col-4 mb-md-5"> 
                    <button class="boton1">                   
                    <img class="centerImg" src="@/assets/images/icons/download.svg">
                      Descargar
                    </button>
                  </div>
                </div>                
                
                <div class="row">
                  <div class="col-6 ml-0 mb-md-0" align="right">
                    <p class="title-3">Correo electronico</p>
                  </div>
                  <div class="col-6 ml-0 mb-md-5" align="left">
                    <input type="text" placeholder="ejemplo@gmail.com" v-model="firma2" class="form-control" id="">
                  </div>
                </div>
                <div>

                  <table class="tabla1">
                    <thead>
                      <tr>
                        <th class="td1">Recuerda que debes legalizar tu permiso mediante SAM portal y tus viáticos mediante MOBILEXPENSE.</th>                        
                      </tr>
                      <tr>
                        <td class="td1"><b>ID Sharp: 30305689 - <u>Copiar</u></b></td>                        
                      </tr>
                      <tr>
                        <td class="td1"><img class="logoImg" src="@/assets/images/icons/sam.svg"> - <img class="logoImg" src="@/assets/images/icons/mobilexpense.svg"></td>
                      </tr>
                      <tr>
                        <td class="td1">Da clic en la plataforma que desees para visitarla</td>
                      </tr>
                    </thead>
                  </table>
                </div>                
              </form>  
              </div>                      
            </div>
            <div class="col-12 col-md-6 col-lg-6 col-xl-6">
              <div class="row">
                <div class="col-12">
                  <img align="center" width="520" height="100" src="@/assets/images/requests/letterHeader.png" alt="">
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
                  <img align="center" width="520" height="100" src="@/assets/images/requests/footter.png" alt="">
                </div>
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
//import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
//import HeadingUser from "@/components/user/HeadingUser.vue";

export default {
  name: "InfoRequest",
  components: {
    //MainBarMenu,
    //HeadingUser,    
  },
  data() {
    return {
    };
  },  
};
</script>

<style lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Open+Sans&display=swap');
.page-inforeq {
  .title-3 {
        font-size: 22px;
        font-weight: bold;
        text-align: center;
        color: #1C3A4E;
      }
  .cont-inforeq-text {
    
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
    
    .form-inforeq {      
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
}

</style>