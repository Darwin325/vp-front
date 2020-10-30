<template>
  <div id="page-alldemands" class="d-flex">
    <MainBarMenu />
    <div class="layout-content container-fluid div1">
      <HeadingUser />
      <div class="row col-12 mt-5 mt-md-5" align="center">        
        <div class="row col-12">
          <b-card-group deck>
          <b-card
            header="Tu perfil"
            header-tag="header"            
            footer-tag="footer"
            title="Verifica que tu información está correcta:">
            <b-card-text>
              <table border="0">                
                <tr>
                  <td align="right"><h2 class="mt-3 mt-md-3 mt-lg-4 mb-3 pr-3">Nombre:</h2></td><td><h3 class="mt-0 mt-md-3 mt-lg-4 pl-3">{{this.user.name}}</h3></td>
                </tr>
                <tr>
                  <td align="right"><h2 class="mt-0 mt-md-3 mt-lg-4 pr-3">Cargo:</h2></td><td><h3 class="mt-0 mt-md-3 mt-lg-4 pl-3">{{this.user.position}}</h3></td>
                </tr>
                <tr>
                  <td align="right"><h2 class="mt-0 mt-md-3 mt-lg-4 pr-3">Rol en Virtual Partner:</h2></td><td><h3 class="mt-0 mt-md-3 mt-lg-4 pl-3">{{this.user.position}}</h3></td>
                </tr>
                <tr>
                  <td align="right"><h2 class="mt-0 mt-md-3 mt-lg-4 pr-3">Vinculado desde:</h2></td><td><h3 class="mt-0 mt-md-3 mt-lg-4 pl-3">{{this.user.sharp_id}}</h3></td>
                </tr>
                <tr>
                  <td align="right">
                    <h2 class="mt-0 mt-md-3 mt-lg-4 pr-3">Firma:</h2>
                  </td>
                  <td>                      
                    <label class="custom-file-upload">
                        <input type="file" id="signature2" name="signature2" @change="signature2Selected"/>                          
                        Cargar firma
                    </label>                    
                  </td>
                </tr>
                <tr>
                  <td colspan="2" align="center">
                    <b-button v-b-modal.modal-1>Reportar inconsistencia de datos</b-button>
                  </td>
                </tr>
              </table>
            </b-card-text>
          </b-card>
          </b-card-group>
          <b-modal id="modal-1" title="Enviar mensaje">
            <p class="my-4">Formulario para solicitar cambios</p>
          </b-modal>
        </div>
        <!-- .col -->
        <!-- .col -->
      </div>
      <!-- .row -->
      <!-- .row -->
      <div class="mb-menu"></div>
    </div>
    <!-- .layout-content -->
  </div>
  <!-- #page-alldemands -->
</template>

<script>
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";
import { mapActions, mapState } from "vuex";
import serverConfig from "./../../services/config";

export default {
  name: "AllDemands",
  components: {
    MainBarMenu,
    HeadingUser,
  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
      error: {
        flag: false,
        class: "", //is-invalid
        message: "",
      },
      oneDay: '',
      fechaIni: '',
      fechaFin: '',
      estado: [],
      datatable: {
        filter: "",
        perPage: 9,
        page: 1,
        columns: [
          {
            label: "ID Solicitud",
            field: "id",
            align: "center",
            sortable: true,
            interpolate: true,
            headerClass: "theading",
            /*representedAs: ({ idBase }) =>
              `<a href="/${idBase.link}">${idBase.id}</a>`,
              //`<button onclick="this.funcion">${idBase.id}</button>`,
            interpolate: true,*/
          },
          {
            label: "Fecha",
            field: "dateDemand",
            align: "center",
            headerClass: "theading",
          },
          {
            label: "Sindicato",
            field: "laborunion",
            align: "left",
            headerClass: "theading",
          },
          {
            label: "Solicitante",
            field: "petitioner",
            align: "left",
            headerClass: "theading",
          },

          {
            label: "Tiquetes",
            align: "left",
            headerClass: "theading",
            representedAs: ({ ticketStatus }) =>
              `<span class="icon icon-${ticketStatus.icon}"></span> ${ticketStatus.text}`,
            interpolate: true,
          },
          {
            label: "Fecha de permisos",
            field: "permitDate",
            align: "center",
            headerClass: "theading",
          },
          {
            label: "Estado Solicitud",
            align: "left",
            headerClass: "theading",
            representedAs: ({ status }) =>
              `<span class="icon icon-${status.icon}"></span> ${status.text}`,
            interpolate: true,
          },
        ],
        rows: [],
          /*{
            idBase: {
              id: "PS0001",
              link: "approval",
            },
            id: "PS0001", 
            dateDemand: "25 Sept 2020",
            ticketStatus: {
              icon: "circle-clock",
              text: "Pendiente",
            },
            permitDate: "25 Sept 2020 - 25 Oct 2020",
            status: {
              icon: "eye",
              text: "En revisión",
            },
          },*/        
      },
    };
  },
  beforeMount() {
    
    
  },
  computed: {
    ...mapState("modCore", ["user"]),
    ...mapState("modDemands", ["demands","loading"]),

    countAllDemands() {
      return this.datatable.rows.length;
    },
  },
  methods: {
    ...mapActions("modDemands", [
      //"actGetLicenses",
      "actGetfilterAdv",
    ]),

    getFilterAdv(){      
      let data     = [];
      data = {
              'type': this.oneDay,
              'range_init': this.fechaIni,
              'range_end': this.fechaFin,
              'status': this.estado
              };
      
      //alert(JSON.stringify(data));
      this.actGetfilterAdv(data).then(() =>{
                  this.datatable.rows = [];
                  this.loadRows();                   
                })
                .catch((response) => {
                  this.error.flag = true;
                  this.error.class = "is-invalid";
                  this.error.message = "No se pudo conectar al servicio: error: "+response;
                });
    },

    loadRows(){
      let statusTikets = [];
      let statusRequest = [];

      for(let i=0; i<this.demands.data.length; i++){
        let cont = 0;
        
        for(let j=0; j<this.demands.data[i].license_employees.length; j++){          
          if(this.demands.data[i].license_employees[j].ticket.status == "pending"){
            statusTikets[i] = {
              icon: "circle-clock",
              text: "Pendiente",
            }
            cont = 1;
          }
        }
        if(cont == 0){        
          statusTikets[i] = {
            icon: "circle-check",
            text: "Gestionado",
          }
        }
        if(this.demands.data[i].status == "closed"){
          statusRequest[i] = {
            icon: "circle-check",
            text: "Cerrado",
          }
        }
        if(this.demands.data[i].status == "pending"){
          statusRequest[i] = {
            icon: "circle-clock",
            text: "Pendiente",
          }
        }
      }
      
      //Orden Descendente
      for(let i=this.demands.data.length-1; i>=0; i--){
        this.datatable.rows.push({
          "id": this.demands.data[i].id, 
          "dateDemand": this.demands.data[i].created_at.substring(0, 10),
          "laborunion": this.demands.data[i].labor_union.name,
          "petitioner": this.demands.data[i].petitioner.name,
          "ticketStatus": statusTikets[i],
          "permitDate": this.demands.data[i].startDate+" - "+this.demands.data[i].endDate,
          "status": statusRequest[i]
        });
      }

      //Orden Ascendente
      /*for(let i=0; i<this.demands.data.length; i++){
        this.datatable.rows.push({
          "id": this.demands.data[i].id, 
          "dateDemand": this.demands.data[i].created_at.substring(0, 10),
          "ticketStatus": statusTikets[i],
          "permitDate": this.demands.data[i].startDate+" - "+this.demands.data[i].endDate,
          "status": statusRequest[i]
        });
      }*/
    },

    funcion(row) {
      // 'record' will be the row data from items
      // `index` will be the visible row number (available in the v-model 'shownItems')      
      if(this.user.core_role_id == '1'){ // Rol Solicitante
        this.$router.push({ path: '/consulrequest/'+row.id })
      }
      if(this.user.core_role_id == '2'){ // Rol aprobador Tiquetes
        this.$router.push({ path: '/approverTks/'+row.id })
      }
      if(this.user.core_role_id == '3'){ // Rol aprobador solicitud
        this.$router.push({ path: '/approverSol/'+row.id })
      }
    }
  },
};
</script>

<style lang="scss">
#page-alldemands {
  .data-table {
    tr {
      th {
        &:nth-child(1) {
          min-width: 120px;
        }
        &:nth-child(2) {
          min-width: 170px;
        }
        &:nth-child(3) {
          min-width: 110px;
        }
        &:nth-child(4) {
          min-width: 210px;
        }
        &:nth-child(5) {
          min-width: 110px;
        }
      }
    }
  }
}
</style>

<style lang="scss" scoped>
#page-alldemands {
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
  .button1 {
    background: #E9ECEE;
    color: #1C3A4E;
    //border-radius: 50px;
    height: 24px;
    font-size: 12px;
    text-align: right !important;   
    padding-left: 5%;
    padding-right: 5%;
    &:hover {
      background: darken(#cddce6, 5);
    }
  }
  .div1 {
    border: 0px solid black;
    margin-top: 0px;
    margin-bottom: 0px;
    margin-right: 40px;
    margin-left: 40px;    
  }
  .tabla1{  
    border-radius: 5px;
    border: 3px solid #E9ECEE;
    border-color: #E9ECEE;  
    background: #E9ECEE;
    -moz-border-radius: 6px;
    border-collapse: separate;
    border-spacing: 0px;
    width: 90%;
    align-self: center;
  }
  .td1 {
    background: #E9ECEE;
    color: #1C3A4E;
    font-family: "Open Sans";
    font-weight: bold;
    font-size: 12px;
    line-height: 19px;
    padding-left: 1%;
    padding-right: 1%;
    width: 100px;
    text-align: center;
  }
  .td2 {
    background: #E9ECEE;
    color: #1C3A4E;
    font-family: "Open Sans";
    font-weight: normal;
    font-style: normal;
    font-size: 13px;
    line-height: 14px;
    //width: 50px;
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
    line-height: 80px;
    //width: 50px;
    text-align: center;
    padding-left: 4%;
    padding-right: 4%;
  }
  .td4 {
    background: #1C3A4E;
    color: #ffffff;
    font-family: "Open Sans";
    font-weight: bold;
    font-size: 12px;
    line-height: 25px;
    padding-left: 1%;
    padding-right: 1%;
    width: 100px;
    text-align: center;
  }
  .p2 {
    font-family: "Open Sans";
    font-style: normal;
    //font-weight: 600;
    font-size: 10px;
    line-height: 15px;
    color: #454545;
    text-align: left !important;
    
  }
  .collapsed > .when-opened,
      :not(.collapsed) > .when-closed {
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
  .custom-file-upload {
      border: 1px solid #ccc;
      display: inline-block;
      padding: 1px 12px;
      cursor: pointer;
  }
  input[type="file"] {
    display: none;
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
  .mycheck 
  { 
    vertical-align: middle;
    position: relative;
    bottom: 1px;
  }
}
</style>