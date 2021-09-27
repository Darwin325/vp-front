<template>
  <div id="page-tips-shift" class="d-flex">
    <MainBarMenuV2 />
    <div class="layout-content container-fluid">
      <HeadingUser />
      <div class="page-tips-shift py-3">
        <div class="content-loader" v-if="getLoading">
          <div id="loader"></div>
        </div>
        <div class="container">
          <p class="mb-4 ml-4" v-if="id==null">
            <span class="titulo-pagina">
              <h1>Carga de archivo siesa</h1>
              Carga y consulta diariamente tus archivos de propinas SIESA 
            </span>
          </p>
          <div class="row">
            <div class="col-md-6">
              <div class="card card-panel text-center col-12 mb-4">
                  <h1 style="font-size:100px; color:#0C9E42"><span class="icon icon-checkmark"></span></h1>
                  <p>
                    ¡Genial! has cargado exitosamente el archivo del día <b>16 de septiembre de 2021</b>. Ahora puedes consultar los reportes de los Puntos de Venta que tienes asignados.
                  </p>
              </div>
              <div class="alert alert-danger alert-panel mt-4">
                <p class="text-alert-danger"><span class="icon icon-warning text-warning"></span> ¡Recuerda!, todavía tienes archivos pendientes por cargar. Verifica en el listado de <b>Reportes por día del mes de septiembre.</b></p>
              </div>
            </div>

            <div class="col-md-6">
              <div class="card">
                <div class="card-header">
                  <b>Reportes por día del mes de diciembre</b>
                </div>
                <div class="card-body pl-4">
                  <div class="row mt-3">
                    <div class="col-12 mb-4">
                      <b-form-datepicker locale="es" v-model="fechaIni" size="lg" class="mb-2" :max="fechaFin"></b-form-datepicker>
                    </div>

                    <div class="col-md-6 mt-4">
                      <b>SIESA 15 de diciembre de 2021</b><br>
                      <div class="alert alert-success alert-cargado">
                        <span class="icon icon-checkmark text-success mr-1"></span> Cargado
                      </div>
                    </div>
                    <div class="col-md-6 text-right pt-4">
                      <b-button pill class="text-center mt-2" size="lg" variant="success">
                        Ver archivo <span class="icon icon-eye"></span>
                      </b-button>
                    </div>

                    <div class="col-md-6 mt-4">
                      <b>SIESA 14 de diciembre de 2021</b><br>
                      <div class="alert alert-danger alert-atraso">
                        <span class="icon icon-circle-clock text-danger mr-1"></span> 2 días de atraso
                      </div>
                    </div>
                    <div class="col-md-6 text-right pt-4">
                      <b-button pill class="text-center mt-2" size="lg" variant="success">
                        Cargar archivo <span class="icon-upload"></span>
                      </b-button>
                    </div>


                  </div>
                </div>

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
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import SelectRow from "@/components/datatables/SelectRow.vue";
import SelectAll from "@/components/datatables/SelectAll.vue";
import EditField from "@/components/datatables/EditField.vue";
import EditFieldDelete from "@/components/datatables/EditFieldDelete.vue";
//import moment from 'moment';

import { mapActions, mapState, mapGetters } from "vuex";
import serverConfig from "./../../services/config";

export default {
  name: "TipsfileUpload",
  components: {
    MainBarMenuV2,
    HeadingUser
  },
  data() {
    return {
      fechaIni:'',
      fechaFin:'',
      id: (this.$route.params.id == undefined)? null : this.$route.params.id,
      fecha: (this.$route.params.fecha == undefined)? null : this.$route.params.fecha,
      // Autocomplete novedades
      buscarNovedad: '',
      colaboradorSeleccionado: null,
      novedadColaboradores: [],
      timestamp: this.$moment().format("LL"),

      validated:false,
      bodegaSelected: null,
      keyAlert : false,
      nombreBodega: '',

      // Mensajes alert
      msgAlertColaborador : '',

      // Modal
      modal_title: '¡Tu reporte se ha realizado exitosamente!',
      modal_msg: 'No olvides que tu reporte de novedad depende de la confirmación de tu jefé de Zona',
      modal_class: 'icon icon-success text-success',

      // response guardado
      response: [],
      checkedNovedad: false,
      descripcion: '',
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
      dayBusiness: true,
      selected: false,
      // Datatable  reporte de turnos
      datatableDP: {
        total: 18,
        filter: "",
        perPage: 9,
        last_page: 2,
        page: 1,
        columns: [
          { 
            label: '', 
            align: "left", 
            headerClass: "text-left", 
            sortable: false,
            component: SelectRow, 
            headerComponent: SelectAll 
          },
          {
            label: "Nombres y apellidos",
            field: "nombre",
            align: "left",
            headerClass: "text-left",
          },
          {
            label: "Cargo",
            field: "cargo",
            align: "left",
            headerClass: "text-left",
          },
          {
            label: "Propina",
            field: "cargo",
            align: "left",
            headerClass: "text-left",
            representedAs: function (){
              return ' $ '  + (Math.floor( 1 + Math.random() * 10) * 100000);
            }
          },
          {
            label: "Puntaje",
            field: "cargo",
            align: "left",
            headerClass: "text-left",
            representedAs: function (){
              return Math.floor( 1 + Math.random() * 2) * 1.25;
            }
          }
        ],
        rows: [],      
      },

      // Datatable novedades
      datatableNovedad: {
        total: 18,
        filter: "",
        perPage: 9,
        last_page: 2,
        page: 1,
        columns: [
          {
            label: "Nombres y apellidos",
            field: "name",
            align: "right",
            component: EditFieldDelete, 
            headerClass: "text-right",
          },
          {
            label: "Cédula",
            field: "cc",
            align: "right",
            headerClass: "text-right",
          },
          {
            label: "Cargo",
            field: "position.name",
            align: "left",
            component: EditField, 
            headerClass: "text-left",
          },
          {
            label: "Punto de venta",
            field: "site.name",
            align: "left",
            headerClass: "text-left",
          },
          {
            label: "Propina",
            field: "site.name",
            align: "left",
            headerClass: "text-left",
            representedAs: function (){
              return ' $ '  + (Math.floor( 1 + Math.random() * 10) * 100000);
            }
          }
        ],
        rows: [],      
      },

      selected_rows: [],  
    };
  },
  
  watch: {

    // Obtener cambios en el buscador
    buscarNovedad: function(newVal) {
      // Buscar autocomplete
      newVal = newVal.trim();
      if(newVal.length > 0){
        this.actGetNovedades(newVal).then(() =>{

        })
        .catch((response) => {
          this.error.flag = true;
          this.error.class = "is-invalid";
          this.error.message = "No se pudo seleccionar todos los registros: "+response;
        });
      }
    },

    colaboradorSeleccionado:function(a){
      // validar que no este repetido
      let nombre = a.name, 
      cargo = (a.position == null)? '':a.position.name;

      nombre = nombre.toString();
      cargo = cargo.toString();

      nombre = nombre.toLowerCase();
      cargo = cargo.toLowerCase();

      nombre = nombre.charAt(0).toUpperCase() + nombre.slice(1)
      cargo = cargo.charAt(0).toUpperCase() + cargo.slice(1)

      a.name = nombre;
      a.position == null ? {id:"",name:""} : a.position.name = cargo;
      if(this.novedades.length == 0){
        this.novedades.push(a);
      }else{
        let encontrado = null;
        encontrado = this.novedades.find(row => row.id === a.id);
        if(encontrado == null){
            this.actPushTableNovedades(a);
        }
      }
      
    },
  },
  beforeMount(){
    /*if(this.user.core_role_id == 16){
      this.actLoadBodegas();
    }else{
      this.obtenerData();
      
    }*/
  },
  beforeDestroy (){
    this.actSetNullNovedades();
    this.actSetTableNovedades([]);
    this.actSetTipshift([]);
    this.actSetNovedades([]);
  },
  computed: {    
    ...mapState("modCore", ["user", "userData"]),
    ...mapState("modTipshiftReport", 
      [
        "tipshift",
        "tipshiftCopia",
        "selectAll", 
        "buscadorNovedad",
        "novedades",
        "novedadesCopia",
        "listAutocompleteNovedad",
        "algunSeleccionado",
        "loading",
        "filterTipshift",
        "bodegas",
        "puntoVenta",
        //"bodegaSelected"
      ]
    ),
    ...mapGetters('modTipshiftReport',[
      "getAllSelected", "getAll", "getAllNovedades", "filteredTipshift", "getLoading"
    ]),

    /*...mapMutations("modTipshiftReport",[
      'setLoading'
    ]),*/

    searchTips: {
        get(){
          return this.filterTipshift.query;
        },
        set(val){
          this.actSetFilterTipshift(val);
        }
    }

  }, 

  mounted() {
    this.$root.$on('bv::modal::hidden', (bvEvent) => {
      if(bvEvent){
          if(bvEvent.componentId=='modal-scoped'){
            if(this.id == null){
              if(this.response.status == 'success'){
                this.$router.push({ path:'/tipsreporthistory/'+this.response.cierre.id+'/'+this.response.cierre.date})
              }
            }else{
                this.$router.push({ path:'/tipsreporthistory'})
            }
          }
      }
    })
  },

  filters: {
    capitalize: function (value) {
      if (!value) return ''
      value = value.toString();
      value = value.toLowerCase();
      return value.charAt(0).toUpperCase() + value.slice(1)
    }
  }, 
  
  methods:{
    ...mapActions("modTipshiftReport", [
      "actSaveTipshift",
      "actGetTipshift",
      "actGetSelectAll",
      "actSelectRow",
      "actCheckedNovedad",
      'actSetBuscardorNovedad',
      "actGetNovedades",
      "actSetNullNovedades",
      "actPushTableNovedades",
      "actSetTableNovedades",
      "actSaveTurnosNovedades",
      "actUpdateTurnosNovedades",
      "actSetFilterTipshift",
      "actSetTipshift",
      "actSetNovedades",
      "actLoadBodegas"
    ]),

    cargarBodega(e){
      let bodega = null;
      bodega = this.bodegas.find(bodega => bodega.id == e);
      this.nombreBodega = bodega != null ? bodega.name : '';
      if(this.bodegaSelected != null){
        this.obtenerData();
      }
    },

    obtenerData(){
      let datos, id, editar, fecha, id_user;
      id = (this.id == null)?this.user.id: this.id;
      id_user = this.user.id
      editar = (this.id == null)?false: true;
      fecha = (this.fecha == null)?null: this.fecha;
      datos = {
          id:id,
          id_user: id_user,
          fecha: fecha,
          editar:editar,
          rol:this.user.core_role_id,
          point_sale_id: this.bodegaSelected,
          date: fecha,
          
      }
      this.actGetTipshift(datos).then(() =>{
        // calcular cantidad de novedades
        this.checkedNovedad = (this.novedades.length > 0)? true: false;
        this.descripcion = (this.novedades.length > 0)? this.novedades[0].description: "";
      })
      .catch((response) => {
        this.error.flag = true;
        this.error.class = "is-invalid";
        this.error.message = "No se pudo conectar al servicio: error: "+response;
      });

    },

    seleccionarRow(row, selected){
      row.selected = selected;
      this.actSelectRow(row).then(() =>{

      })
      .catch((response) => {
        this.error.flag = true;
        this.error.class = "is-invalid";
        this.error.message = "No se pudo seleccionar todos los registros: "+response;
      });
    },

    descartar_reporte(){
      this.$router.push('/tipsreporthistory');
    },

    // update cambios reporte
    update_reporte(){
      this.keyAlert = false;
      let data = {};
      let configData = {
        type: 1,
        description:this.descripcion,
      };
      let turnos_seleccionado = this.getAllSelected(true,true,this.$moment().format("YYYY-MM-DD"));
      let novedades = this.getAllNovedades(configData, this.$moment().format("YYYY-MM-DD"));
      if(turnos_seleccionado.length == 0){
        this.modal_title = "¡Selecciona un turno!"
        this.modal_msg = ""
        this.modal_class = "icon icon-deny text-danger"
      }

      data = {
          punto_venta_id: this.tipshift[0].pro_point_sale_id,
          pro_close_point_sale_id: parseInt(this.id),
          colaboradores: turnos_seleccionado,
          novedadesNomina: novedades
      };

      this.actUpdateTurnosNovedades(data).then((response) =>{
        this.response = response;
        if(response.status == 'success'){
          this.modal_title = '¡Tu reporte se ha realizado exitosamente!';
          this.modal_msg =  'No olvides que tu reporte de novedad depende de la confirmación de tu jefé de Zona';
          this.modal_class= 'icon icon-success text-success';
          this.$bvModal.show('modal-scoped');
        }else if(response.status == 'error'){
          if(response.key == 0){
            this.modal_title = response.message;
            this.modal_msg = ""
            this.modal_class = "icon icon-deny text-danger"
          }else if(response.key == 1){
            this.keyAlert = true;
            this.msgAlertColaborador = response.collaborator.name
          }
        }
      })
      .catch((response) => {
        this.error.flag = true;
        this.error.class = "is-invalid";
        this.error.message = "No se pudo conectar al servicio: error: "+response;

        this.modal_title = "¡Error guardando los turnos!"
        this.modal_msg = ""
        this.modal_class = "icon icon-deny text-danger"
        this.$bvModal.show('modal-scoped');
      });
    },

    // Confirmar y guardar reporte
    confirmar_reporte(){
      let data = {};
      let configData = {
        type: 1,
        description:this.descripcion,
      };
      let turnos_seleccionado = this.getAllSelected(true, false, null);
      let novedades = this.getAllNovedades(configData, null);
      if(turnos_seleccionado.length == 0){
        this.modal_title = "¡Selecciona un turno!"
        this.modal_msg = ""
        this.modal_class = "icon icon-deny text-danger"
      }

      data = {
          punto_venta_id: (this.tipshift[0].pro_point_sale_id != undefined)? this.tipshift[0].pro_point_sale_id: this.bodegaSelected,
          colaboradores: turnos_seleccionado,
          novedadesNomina: novedades
      };

      this.actSaveTurnosNovedades(data).then((response) =>{
        this.response = response;
        if(response.status == 'success'){
          this.modal_title = '¡Tu reporte se ha realizado exitosamente!';
          this.modal_msg =  'No olvides que tu reporte de novedad depende de la confirmación de tu jefé de Zona';
          this.modal_class= 'icon icon-success text-success';
          this.$bvModal.show('modal-scoped');
        }else if(response.status == 'error'){
          if(response.key == 0){
            this.modal_title = response.message;
            this.modal_msg = ""
            this.modal_class = "icon icon-deny text-danger"
          }else if(response.key == 1){
            this.keyAlert = true;
          }
        }

      })
      .catch((response) => {
        this.error.flag = true;
        this.error.class = "is-invalid";
        this.error.message = "No se pudo conectar al servicio: error: "+response;

        this.modal_title = "¡Error guardando los turnos!"
        this.modal_msg = ""
        this.modal_class = "icon icon-deny text-danger"
        this.$bvModal.show('modal-scoped');
      });      
    },

    showModal(msj,flag) {
        this.msjModal = msj;
        this.flagPath = flag;
        this.$refs['my-modal'].show()
      },

    hideModal() {
        this.$refs['my-modal'].hide()
        if(this.flagPath == 1){
          this.$router.push({ path: '/solicitudes' });
        }
     },

     hideModalAvailability(){
       this.$router.push({ path: '/solicitudes' });
     },

     hideModalSociety(){
       this.society = [];
       this.$refs['my-modal-society'].hide();
     },

  }, 

};
</script>

<style lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Open+Sans&display=swap');
.page-tips-shift {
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
    top: 100%; 
    float: right;
  }
  .mycheck 
  { 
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

  .content-loader{
    position: fixed;
    width: 100%;
    height: 100%;
    z-index: 1071;
    background-color: #fff;
    opacity: 0.9;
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

  .card-header{
    background-color: none !important;
  }

  .chips{
    /* Auto Layout */
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: 4px;
    position: static;
    width: 61px;
    left: calc(50% - 61px/2 - 127.5px);
    top: 0%;
    bottom: 0%;
    /* Alert / Error Bg */
    background: #FEEFEF;
    border-radius: 4px;
    /* Inside Auto Layout */
    flex: none;
    order: 0;
    flex-grow: 0;
    margin: 0px 16px;
  }

  .iconClose{
    /* Alert/Error */
    color: #DA1414;
  }

  .iconPendiente{
    /* Alert/Error */
    color: #E06100;
  }

  .iconProceso{
    /* Alert/Error */
    color: #2E5AAC;
    -webkit-animation: spin 2s linear infinite;
    animation: spin 2s linear infinite;
  }

  .textClose{
    position: static;
    height: 16px;
    left: 22px;
    right: 4px;
    top: calc(50% - 16px/2);
    /* Placeholder */
    font-family: Open Sans;
    font-style: italic;
    font-weight: normal;
    font-size: 12px;
    line-height: 16px;
    display: flex;
    align-items: center;
    /* Alert/Error */
    color: #DA1414;
  }

  .card-header{
    background: #EDF9F0;
    border-bottom: none;
  }

  .card-header-left{
    /* Neutral / Gray blue light */
    background: #F5F5F5;
    /* Inside Auto Layout */
    flex: none;
    order: 0;
    align-self: stretch;
    flex-grow: 0;
    border-bottom: none;
  }

  .card-header-text{
    /* Header Tablas */
    font-family: Open Sans;
    font-style: normal;

    font-size: 16px;
    /* identical to box height */
    /* Alert/Succes */
    color: #0C9E42;
  }

  .card-personalizada{
    flex-direction: column;
    background: #FFFFFF;
    /* Neutral / Gray 3 */

    border: 1px solid #DDDDDD;
    box-sizing: border-box;
    /* leve */
    box-shadow: 0px 6px 24px rgb(110 116 134 / 12%);
    border-radius: 8px;

  }
  .card-left{
    /* Auto Layout */
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 0px 0px 16px;
    /* Neutral / White */
    background: #FFFFFF;
    /* Neutral / Gray 3 */
    border: 1px solid #DDDDDD;
    box-sizing: border-box;
    /* up extra */
    box-shadow: 0px 6px 24px rgba(110, 116, 134, 0.2);
    border-radius: 8px;
  }

  .card-text-name{
    /* Body Tablas - Párrafo mediano */
    font-family: Open Sans;
    font-style: normal;
    font-weight: normal;
    font-size: 14px;
    line-height: 19px;
    display: flex;
    align-items: center;
    /* Neutral / Gray 1 */
    color: #454545;
    /* Inside Auto Layout */
    flex: none;
    order: 0;
    flex-grow: 1;
    margin: 0px 4px;

    /* Elipsis nombre */
    width: 120px;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
  }

  .ancho-completo{
    width: 100%
  }

  .card-text-name-bodega{
    /* Body Tablas - Párrafo mediano */
    font-family: Poppins;
    font-style: normal;
    font-weight: normal;
    font-size: 12px;
    line-height: 14px;
    display: flex;
    align-items: center;
    /* Neutral / Gray 1 */
    color: #454545;
    /* Inside Auto Layout */
    flex: none;
    order: 0;
    flex-grow: 1;
    margin: 0px 4px;

    /* Elipsis nombre */
    width: 50%;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    text-align: left;
  }

  .text-proceso{
    font-family: Poppins;
    font-style: normal;
    font-weight: normal;
    font-size: 12px;
    line-height: 14px;
    color: #1C3A4E;
  }

  .text-pendiente{
    font-family: Poppins;
    font-style: normal;
    font-weight: normal;
    font-size: 12px;
    line-height: 14px;
    color: #1C3A4E;
  }

  .chips-bodega-pendiente{
    /* Auto Layout */
    text-align: right;
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: 4px;
    position: static;
    left: calc(50% - 61px/2 - 127.5px);
    top: 0%;
    bottom: 0%;
    width: 100px;
    /* Alert / Error Bg */
    background: #FFF4EC;
    border-radius: 20px;
    /* Inside Auto Layout */
    flex: none;
    order: 0;
    flex-grow: 0;
    margin: 0px 16px;
  }

  .chips-bodega-proceso{
    /* Auto Layout */
    text-align: right;
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: 4px;
    position: static;
    left: calc(50% - 61px/2 - 127.5px);
    top: 0%;
    bottom: 0%;
    width: 100px;
    /* Alert / Error Bg */
    background: #EEF2FA;
    border-radius: 20px;
    /* Inside Auto Layout */
    flex: none;
    order: 0;
    flex-grow: 0;
    margin: 0px 16px;
  }

  .card-body{
    padding-top: 10px;
    padding-left: 0px;
    padding-bottom: 10px;
  }

  .card-text-cargo{
    /* Body Tablas - Párrafo mediano */

    font-family: Open Sans;
    font-style: normal;
    font-weight: normal;
    font-size: 14px;
    line-height: 19px;
    display: flex;
    align-items: center;
    text-align: right;

    /* Neutral / Gray 1 */

    color: #454545;


    /* Inside Auto Layout */

    flex: none;
    order: 2;
    flex-grow: 0;
    margin: 0px 4px;

    // Elipsis cargo
    width: 100px;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
  }

  .titulo-pagina{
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

  .card-left-titulo{
    /* Header Tablas */
    font-family: Open Sans;
    font-style: normal;
    font-weight: 600;
    font-size: 16px;
    line-height: 22px;
    /* Primary / 1 */
    color: #1C3A4E;
  }

  table {
    //border-collapse: collapse;
    border-radius: 8px !important;
  }

  thead > tr{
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

  tbody > tr{
    /* Body Tablas - Párrafo mediano */
    font-family: Open Sans;
    font-style: normal;
    font-weight: normal;
    font-size: 14px;
    line-height: 19px;
    /* Neutral / Gray 1 */
    color: #454545;
  }

  table > input {
    border: 1px solid #AAAAAA;
    box-sizing: border-box;
    border-radius: 2px;
    background: #269887;
  }

  .selection-table{
    /* Neutral / Gray blue light */
    background: #F5F5F5;
    border-radius: 8px;
  }

  .custom-control-input:checked ~ .custom-control-label::before {
      color: #fff;
      border-color: #269887;
      background-color: #269887;
  }

  .checkbox-blue:checked ~ .checkbox-blue::before {
      color: #fff;
      border-color: #269887;
      background-color: #269887;
  }

  .btn{
    background: #269887;
    border: transparent;
  }

  .btn:hover{
    background: #1C6776;
    border: transparent;
  }

  .text-novedad-info{
    /* Body Semibold */
    font-family: Open Sans;
    font-style: normal;
    font-weight: 600;
    font-size: 14px;
    line-height: 19px;
    /* identical to box height */
    display: flex;
    align-items: center;
    text-align: center;
    /* Primary / 3 */
    color: #269887;
  }

  // Tabla de reemplazos, rotativos, editar puntaje
  .tabs-novedades{
    .col-auto{
      background-color: transparent;
    }
    ul {
      background-color: transparent;
    }
    .nav-item{
      background-color: transparent;
      border-bottom: 1px solid #E9ECEE;
      width: 180px;
      a{
        color:black;
      }
    }

    .nav-pills{
      margin-left: 0px;
      padding-left:0px;
      margin-top: 10px;
    }

    .nav-link{
      height: 80px;
      margin-left: 0px;
      padding-left: 0px;
      background-color: transparent;
      /* Botón */
      font-family: Poppins;
      font-style: normal;
      font-weight: 500;
      font-size: 16px;
      line-height: 24px;
      /* identical to box height */
      letter-spacing: 0.02em;
    }

    .nav-pills .nav-link.active, .nav-pills .show > .nav-link {
        color: black;
        background-color: white;
        /* Neutral / Black */
        color: #000000;
    }

    .page-tips-shift .tabs .nav-link {        
      /* Botón */
      font-family: Poppins;
      font-style: normal;
      font-weight: 500;
      font-size: 16px;
      line-height: 24px;
      /* identical to box height */
      letter-spacing: 0.02em;
      /* Neutral / Black */
      color: #000000;
      background-color: white;
    }

    .tab-title-content{
      height: 60px;
      padding-left: 5px;
      //border-left: 4px solid transparent;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
    }

    .nav-link.active > .tab-title-content{
      border-left: 4px solid #269887;
    }

    .tab-title-muted-ul{
      margin: 0px;
      padding: 0px;
    }

    .tab-title-muted{
      /* Body Semibold */
      font-family: Open Sans;
      font-style: normal;
      font-weight: 600;
      font-size: 14px;
      line-height: 19px;
      /* Primary / 3 */
      color: #269887;
    }

    .tab-title-r{
      color: #269887;
      //margin-top: 15px;
      vertical-align: middle;
    }

    .tab-title-r-10{
      color: #269887;
      margin-top: 3px;
      
    }

    .card-header-novedad{
      /* Header Tablas */
      font-family: Open Sans;
      font-style: normal;
      font-weight: 600;
      font-size: 16px;
      line-height: 22px;
      /* identical to box height */
      color: #2f3d46;
      background: #F5F5F5;
    }

    .text-novedad-descripcion{
      /* Header Tablas */
      font-family: Open Sans;
      font-style: normal;
      font-weight: 600;
      font-size: 16px;
      line-height: 22px;
      /* Neutral / Gray 1 */
      color: #454545;
    }

    .text-novedad-buscar{
      /* Body Tablas - Párrafo mediano */
      font-family: Open Sans;
      font-style: normal;
      font-weight: normal;
      /* identical to box height */
      display: flex;
      align-items: center;
      justify-content: center;
      /* Neutral / Gray 1 */
      color: #454545;
    }
}

.text-buscar{
  background: #FFFFFF;
  /* Neutral / Gray 3 */
  border: 1px solid #DDDDDD;
  box-sizing: border-box;
  border-radius: 8px;

  .input-group-prepend{
    width: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .icon-search1{
    color: #DADADA;        
  }

  .icon-search1::before{
    display: flex;
    align-items: center;
    justify-content: center;
    vertical-align: center;
  }
  input{
    height: 40px;
    border:0px;
    margin-left: -10px;
  }

  ::placeholder{
    font-family: Open Sans;
    font-style: normal;
    font-weight: normal;
    font-size: 14px;
    color: #AAAAAA;
  }
}

.label-textarea{
  margin-top:0px;
}

.label-textarea label{
  width: 150px;
  position: relative;
  top: 20px; left: 30px;
  margin-top: 0px;
  border-radius: 1px;
  background: white;
  font-family: Open Sans;
  font-style: normal;
  font-weight: normal;
  font-size: 12px;
  line-height: 20px;
  display: flex;
  align-items: center;
  /* Neutral / Gray 2 */
  color: #AAAAAA;
  text-align: left;
}

.textarea-novedad{
  font-family: Open Sans;
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 19px;
  color: #454545;

  background: #FFFFFF;
  border: 1px solid #AAAAAA;
  box-sizing: border-box;
  border-radius: 8px;
  width:98%;
  height: 92px;
  margin-top: 10px;
  padding-top: 10px;
  scroll-behavior: auto;

  ::placeholder{
    margin-top: 100px;
  }
}

.reloj-letras{
  position: absolute;
  top: 31%;
  left: 20%;

  /* Subtítulos */
  font-family: Poppins;
  font-style: normal;
  font-weight: 500;
  font-size: 20px;
  line-height: 30px;
  /* Neutral / White */
  color: #FFFFFF;
}

.contenedor-quitar{
  width: 100%;
}

.ver-historial{
  /* Body Semibold */
  font-family: Open Sans;
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 19px;
  /* Primary / 3 */
  color: #269887;
}

.btn-descartar{
  /* Primary / 3 */
  background: white;
  border-radius: 100px;
  /* Body Semibold */
  font-family: Open Sans;
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 19px;
  color: #DA1414;
}

.btn-descartar:hover{
  /* Primary / 3 */
  background: white;
  border-radius: 100px;
  /* Body Semibold */
  font-family: Open Sans;
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 19px;
  color: #DA1414;
}

.alert-custom-danger{
/* Alert / Warning Bg */
  background: #FFF4EC;
  border-radius: 8px;
  /* Body Tablas - Párrafo mediano */
  font-family: Open Sans;
  font-style: normal;
  font-weight: normal;
  font-size: 14px;
  line-height: 19px;
  /* Neutral / Black */
  color: #000000;
  border:0px;
}

.card-panel{
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 12px;

}

.alert-panel{
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  padding: 8px;

  position: static;

  /* Alert / Warning Bg */

  background: #FFF4EC;
  border-radius: 8px;

  /* Inside Auto Layout */

  flex: none;
  order: 0;
  flex-grow: 1;
  margin: 0px 0px;
}

.text-alert-danger{
  /* Body Tablas - Párrafo mediano */
  font-family: Open Sans;
  font-style: normal;
  font-weight: normal;

  /* Neutral / Black */
  color: #000000;
}

.alert-cargado{
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 2px 4px;

  position: static;
  height: 30px;
  width: 100px;
  /* Alert / Succes bg */
  background: #EDF9F0;
  border-radius: 20px;
}

.alert-atraso{
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 2px 4px;

  position: static;
  height: 30px;
  width: 180px;
  /* Alert / Succes bg */
  background: #EDF9F0;
  border-radius: 20px;
}
  


  
}
</style>