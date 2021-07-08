<template>
  <div id="page-request" class="d-flex">
    <MainBarMenu />
    <div class="layout-content container-fluid">

      <HeadingUser />
      <div class="page-request py-3">
        <div class="container">
          <div class="row">
            <div class="col-md-12">
              <p class="title-4 mb-4 ml-4">
                <b class="mr-4">Detalle de tu reporte</b>   
                <span class="icon icon-check-calendar ml-4"></span> 7 de Julio del 2021
                <img data-v-7b041c48="" src="/img/circle-clock.539e33f2.svg" class="leftImg1 ml-5"> Pendiente
                <b-button pill class="text-center ml-5" size="lg" variant="success">
                    Modificar reporte 
                    <span class="icon icon-layout-edit"></span>
                </b-button>
              </p>
            </div>
          </div>
          <div class="row">
            <div class="col-8">
              <div class="alert alert-dark alert-sm" role="alert">
                <h5><span class="icon icon-info text-info"></span> Recuerda que tienes máximo 3 días hábiles para realizar la modificación de tu reporte.</h5>
              </div>
              <div class="card" style="border:none">
                <!-- Colabradores --->
                <div class="card-header text-left" style="border:none">
                  <b>El personal de tu punto de venta</b>
                </div>
                <div class="card-body">
                  <div class="table-responsive">
                    <datatable
                      :columns="datatable.columns"
                      :data="colaboradores"
                      class="table table-hover table-sm"              
                    >
                    </datatable>
                  </div>
                  <div class="col-12">
                      <b-button pill class="text-center text-success" size="lg" variant="light" style="border:none; background:none;">
                        Agregar colaborador<span class="icon icon-plus ml-2"></span>
                      </b-button>
                  </div>
                </div>

                <!-- novedades --->
                <div class="card-header text-left mt-4" style="border:none">
                  <b>Novedades que has reportado</b>
                </div>
                <div class="card-body">
                  <div class="table-responsive">
                    <datatable
                      :columns="datatable.columns"
                      :data="novedades"
                      class="table table-hover table-sm"              
                    >
                    </datatable>
                  </div>
                  <div class="col-12">
                      <b-button pill class="text-center text-success" size="lg" variant="light" style="border:none; background:none;">
                        Agregar novedad<span class="icon icon-plus ml-2"></span>
                      </b-button>
                  </div>
                  <div class="col-12 mt-4" style="padding-left: 0px;">
                    <b>Descripción de la novedad</b>
                    <b-form-textarea
                      id="textarea"
                      v-model="descripcion"
                      placeholder="Descripción de la novedad..."
                      rows="3"
                      max-rows="6"
                    ></b-form-textarea>
                  </div>
                </div>
              </div>
              <div class="col-md-12 mt-3 text-center">
                <b-button variant="success" pill v-on:click="confirmar_reporte" size="lg">
                  Guardar cambios
                  <span class="icon icon-checkmark"></span>
                </b-button>
              </div>
            </div>

            <div class="col-4">
              <div class="card">
                <div class="card-header">
                  <b><span class="icon icon-money mr-2 text-success"></span> Ganancias del día PUB BBC </b>
                </div>
                <div class="card-body">
                  <div class="row">
                    <div class="col-8">
                      <h6>Propinas totales del día</h6>
                    </div>
                    <div class="col-4 text-right">
                      <h6>$ 0</h6>
                    </div>
                  </div>

                  <div class="row mt-3">
                    <div class="col-8">
                      <h6><b>Bolsas de apoyo</b></h6>
                      <h6>Jefes de Zona y Supervisores</h6>
                    </div>
                    <div class="col-4 text-right">
                      <h6>$ 0</h6>
                    </div>
                  </div>

                  <div class="row mt-3">
                    <div class="col-8">
                      <h6><b>Bolsas de apoyo</b></h6>
                      <h6>Centro de procesos de alimentos</h6>
                    </div>
                    <div class="col-4 text-right">
                      <h6>$ 0</h6>
                    </div>
                  </div>

                  <div class="row mt-3">
                    <div class="col-8">
                      <h6><b>Bolsas de apoyo</b></h6>
                      <h6>Servicios generales</h6>
                    </div>
                    <div class="col-4 text-right">
                      <h6>$ 0</h6>
                    </div>
                  </div>

                  <div class="row mt-3">
                    <div class="col-8">
                      <h6 class="text-success"><b>Total distribuido</b></h6>
                      <h6>Empleados</h6>
                    </div>
                    <div class="col-4 text-right">
                      <h6>$ 0</h6>
                    </div>
                  </div>

                </div>
              </div>
              <div class="col-12" style="padding-left: 0px;">
                <b-button pill class="text-center text-success mt-2" variant="light" style="border:none; background:none;">
                  Ver historial de modificaciones en el reporte <span class="icon icon-eye1 ml-2"></span>
                </b-button>
              </div>
            </div>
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
//import TemplateLetter from "./TemplateLetter.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import { mapActions, mapState } from "vuex";
import serverConfig from "../../services/config";

export default {
  name: "tipsreporthistory",
  components: {
    MainBarMenu,
    //TemplateLetter,
    HeadingUser,    
  },
  data() {
    return {
      id: this.$route.params.id,
      descripcion: '',
      selected: [], // Must be an array reference!
      checked: false, 
      text: '',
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
      // Datatable puntos de ventas
      datatable: {
        total: 18,
        filter: "",
        perPage: 9,
        last_page: 2,
        page: 1,
        columns: [
          { 
            label: 'Nombre y apellidos', 
            field: "core_employee.name",
            align: "left", 
            headerClass: "text-left", 
          },
          {
            label: "Cargo",
            field: "core_employee.position.name",
            align: "center",
            headerClass: "text-center",
          },
          {
            label: "Liquidación",
            field: "id",
            align: "right",
            headerClass: "text-right",
            representedAs: function () {
              return "$ 0";
            }
          }
        ],
        rows: [],      
      },     
    };
  },
  beforeMount() {
    // Obtener data
    let data = {
      id: this.id,
      fecha: '2021-07-06',
    }
    this.actGetColaboradoresNovedades(data).then(() =>{
      //console.log(this.colaboradores, this.novedades, data)
    })
    .catch((response) => {
      this.error.flag = true;
      this.error.class = "is-invalid";
      this.error.message = "No se pudo conectar al servicio: error: "+response;
    });
  },
  computed: {    
    ...mapState("modCore", ["user", "userData"]),

    ...mapState("modTipshiftReportHistory", [
      "turnos", "loading", "colaboradores", "novedades"
    ]),
    
  }, 
  
  methods:{
    ...mapActions("modTipshiftReportHistory",[
      "actGetTurnos",
      "actGetColaboradoresNovedades"
    ]),

    confirmar_reporte(){

    }

  }  
};
</script>

<style lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Open+Sans&display=swap');
.page-request {
  .table tbody tr td {
    font-size: 10px;
    color: #454545;
  }
  
  .title-3 {
        font-size: 24px;
        font-weight: bold;
        color: #1C3A4E;
      }
  .cont-request-text {    
    .cont-title {
      color: #1c3a4e;
      .title-1 {
        font-size: 40px;
        font-weight: bold;
      }
      .title-2 {
        font-weight: bold;
        font-size: 25px;
        line-height: 27px;

        @media (min-width: 768px) {
          font-size: 80px;
          line-height: 80px;
        }
      }
    }
    .form-request {         
      .button1 {
        font-family: "Open Sans";
        background: #E9ECEE;
        color: #1C3A4E;
        font-weight: bold;
        //border-radius: 50px;
        height: 32px;
        font-size: 14px;
        text-align: left !important;   
        padding-left: 5%;
        padding-right: 5%;
        outline: none;
        border: none;
        &:hover {
          background: darken(#cddce6, 5);
          border: none;
        }
      }
      
      .button2 {
        background: #8d9092;
        color: #ffffff;
        border-color: #8d9092;
        font-family: "Poppins";
        border-radius: 100px;
        height: 42px;
        width: 220px;
        font-size: 14px;
        text-align: center !important;  
        padding-left: 2%;
        padding-right: 2%;
        &:hover {
          background: darken(#7a7c7e, 5);
        }

        .button3{          
          border-radius: 50px;
          font-family: "Open Sans";
          color: #1c3a4e;
          font-size: 20px;
          border: 0 none;
          outline: none;
          text-decoration: none;
          border: 2px solid #1c3a4e;
          /*&:hover {
              text-decoration: none;
              color: #ffffff;
              background: darken(#1c3a4e, 5);
          }*/
        }
      }
    }
  }
  .p1 {
    font-family: "Open Sans";
    font-style: normal;
    font-weight: 600;
    font-size: 12px;
    line-height: 16px;
    color: #454545;
  }
  .p2 {
    font-family: "Open Sans";
    font-style: normal;
    font-weight: 600;
    font-size: 10px;
    line-height: 15px;
    color: #979494;
    text-align: center !important;  
  } 
  .p3 {
    font-family: "Open Sans";
    font-style: normal;
    font-weight: 600;
    font-size: 12px;
    line-height: 16px;
    color: #999797;
  }
  .center {
    display: flex;
    align-items: center;
  }

  .button4 {
    background: #99A6AF;
    color: #ffffff;
    border-radius: 8px;
    height: 20px;
    font-size: 8px;
    text-align: left !important;   
    padding-left: 5%;
    padding-right: 5%;
    &:hover {
      background: darken(#99A6AF, 5);
    }
  }   
  .collapsed > .when-opened,
      :not(.collapsed) > .when-closed {
          display: none;
      }

  .centerImg2 {
    vertical-align: middle;
    position: relative;
    bottom: 2px;
    padding-right: 2%;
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
    //clear: right;
  }
  .mycheck 
  { 
    /*vertical-align: middle;
    position: relative;
    bottom: 1px;
    border-radius: 20%;*/
    width: 1.3em;
    height: 1.3em;
    
    border-radius: 30%;
    vertical-align: middle;
    border: 1px solid #ddd;
    -webkit-appearance: none;
    //outline: none;
    //cursor: pointer;
  }

  .mycheck:checked {
    background-color: #1C3A4E;
  }

    /* The switch - the box around the slider */
  .switch {
    position: relative;
    display: inline-block;
    width: 45px;
    height: 19px;
  }

  /* Hide default HTML checkbox */
  .switch input {
    opacity: 0;
    width: 0;
    height: 0;
  }

  /* The slider */
  .slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #ccc;
    -webkit-transition: .4s;
    transition: .4s;
  }

  .slider:before {
    position: absolute;
    content: "";
    height: 12px;
    width: 12px;
    left: 4px;
    bottom: 4px;
    background-color: #242424;
    -webkit-transition: .4s;
    transition: .4s;
  }

  input:checked + .slider {
    background-color: #779B49;
  }

  input:focus + .slider {
    box-shadow: 0 0 1px #779B49;
  }

  input:checked + .slider:before {
    -webkit-transform: translateX(26px);
    -ms-transform: translateX(26px);
    transform: translateX(26px);
  }

  /* Rounded sliders */
  .slider.round {
    border-radius: 34px;
  }

  .slider.round:before {
    border-radius: 50%;
  }

  .style-filter .vs__search::placeholder,
  .style-filter .vs__dropdown-toggle,
  .style-filter .vs__dropdown-menu {
    background: #dfe5fb;
    border: none;
    color: #394066;
    text-transform: lowercase;
    font-variant: small-caps;
    font-size: 11px;
    line-height: 12px;
  }

  .style-filter .vs__clear,
  .style-filter .vs__open-indicator {
    fill: #394066;
  }

  /* Center the loader */
  #loader {
    position: absolute;
    left: 50%;
    top: 50%;
    z-index: 1;
    width: 150px;
    height: 150px;
    margin: -75px 0 0 -75px;
    border: 16px solid #f3f3f3;
    border-radius: 50%;
    border-top: 16px solid #3498db;
    width: 120px;
    height: 120px;
    -webkit-animation: spin 2s linear infinite;
    animation: spin 2s linear infinite;
  }

  @-webkit-keyframes spin {
    0% { -webkit-transform: rotate(0deg); }
    100% { -webkit-transform: rotate(360deg); }
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  /* Add animation to "page content" */
  .animate-bottom {
    position: relative;
    -webkit-animation-name: animatebottom;
    -webkit-animation-duration: 1s;
    animation-name: animatebottom;
    animation-duration: 1s
  }

  @-webkit-keyframes animatebottom {
    from { bottom:-100px; opacity:0 } 
    to { bottom:0px; opacity:1 }
  }

  @keyframes animatebottom { 
    from{ bottom:-100px; opacity:0 } 
    to{ bottom:0; opacity:1 }
  }

  #myDiv {
    display: none;
    text-align: center;
  }

  .nav-item{
    text-decoration-color: #1c6776 !important;
    border-left-color:#1c6776 !important;
    border-left-width: thick !important;
    background-color: rgba(0, 0, 0, 0.03) !important;
  }

  .card-header{
    background-color: none !important;
  }

  
}
</style>