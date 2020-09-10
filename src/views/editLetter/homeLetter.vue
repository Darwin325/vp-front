<template>
  <div id="page-homerequest" class="d-flex">
    <MainBarMenu />
    <div class="layout-content container-fluid">
      <!--HeadingUser /-->      
      <div class="page-letter py-3">
        <div class="container">
          <p class="title-3 mb-0">EDICIÓN DE PLANTILLA: PERMISOS SINDICALES</p>
          <div class="row">
            <div class="col-12 col-md-6 col-lg-6 col-xl-6">              
              <!-- .cont-title class="form-request mt-5 mb-5 mb-md-5 d-flex flex-column flex-md-row align-items-center"> -->
              <form
                action="#"
                class="form-letter mt-5 mb-5 mb-md-5 align-items-center"
                >                
                
                <div class="row">
                  <div class="col-12 mb-md-2">
                    <p class="title-1">1. Hoja Membreteada</p>
                  </div>  
                </div>   
                <div class="row">
                  <div class="col-5 ml-3 mb-md-0">
                    <p class="title-1">No hay Plantilla</p>
                  </div>  
                  <div class="col-4 ml-3 mb-md-5">
                    <button class="boton1">
                      <img class="centerImg" src="@/assets/images/icons/upload.svg">
                      Cambiar plantilla
                    </button>
                  </div>  
                </div>                            
                <div class="row">
                  <div class="col-12 mb-md-0">                    
                    <p class="title-1">2. Contexto Legal</p>
                  </div>                            
                </div>
                <div class="row">
                  <div class="col-11 ml-3 mb-md-0">                    
                    <textarea class="form-control" v-model="infoAdicional" placeholder="Redacta el nuevo texto..." rows="4" cols="35"></textarea>
                  </div>                            
                </div>
                <div class="row">
                  <div class="col-11 ml-3 mb-md-2">                    
                    <p class="p2">Guardar texto</p>
                  </div>                            
                </div>
                <div class="row">
                  <div class="col-12 mb-md-0">                    
                    <p class="title-1">3. Firmas</p>
                  </div>                            
                </div>
                <div class="row">
                  <div class="col-5 ml-3 mb-md-2">
                    <b-card-group>
                      <b-card>
                        <b-card-text>
                          
                        </b-card-text>                        
                      </b-card>
                    </b-card-group>
                  </div>
                  <div class="col-5 ml-3 mb-md-2">
                    <b-card-group>
                      <b-card>
                        <b-card-text>
                          
                        </b-card-text>                        
                      </b-card>
                    </b-card-group>
                  </div>
                </div>
                <div class="row">
                  <div class="col-5 ml-3 mb-md-2">                    
                          <p class="p2">Cargar firma</p>
                        
                  </div>
                  <div class="col-5 ml-3 mb-md-2">
                          <p class="p2">Cargar firma</p>                    
                  </div>
                </div>
                <div class="row">
                  <div class="col-5 ml-3 mb-md-0">
                    <p class="p3">Nombre:</p>
                  </div>
                  <div class="col-5 ml-3 mb-md-0">
                    <p class="p3">Nombre:</p>
                  </div>
                </div>
                <div class="row">
                  <div class="col-5 ml-3 mb-md-2">
                    <input type="text" v-model="firma1" class="form-control" id="">
                  </div>
                  <div class="col-5 ml-3 mb-md-2">
                    <input type="text" v-model="firma2" class="form-control" id="">
                  </div>
                </div>
                <div class="row">
                  <div class="col-5 ml-3 mb-md-0">
                    <p class="p3">Cargo sindical:</p>
                  </div>
                  <div class="col-5 ml-3 mb-md-0">
                    <p class="p3">Cargo sindical:</p>
                  </div>
                </div>
                <div class="row">
                  <div class="col-5 ml-3 mb-md-2">
                    <input type="text" v-model="firma1" class="form-control" id="">
                  </div>
                  <div class="col-5 ml-3 mb-md-3">
                    <input type="text" v-model="firma2" class="form-control" id="">
                  </div>
                </div>
                <div class="row">
                  <div class="col-12 mb-md-0" align="center">
                    <button class="boton2">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2.22222 20H17.7778C18.3671 20 18.9324 19.7659 19.3491 19.3491C19.7659 18.9324 20 18.3671 20 17.7778V5.55556L14.4444 0H2.22222C1.63285 0 1.06762 0.234126 0.650874 0.650874C0.234126 1.06762 0 1.63285 0 2.22222V17.7778C0 18.3671 0.234126 18.9324 0.650874 19.3491C1.06762 19.7659 1.63285 20 2.22222 20ZM4.44444 2.22222H8.88889V4.44444H11.1111V2.22222H13.3333V6.66667H4.44444V2.22222ZM4.44444 11.1111H15.5556V17.7778H4.44444V11.1111Z" fill="white"/>
                      </svg>
                      Guardar
                    </button>
                  </div>                            
                </div>
              </form>                        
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
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
//import HeadingUser from "@/components/user/HeadingUser.vue";

export default {
  name: "HomeOnBoarding",
  components: {
    MainBarMenu,
    //HeadingUser,    
  },
  data() {
    return {
    };
  },  
};
</script>

<style lang="scss">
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
      .form-group-req {
        label {
          position: absolute;
          color: #454545;
          font-size: 12px;
          background-color: #E9ECEE;
          padding: 4px;
          top: -16px;
          left: 10px;
        }
        input[type="text"] {
          height: 32px;
          border: 1px solid #454545;
          border-radius: 4px;
          padding: 0 10px;
        }
      }
      /*button {
        background: #E9ECEE;
        color: #1C3A4E;
        //border-radius: 50px;
        height: 32px;
        font-size: 16px;
        text-align: left !important;   
        padding-left: 5%;
        padding-right: 5%;
        &:hover {
          background: darken(#cddce6, 5);
        }
      }*/
      .p1 {
        font-family: "Open Sans";
        font-style: normal;
        font-weight: 600;
        font-size: 12px;
        line-height: 22px;
        color: #454545
      }            
    }
  }
}
.p2 {
        font-family: "Open Sans";
        font-style: normal;
        font-weight: bold;
        font-size: 12px;
        line-height: 16px;
        color: #454545;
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
        line-height: 20px;
        color: #303030;
}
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
</style>