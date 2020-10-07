<template>  
  <div id="app">
    <div class="page-freeUser py-3">
      <div class="container">
        <div class="row">
          <div class="col-12 col-md-6 col-lg-12 col-xl-12">
            <div class="cont-freeUser-text d-flex flex-column justify-content-around mt-0 mt-md-5">
              <div class="cont-title">
                <p class="title-1 mb-0">¡Bienvenido a tu Virtual Partner!</p>
                <p class="title-2 mb-0">{{this.$route.params.cc}}</p>
                <p
                  class="desc mt-5 pr-0 pr-md-5"
                >Selecciona una solicitud para ver su detalle</p>
              </div>
              <!-- .cont-title -->                
                <b-table 
                  :items="filas" 
                  :fields="campos" 
                  :bordered="bordered" 
                  hover                    
                  @row-clicked="selected">                  
                  
                </b-table>                
                  
                  <button class="button1">
                    <img class="img1" src="@/assets/images/icons/exitWhite.svg">
                  Salir
                </button>
              
              <div class="footer1">
                <p class="p1">Powered</p>
                <img align="right" src="@/assets/images/icons/logo-dp.svg" alt="logo dp" />
              </div>
            </div>            
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions, mapState } from "vuex";
import serverConfig from "./../../services/config";
export default {
  name: "FreeUser",
  components: {},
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
      img1: 'circle-clock.svg',
      img2: 'circle-clock.svg',
      
      campos: [ 
        { key: 'idSol', label:'ID de la solicitud', class: 'text-left'  }, 
        { key: 'fechaSol', label: 'Fecha de la solicitud', class: 'text-center'   }, 
        { key: 'fechaPer', label: 'Fechas del permiso', class: 'text-center'  }, 
        { key: 'esatado', label: 'Estado de la solicitud', class: 'text-center'  },
        { key: 'tiquetes', label: 'Tiquetes', class: 'text-center'  }
      ],
      filas: [
        /*{ idSol: "PS001", fechaSol: '01/09/2020',fechaPer: '10/10/2020', estado:'circle-check.svg',  tiquetes: 'Si'},
        { idSol: "PS002", fechaSol: '01/09/2020',fechaPer: '10/10/2020', estado:'circle-check.svg',  tiquetes: 'Si'},
        { idSol: "PS002", fechaSol: '01/09/2020',fechaPer: '10/10/2020', estado:'circle-check.svg',  tiquetes: 'Si'}
        */
      ]
    };
  },
  methods: {
    ...mapActions("modRequest", [
      "actGetRequestsFree",
    ]),
    selected() {
      // 'record' will be the row data from items
      // `index` will be the visible row number (available in the v-model 'shownItems')      
      //this.$router.push({ path: '/details/:recordId' }) {{}}
      this.$router.push({ path: '/inforequest' })
    }
  },
  beforeMount() {    
    this.actGetRequestsFree({cc: this.$route.params.cc}).then(() =>{
                  for(let i=0; i < this.requestsFree.data.length; i++){
                    this.filas.push({
                      "idSol": this.requestsFree.data[i].license_id,
                      "fechaSol": this.requestsFree.data[i].date.substring(0,10),
                      "fechaPer": this.requestsFree.data[i].license_dates,
                      "estado": this.requestsFree.data[i].status,
                      "tiquetes": (this.requestsFree.data[i].tickets == 1) ? 'Si':'No'
                    });
                  }
                }).catch((response) => {
                  this.error.flag = true;
                  this.error.class = "is-invalid";
                  this.error.message = "No se pudo conectar al servicio: "+response;
                });
  },
  computed: {    
    ...mapState("modRequest",["requestsFree"]),    
  },
};
</script>

<style lang="scss">
  .cont-freeUser-text {
    .cont-title {
      color: #1c3a4e;
      .title-1 {
        font-size: 32px;
      }
      .title-2 {
        font-weight: bold;
        font-size: 34px;
        line-height: 36px;

        @media (min-width: 768px) {
          font-size: 80px;
          line-height: 80px;
        }
      }
    }
    .form-freeUser {
      .form-group {
        label {
          position: absolute;
          color: #454545;
          font-size: 12px;
          background-color: #ffffff;
          padding: 4px;
          top: -16px;
          left: 10px;
        }
        input[type="text"] {
          height: 36px;
          border: 1px solid #454545;
          border-radius: 4px;
          padding: 0 10px;
        }
      }
      button {
        background: #269887;
        color: #ffffff;
        border-radius: 50px;
        height: 36px;
        font-size: 16px;

        &:hover {
          background: darken(#269887, 5);
        }
      }
    }
    .footer1 {
    position: fixed;
    left: 0;
    bottom: 0;
    width: 100%;
    background-color: #1C3A4E;
    color: white;
    text-align: right;
  }
  .p1{
    font-family: "Poppins";
    color: #FFFFFF;
    font-style: normal;
    font-weight: 500;
    font-size: 10px;
    line-height: 15px;
    //text-align: right;
  }
  .button1 {
    background: #1C3A4E;
    color: #ffffff;
    border-radius: 50px;
    height: 32px;
    width: 70;    
    font-size: 16px;
    text-align: left !important;   
    padding-left: 5%;
    padding-right: 5%;
    &:hover {
      background: darken(#cddce6, 5);
    }
  }
  .tabla1{  
    border-radius: 5px;
    border: 3px solid #1C3A4E;
    border-color: #1C3A4E;  
    -moz-border-radius: 6px;
    border-collapse: separate;
    border-spacing: 0px;
    width: 530px
  }
  .img1 {
    width: 18px;
    height: 18px;
    //position: absolute;
    left: 100%;
    top: 100%; 
    //margin-left: -9px;
    //margin-top: 9px;
    float: center;
    //clear: center;
  }
  .centerImg1 {
    width: 16px;
    height: 16px;
    //position: absolute;
    //left: 50%;
    top: 100%; 
    //margin-left: -8px;
    //margin-top: 8px;
    float: right;
    //clear: center;
  }
} 
</style>