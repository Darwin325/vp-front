<template>
  <div id="page-tips-pint-sale" class="d-flex">
    <MainBarMenuV2 />
    <div class="layout-content container-fluid">

      <HeadingUser />
      <div class="page-tips-pint-sale py-3">
        <div class="content-loader" v-if="loadingH">
          <div class="cssload-dots">
            <div class="cssload-dot"></div>
            <div class="cssload-dot"></div>
            <div class="cssload-dot"></div>
            <div class="cssload-dot"></div>
            <div class="cssload-dot"></div>
          </div>
        </div>
        <div class="container">
          <div class="row">
            <div class="col-md-12">
              <h2 style="color:#263238;">Ajuste de Puntos de Venta</h2>
            </div>
            <div class="col-md-3">
              <div class="col-12 mb-4" style="padding-left: 0px;">
                <button pill v-on:click="ver_historial" class="text-center text-ver-historial mt-2" variant="light"
                  style="border:none; background:none;">
                  Ver historial de ediciones <span class="icon icon-eye1 ml-2 mt-1"></span>
                </button>
              </div>
            </div>
          </div>
          <div class="row">
            <div class=" col-md-12">
              <div class="col-md-3">
                <b-button pill class="text-center button-danger pl-4" size="lg" variant="outline-danger"
                  style="border:none; width:169px;position:relative;top:50px;left:20px;" @click="limpiar()">
                  Quitar todos los filtros
                  <!--span class="icon icon-bin" style="width:20%;"></span-->
                </b-button>
              </div>

   <button class="button-secundary" style="margin-left: auto;
margin-bottom: 10px;
position: realtive;
width: 121px;
height: 40px;
border-radius: 100px;" v-b-toggle.accordion-1 variant="light">
                  <span class="when-opened" style="with:90%;">                            
                   Filtros
                    <img class="centerImg1 pl-0 mr-2 mt-1" src="@/assets/images/icons/filter.svg">
                  </span>
                  <span class="when-closed">
                    Filtros 
                    <img class="centerImg1 pl-0 mr-2 mt-1" src="@/assets/images/icons/filter.svg">
                  </span>
                </button>
            </div>

          </div>
          <div class="row">
            <div class="ml-8" style="width: -webkit-fill-available;">
              <b-collapse id="accordion-1" class="filtros" accordion="my-accordion" role="tabpanel" align="left">
                <b-card-body class="card mb-3 tab-filtros2">
                  <div class="row">
                     <div class="col-md-4 ">
                    <span class="cta" style="color: #5D5FEF;">Escenario</span>
                    <div class="linea">
                          <b-form-group>
                          <b-form-checkbox-group
                            id="check-scenario"
                            name="flavour-2"
                          >
                            <b-form-checkbox 
                              v-for="scenario in pointSaleIndex.scenarios" 
                              v-model="escenario"
                              :key="scenario.id"                           
                              :value="scenario.id"
                              name="checkScenarios"
                              >
                                {{ scenario.name }}
                            </b-form-checkbox>
                          </b-form-checkbox-group>
                        </b-form-group>
                       
                      </div>
                    </div>
                    <div class="col-md-4">
                      <span class="cta" style="color: #5D5FEF;">Punto de venta</span>
                      <div class="linea"> <b-form-select class="form-control mt-4 mb-4" v-model="bodegaSelected" :options="pointSaleIndex.points_sale" value-field="id" text-field="name">
                      <template #first>
                        <b-form-select-option :value="null" selected>- Punto de venta -</b-form-select-option>
                      </template>
                    </b-form-select></div>
                      
                    </div>
                    <div class="col-md-4">
                        <img class="rightImg1" src="@/assets/images/onboarding/add_information.svg">
                   
                      <!--b-button pill class="text-center mb-4 mt-4" size="lg" variant="success"
                        @click="obtenerDatatableFilter(1)">
                        Aplicar filtro
                      </b-button>
                      <br>
                      <b-button pill class="text-center" size="lg" variant="outline-danger" @click="limpiar()">
                        Limpiar filtro <span class="icon icon-bin"></span>
                      </b-button-->
                    </div>
                  </div>
                </b-card-body>
              </b-collapse>
            </div>
          </div>
          <div class="row">
            <div style="width: -webkit-fill-available;">
              <div class="ml-4 mt-2 mb-1 mr-1">
                <datatable :columns="datatable.columns" :data="datatable.rows" :filter="datatable.filter"
                  :per-page="datatable.perPage" :page="datatable.page" class="table table-hover table-borderless "
                  id="my-table">
                  <template slot-scope="{ row, columns }">
                    <tr @dblclick="verRegistro(row)">
                      <template>
                        <datatable-cell v-for="(column, j) in columns" :key="j" :column="column" :row="row">
                        </datatable-cell>
                      </template>
                    </tr>
                  </template>
                </datatable>
                <div class="col-12">
                  <b-pagination align="center" v-model="pagina" :total-rows="datatable.total"
                    :per-page="datatable.per_page" aria-controls="my-table"></b-pagination>
                </div>

                <div class="cont-no-data" v-show="datatable.rows.length <= 0">
                  <div class="col-12 col-md-8 col-lg-7 mx-auto mt-3">
                    <img src="@/assets/images/demands/user-mail.svg" alt="user email" width="100%" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- .row -->
        </div>
        <!-- .layout-content -->
      </div>

      <!-- modal -->
      <b-modal id="modal-scoped" centered>
        <template>
          <!--<div class="col-12 text-center">
            <h3>{{ this.mensaje }}</h3>
          </div>-->
          <div class="col-12 text-center">
            <h2><b>{{ bodega_title }}</b></h2>
            <p>Asignación de escenario</p>
            <div class="row">
              <div class="col-md-12">
                <b-form-checkbox id="checkboxM-1" v-model="escenarioM" name="checkboxM-1" value="1">
                Escenario 1
                </b-form-checkbox>
              </div>
              <div class="col-md-12">
                <b-form-checkbox id="checkboxM-2" v-model="escenarioM" name="checkboxM-2" value="2">
                  Escenario 2
                </b-form-checkbox>
              </div>
              <div class="col-md-12">
                <b-form-checkbox id="checkboxM-3" v-model="escenarioM" name="checkboxM-3" value="3">
                  Escenario 3
                </b-form-checkbox>
              </div>
            </div>
          </div>
        </template>

        <template #modal-footer="{}" class="text-center">
          <div class="col-12 text-center">
            <b-overlay :show="loadingSave" rounded opacity="0.6" spinner-variant="primary" class="d-inline-block mr-4">
              <button pill class="button-primary" :disabled="loadingSave" size="lg" variant="success"
                @click="confirmar()">
                <span class="cta">Confirmar</span>
                
              </button>
            </b-overlay>
          </div>
        </template>
      </b-modal>

      <!-- Mensaje modal -->
      <b-modal id="modal-msg" centered @hidden="obtenerDatatable(1)">
        <template>
          <div class="col-12 text-center">
            <h3>{{ this.mensaje }}</h3>
          </div>
        </template>
        <template #modal-footer="{ ok }" class="text-center">
          <div class="col-12 text-center">
            <b-button pill class="text-center" size="lg" variant="success" @click="ok()">
              Entendido
            </b-button>
          </div>



        </template>
      </b-modal>

      <b-modal id="modal-historial" size="xl" centered>
        <template>
          <div class="col-12 text-center">
            <h1 class="display-1 text-center" style="margin: auto; width: auto; margin-bottom: 35px"><span
                v-bind:class="modal_class"></span></h1>
            <!--<h3 v-if="historial.length > 0"><b>Historial del modificaciones realizadas</b></h3>
            <h3 v-if="historial.length == 0"><b>No tiene historial</b></h3>-->
            <h3 v-if="datatableHistorial.rows.length > 0"><b>Historial del modificaciones realizadas</b></h3>
            <h3 v-if="datatableHistorial.rows.length == 0"><b>No tiene historial</b></h3>
          </div>
          <div class="col-12">
            <!--<datatable
              :columns="datatableHistorial.columns"
              :data="this.historial"
              class="table table-hover table-borderless rounded-circle"
              v-if="historial.length > 0"
            >
            </datatable>-->
            <datatable :columns="datatableHistorial.columns" :data="datatableHistorial.rows"
              class="table table-hover table-borderless " v-if="datatableHistorial.rows.length > 0">
            </datatable>
          </div>
        </template>

        <template #modal-footer="{ ok }" class="text-center" style="width:100%;display:flex;">
          <div class="col-12 d-flex flex-column align-items-center mt-0 w-100">
            <button class="button-secundary text-center" size="lg" @click="ok()">
              <span class="cta-small">Volver</span>
            </button>
          </div>
        </template>
      </b-modal>


    </div>
  </div>

  <!-- #page-tips-pint-sale -->
</template>

<script>
import HeadingUser from "@/components/user/HeadingUser.vue";
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import { mapActions, mapState } from "vuex";
import serverConfig from "../../services/config";

export default {
  name: "tipspointsale",
  components: {
    MainBarMenuV2,
    //TemplateLetter,
    HeadingUser,
  },
  data() {
    return {
      id: [],
      fecha: this.$route.params.fecha,
      pdv: this.$route.params.pdv,
      escenario: [],
      pagina: null,
      bodegaSelected: null,
      bodegas: [],
      mensaje: '',

      // Modal
      bodega_title: '',
      pdvSelected: {},
      escenarioM: null,
      // Modal
      modal_title: '',
      modal_msg: '',
      modal_class: 'icon icon-success text-success',

      // Listado de turnos
      datatable: {
        filter: "",
        total: 18,
        per_page: 9,
        page: 1,
        last_page: 2,
        columns: [
          {
            label: "Nombre del Punto de Venta",
            field: "name",
            align: "left",
            sortable: true,
            headerClass: "text-left",
          },
          {
            label: "Codigo",
            field: "code",
            align: "left",
            headerClass: "text-left",

          },
          {
            label: "Escenario",
            field: "scene_name",
            align: "right",
            headerClass: "text-right",
          }
        ],
        rows: [],
      },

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

      // Datatable historial
      datatableHistorial: {
        total: 18,
        filter: "",
        perPage: 9,
        last_page: 2,
        page: 1,
        columns: [
          {
            label: 'Usuario',
            align: "left",
            field: "usuario",
            sortable: false,
          },
          {
            label: "Tipo de modificación",
            field: "accion",
            align: "left",
            representedAs: function (row) {
              return row.accion + ' - ' + row.colaborador;
            }
          },
          {
            label: "Origen",
            field: "origen",
            align: "left",
          },
          {
            label: "Fecha y hora",
            field: "fecha",
            align: "right",
          }
        ],
        rows: [
          {
            'usuario': '15 - Supervisor de bodega - SALUSTIANO SALCEDO AMAYA',
            'accion': 'Relacionar Bodega chapinero con el Escenario 1',
            'origen': 'Editar escenario',
            'fecha': '2022-04-07 11:43:19'
          }
        ],
      },

    };
  },

  watch: {
    pagina: function (pagina) {
      this.obtenerDatatable(pagina);
    }
  },
  mounted() {
    if (localStorage.user) {
      this.id = this.user.core_role_id;
      console.log('id', this.id);
    } else alert();

  },
  beforeMount() {
    this.getPdv();
  },
  computed: {
    ...mapState("modCore", [
      "user", "userData"
    ]),
    ...mapState("modTipshiftPointSale", [
      "turnos", "loadingH", "pointSaleIndex", "loadingSave", "historial"
    ]),
  },

  methods: {
    ...mapActions("modRequest", [
      "actGetSettings", "actGetHistorial",
    ]),

    ...mapActions("modTipshiftPointSale", [
      "actGetDatatable", "actSavePdvEscenarios", "actGetIndex"
    ]),

    obtenerDatatableFilter(pagina) {
      this.pagina = pagina;
      this.obtenerDatatable(this.pagina);
    },

    obtenerDatatable(pagina) {
      let data = [];
      data = {
        'page': pagina,
        pro_scene_id: this.escenario,
        point_sale_id: this.bodegaSelected
      };

      this.actGetDatatable(data).then((response) => {
        this.actualizarTabla(response);
      })
        .catch((response) => {
          this.error.flag = true;
          this.error.class = "is-invalid";
          this.error.message = "No se pudo conectar al servicio: error: " + response;
        });
    },

    limpiar() {
      this.escenario = [];
      this.bodegaSelected = null;
      this.pagina = 1;
      this.obtenerDatatable(this.pagina);
    },

    getPdv() {
      // Obtener la cargar de la página
      this.actGetIndex();
      // Obtener el listado de turnos
      this.obtenerDatatable(1);
    },

    verRegistro(row) {
      // ABRIR MODAL
      this.message = '';
      this.escenarioM = row.pro_scene_id;
      this.pdvSelected = row;
      this.bodega_title = row.name;
      this.$bvModal.show('modal-scoped');
    },

    confirmar() {
      if (this.escenarioM) {
        this.modalConfirmar();
      }
    },

    modalConfirmar() {
      alert('asas');
      // Mostrar ventana para confirmar
      this.boxTwo = ''
      this.$bvModal.msgBoxConfirm('¿Estás segura/o de asignarle a la bodega ' + this.pdvSelected.name + ' el escenario ' + this.escenarioM + '?', {
        title: '',
        okVariant: '',
        cancelVariant: 'success',
        okTitle: 'No, seguir editando',
        cancelTitle: 'Si, estoy seguro',
        footerClass: 'p-2',
        hideHeaderClose: false,
        centered: true
      })
        .then(value => {
          // si es false => confirmar cambio 
          if (!value) {
            // Guardar escenario
            let data = {
              pro_scene_id: this.escenarioM,
              id: this.pdvSelected.id
            };
            this.actSavePdvEscenarios(data).then((res) => {
              // mostrar msg
              this.mensaje = res.message;
              this.$bvModal.hide('modal-scoped');
              this.$bvModal.show('modal-msg');
              //this.obtenerDatatable(1);
            })
              .catch((response) => {
                this.error.flag = true;
                this.error.class = "is-invalid";
                this.error.message = "No se pudo conectar al servicio: error: " + response;
              });
          }
        })
        .catch(err => {
          // An error occurred
          console.log(err);
        });
    },

    actualizarTabla(response) {
      this.datatable.rows = response.data.data;
      this.datatable.last_page = response.data.last_page;
      this.datatable.per_page = response.data.per_page;
      this.datatable.total = response.data.total;
    },
    ver_historial() {
      this.$bvModal.show('modal-historial');
      // obtener el historial
      //this.id = localStorage.user.id;
      console.log("este es el Id: ", this.id);

      this.actGetHistorial(this.id).then((res) => {
        console.log(res);
      })
    },
  }
};
</script>

<style lang="scss" scoped>
//@import url('https://fonts.googleapis.com/css2?family=Open+Sans&display=swap');



.page-tips-pint-sale {


  input[type="checkbox"]:checked+label:before {
    content: "\02713" !important ;
    color: #fff;
  }
.filtros-open{

width: 1002px;

}

.filtros {

display: flex;     
height: 216px;
margin-left: 15px;
margin-bottom: 24px;

flex-direction: column;

/* content/00 */

background: #FFFFFF;
/* Bottom */

box-shadow: 0px 3px 4px rgba(0, 0, 0, 0.14);
border-radius: 12px;
}
.rightImg1{
  position: absolute;
  right: 0;
  top: -12px;
  border-radius: 16px;
  height: 216px;
}
  .linea{
    padding: 15px 5px;
    margin-top: 10px;
    border-top: 1px solid #CFD8DC;
    -o-border-image: linear-gradient(to right, rgba(66, 87, 119, 0) 5%, #CFD8DC 5%, #CFD8DC 95%, rgba(66, 87, 119, 0) 95%);
    border-image: linear-gradient(to right, rgba(66, 87, 119, 0) 5%, #CFD8DC 5%, #CFD8DC 95%, rgba(66, 87, 119, 0) 95%);
    border-image-slice: 1;
}

  .table tbody tr td {
    font-size: 14px;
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

        .button3 {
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
    //color: #979494;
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

  .collapsed>.when-opened,
  :not(.collapsed)>.when-closed {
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
    top: 100%;
    float: right;
  }

  .mycheck {
    width: 1.3em;
    height: 1.3em;

    border-radius: 30%;
    vertical-align: middle;
    border: 1px solid #ddd;
    -webkit-appearance: none;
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

  input:checked+.slider {
    background-color: #779B49;
  }

  input:focus+.slider {
    box-shadow: 0 0 1px #779B49;
  }

  input:checked+.slider:before {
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


  @-webkit-keyframes spin {
    0% {
      -webkit-transform: rotate(0deg);
    }

    100% {
      -webkit-transform: rotate(360deg);
    }
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }

    100% {
      transform: rotate(360deg);
    }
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
    from {
      bottom: -100px;
      opacity: 0
    }

    to {
      bottom: 0px;
      opacity: 1
    }
  }

  @keyframes animatebottom {
    from {
      bottom: -100px;
      opacity: 0
    }

    to {
      bottom: 0;
      opacity: 1
    }
  }

  #myDiv {
    display: none;
    text-align: center;
  }

  .nav-item {
    text-decoration-color: #1c6776 !important;
    border-left-color: #1c6776 !important;
    border-left-width: thick !important;
    background-color: rgba(0, 0, 0, 0.03) !important;
  }

  .card-header{
    background-color: none !important;
  }
  .card{
    background-color: none !important;
    border-color: none !important;
    border:0px !important;
  }


  .cont-search {
    label {
      font-size: 11px;
      color: #454545;
    }

    .cont-input {
      background: #1c3a4e;
      border-radius: 4px;
      padding: 1px;
      width: fit-content;
      float: left;

      .input-text {
        padding: 8px;
        min-width: 160px;
        border-radius: 4px;
        font-style: italic;
        font-weight: 300;
        font-size: 12px;
        color: #bbbbbb;
        border: 0 none;

        &:focus {
          outline: none;
        }
      }

      button {
        background: transparent;
        border: 0 none;
        color: #ffffff;
      }

      @media (min-width: 768px) {
        float: right;
      }
    }
  }

  a:hover,
  a:focus,
  a:active {
    text-decoration: none;
    color: inherit;
  }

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

  .div1 {
    border: 0px solid black;
    margin-top: 0px;
    margin-bottom: 0px;
    margin-right: 40px;
    margin-left: 40px;
  }

  .tabla1 {
    border-radius: 5px;
    border: 3px solid #E9ECEE;
    border-color: #E9ECEE;
    background: #E9ECEE;
    -moz-border-radius: 6px;
    border-collapse: separate;
    border-spacing: 0px;
    padding-left: 5%;
    align-self: left;
  }

  .td1 {
    color: #1C3A4E;
    font-family: "Open Sans";
    font-weight: bold;
    font-size: 16px;
    line-height: 19px;
    padding-left: 0%;
    padding-right: 3%;
    text-align: left;
  }

  .td2 {
    background: #E9ECEE;
    color: #1C3A4E;
    font-family: "Open Sans";
    font-weight: normal;
    font-style: normal;
    font-size: 13px;
    line-height: 14px;
    text-align: left;
    padding-left: 4%;
    padding-right: 4%;
  }

  .td3 {
    background: #ffffff;
    color: #1C3A4E;
    font-family: "Open Sans";
    font-weight: normal;
    font-style: normal;
    font-size: 13px;
    line-height: 40px;
    //width: 50px;
    text-align: left;
    padding-left: 4%;
    padding-right: 4%;
  }

  .td4 {
    background: #1C3A4E;
    color: #ffffff;
    font-family: "Open Sans";
    //font-weight: bold;
    font-size: 12px;
    line-height: 25px;
    padding-left: 1%;
    padding-right: 1%;
    width: 100px;
    text-align: left;
  }

  .p2 {
    font-family: "Open Sans";
    font-style: normal;
    //font-weight: 600;
    font-size: 14px;
    line-height: 15px;
    //color: #454545;
    text-align: left !important;

  }

  .collapsed>.when-opened,
  :not(.collapsed)>.when-closed {
    display: none;
  }

  .centerImg1 {
    width: 16px;
    height: 16px;
    top: 100%;
    float: right;
  }

  .leftImg1 {
    width: 16px;
    height: 16px;
    vertical-align: middle;
  }

  /* Center the loader */
  #loader {
    position: absolute;
    left: 50%;
    top: 50%;
    z-index: 1;
    width: 150px;
    height: 150px;
    margin: 85px 0 0 -75px;
    border: 16px solid #f3f3f3;
    border-radius: 50%;
    border-top: 16px solid #3498db;
    width: 120px;
    height: 120px;
    -webkit-animation: spin 2s linear infinite;
    animation: spin 2s linear infinite;
  }

  @-webkit-keyframes spin {
    0% {
      -webkit-transform: rotate(0deg);
    }

    100% {
      -webkit-transform: rotate(360deg);
    }
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }

    100% {
      transform: rotate(360deg);
    }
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
    from {
      bottom: -100px;
      opacity: 0
    }

    to {
      bottom: 0px;
      opacity: 1
    }
  }

  @keyframes animatebottom {
    from {
      bottom: -100px;
      opacity: 0
    }

    to {
      bottom: 0;
      opacity: 1
    }
  }

  #myDiv {
    display: none;
    text-align: center;
  }

  .mycheck {
    vertical-align: middle;
    position: relative;
    bottom: 1px;
  }

  @media only screen and (max-width: 600px) {
    .td2 {
      width: 33%;
    }
  }

  .tab-filtros {
    /* Neutral / Gray blue light */
    background: #F5F5F5;
    /* Neutral / Gray 3 */
    border: 1px solid #DDDDDD;
    box-sizing: border-box;
    /* up leve */
    box-shadow: 0px 8px 8px rgba(110, 116, 134, 0.16);
    border-radius: 8px;
  }

  table {
    //border-collapse: collapse;
    border-radius: 8px !important;
  }

  thead>tr {
    flex-direction: column;
    align-items: flex-start;
    padding: 0px;
    /* Alert / Info Bg */
    background: #EEF2FA;
    flex: none;
    order: 0;
    align-self: stretch;
    flex-grow: 0;
    margin: 0px 0px;

    /* Body Tablas - Párrafo mediano */
    font-family: Open Sans;
    font-style: normal;
    font-weight: normal;
    font-size: 14px;
    line-height: 19px;
    /* Neutral / Black */
    color: #000000;
  }

  tbody>tr {
    /* Body Tablas - Párrafo mediano */
    font-family: Open Sans;
    font-style: normal;
    font-weight: normal;
    font-size: 14px;
    line-height: 19px;
    /* Neutral / Gray 1 */
    color: #454545;
  }

  table>input {
    border: 1px solid #AAAAAA;
    box-sizing: border-box;
    border-radius: 2px;
    background: #269887;
  }

  .titulo-pagina {
    /* Subtítulos */
    font-family: Poppins;
    font-style: normal;
    font-weight: 500;
    font-size: 20px;
    line-height: 30px;
    /* identical to box height */
    /* Primary / 1 */
    color: #1C3A4E;
  }
}

/* Center the loader */
.loader {
  position: relative;
  z-index: 1072;
  left: 50%;
  top: 50%;
  z-index: 1;

  margin: -75px 0 0 -75px;
  border: 16px solid #f3f3f3;
  border-radius: 50%;
  border-top: 16px solid #3498db;
  width: 120px;
  height: 120px;
  -webkit-animation: spin 2s linear infinite;
  animation: spin 2s linear infinite;
}

.content-loader {
  position: fixed;
  width: 100%;
  height: 100%;
  z-index: 1071;
  background-color: #fff;
  opacity: 0.9;
}

.text-ver-historial {
  /* Body Semibold */
  font-family: Open Sans;
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 19px;
  /* Primary / 3 */
  color: #269887;
}

.text-ver-historial:hover {
  /* Body Semibold */
  font-family: Open Sans;
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 19px;
  /* Primary / 3 */
  color: #269887;
}
</style>
<style>
  .custom-control-label {
      margin-left: 50px !important;
}
.custom-control-input + label {
  position: initial  ;
}

#checkboxM-1:checked ~ .custom-control-label::before {
		content: "\02713" !important ; 
   
		}
#checkboxM-2:checked ~ .custom-control-label::before {
		content: "\02713" !important ;
  
		}
#checkboxM-3:checked ~ .custom-control-label::before {
		content: "\02713" !important ; 

		}

</style>