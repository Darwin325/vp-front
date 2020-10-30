<template>
  <div id="page-letter-request" class="d-flex">
    <div class="layout-content container-fluid d-flex">
      <!--HeadingUser  h-100 scrollable flex-shrink-0" style="max-height: 85vh/-->
      <div class="page-letter-request py-3">
        <div class="container" style="border:1px solid #cecece;">
          <b-tabs content-class="mt-3">
          <b-tab title="Permiso">
          <div class="row">
            <div class="col-12">
              <img align="center" width="475" height="100" 
                :src="serverPath+'/'+this.template.data.header_img"
              >
            </div> 
          </div>
          <!--div v-if="loading" id="loader"></div-->
          <div class="row">            
            <div class="col-12">
              <p class="p3"><br>
                {{bpCity}}, <b class="p1">{{fechaSol}}</b><br>
                Sres.<br>
                {{this.bpSociety.name}}<br>                
                <b class="p1">{{bp}}</b><br>
                <i>Business Partner</i><br>
                <br>
                Ref: Permisos Sindicales<br>
                <br>
                Cordial saludo,<br>
                <b class="p1">{{this.petitioner.name}}, {{this.petitioner.core_role.name}} de {{this.laborUnion}}</b>, me dirijo a 
                ustedes para informarles entre los días<b class="p1"> {{fechaIni}} al {{fechaFin}}</b> con motivo de
                <b class="p1"> {{motivoPermiso}} </b> haremos uso de nuestros permisos sindicales para 
                los siguientes socios:<br><br>                
                <b class="p1">
                  <span v-for="item in colaboradores" :key="item.core_employee.sharp_id">
                    {{ item.core_employee.name }},
                  </span>
                </b>
                <span v-show="tiquetes">
                  <br><br>
                  De acuerdo a la convención colectiva de trabajo también solicitamos viáticos y tiquetes hacia <b class="p1">{{this.ciudadActividad}}.</b>
                </span>
                <br><br>
                {{template.data.legalContext}}<br><br>
                <b class="p1">{{infoAdicional}}</b><br><br>
                Agradezco la atención prestada y quedo atento a su pronta respuesta.<br> 
                Cordialmente.

              </p>
            </div>
          </div>
          <div class="row">
            <div class="col-6">
              <img align="center" width="150" height="50" 
                :src="serverPath+'/'+this.request.data.license.template.signature1"
              >
            </div>
            <div class="col-6">
              <img align="center" width="150" height="50" 
                :src="serverPath+'/'+this.request.data.license.template.signature2"
              >
            </div>
          </div>
          <div class="row">
            <div class="col-6">
              <p class="p3">{{this.template.data.name1}}</p>
            </div>
            <div class="col-6">
              <p class="p3">{{this.template.data.name2}}</p>
            </div>
          </div>
          <div class="row">
            <div class="col-6">
              <p class="p3">{{this.template.data.position1}}</p>
            </div>
            <div class="col-6">
              <p class="p3">{{this.template.data.position2}}</p>
            </div>
          </div>
          <div class="row">
            <div class="col-12">
              <img align="center" width="475" height="100" 
              :src="serverPath+'/'+this.template.data.footer_img"
              >
            </div>
          </div>
          </b-tab>
          <b-tab title="Aprobación" active>
            <div class="row layout-content container-fluid d-flex">
              <div class="col-12">
                <img align="center" width="475" height="100" 
                  :src="serverPath+'/'+this.bpSociety.header_img" alt="">
              </div>
              <p class="p3"><br>
              {{bpCity}}, {{dateString}} <br>
              Señores {{this.laborUnion}} <br>
              Sr. {{this.petitioner.name}}<br> 
              Asunto: Respuesta a solicitud permiso sindical del {{fechaSol}} <br><br>
              En atención a su solicitud de permiso sindical numero: {{id}}, la Empresa 
              respetuosa de los derechos de Asociación y Libertad Sindical, soportados bajo 
              la legislación vigente y la Jurisprudencia de la Corte Constitucional, y 
              entendiendo que la Organización Sindical ha evaluado la solicitud de los permisos 
              bajo los principios de necesidad, proporcionalidad y razonabilidad, para el 
              ejercicio de su actividad sindical, se han aprobado tal y como se indica a continuación:<br><br>
              
              <table  width="100%" border="1">
                <thead>
                <tr align="center" bgcolor="#c4c4c4">
                  <td><b class="p1">ID HCM</b></td><td><b class="p1">ID Sharp</b></td><td><b class="p1">Cédula</b></td><td><b class="p1">Colaborador</b></td><td><b class="p1">Días de permiso</b></td><td><b class="p1">Permiso</b></td>
                </tr>
                </thead>                
                <tbody v-for="colaborador in employees" :key="colaborador.sharp_id" align="center">
                  <tr v-if="colaborador.approvalString">
                    <td>
                      {{colaborador.core_employee.hcm_id}}
                    </td>
                    <td>
                      {{colaborador.sharp_id}}
                    </td>
                    <td>
                      {{colaborador.core_employee.cc}}
                    </td>
                    <td>
                      {{colaborador.core_employee.name}}
                    </td>                      
                    <td>
                      {{colaborador.approvalString}}
                    </td>
                    <td bgcolor="#b9d09a">
                      <b class="p1">APROBADO</b>
                    </td>                      
                  </tr>
                </tbody>                               
              </table>

              <br><b class="p1">Por necesidades de la operación no es posible otorgar los siguientes permisos:</b><br><br>
              
              <table  width="100%" border="1">
                <thead>
                <tr align="center" bgcolor="#c4c4c4">
                  <td><b class="p1">ID HCM</b></td><td><b class="p1">ID Sharp</b></td><td><b class="p1">Cédula</b></td><td><b class="p1">Colaborador</b></td><td><b class="p1">Días de permiso</b></td><td><b class="p1">Permiso</b></td>
                </tr>
                </thead>                
                <tbody v-for="colaborador in employees" :key="colaborador.sharp_id" align="center">
                  <tr v-if="colaborador.rejectedString">
                    <td>
                      {{colaborador.core_employee.hcm_id}}
                    </td>
                    <td>
                      {{colaborador.sharp_id}}
                    </td>
                    <td>
                      {{colaborador.core_employee.cc}}
                    </td>
                    <td>
                      {{colaborador.core_employee.name}}
                    </td>                      
                    <td>
                      {{colaborador.rejectedString}}
                    </td>
                    <td bgcolor="#edabab">
                      <b class="p1">RECHAZADO</b>
                    </td>                     
                  </tr>
                </tbody>                               
              </table>
            </p>
            </div>
            <div class="row">
            <div class="col-12">
              <img align="center" width="475" height="100" 
              :src="serverPath+'/'+this.bpSociety.footer_img"
              >
            </div>
          </div>
          </b-tab>
        </b-tabs>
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
  props: {
    id: {
      type: String
    },
    approvals: {
      type: Array
    },
    employees: {
      type: Array
    },
  },
  name: "TemplateLetterApproval",
  components: {  },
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
      template: {
          data: "",
        },
      date: new Date(),
      petitioner: [],
      bpSociety: [],
      bp: '',
      bpCity: '',
      laborUnion: '',
      fechaSol: '',
      fechaIni: '',
      fechaFin: '',
      motivoPermiso: '',
      colaboradores: '',
      infoAdicional: '',
      tiquetes: '',
      ciudadActividad: '',
      monthNames: ["cero", "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
      "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
    };
  },

  beforeMount() {

    
     
    this.actGetRequest(this.id).then(() =>{
                  this.fechaSol = this.request.data.license.created_at.substring(0,10)
                  this.bp = this.request.data.license.bp_name;
                  this.fechaIni = this.request.data.license.startDate;
                  this.fechaFin = this.request.data.license.endDate;
                  this.motivoPermiso = this.request.data.license.reason;
                  this.colaboradores = this.request.data.license.license_employees;
                  this.infoAdicional = this.request.data.license.additionalInfo;
                  this.template.data = this.request.data.license.template;
                  this.petitioner = this.request.data.license.petitioner;
                  this.bpSociety = this.request.data.license.bp_society;
                  this.bpCity = this.request.data.license.bp_city;
                  this.laborUnion = this.request.data.license.labor_union;
                  this.tiquetes = this.request.data.license.tickets;
                  this.ciudadActividad = this.request.data.license.license_employees[0].ticket.destination;

                  //this.loadInfoDates();
                    
                }).catch((response) => {
                  this.error.flag = true;
                  this.error.class = "is-invalid";
                  this.error.message = "No se pudo conectar al servicio: "+response;
                });
  
  }, 
  computed: {
    ...mapState("modCore", ["user"]),    
    ...mapState("modRequest", ["request"]),

    dateString: function(){
      return new Date(this.date.getTime() - (this.date.getTimezoneOffset() * 60000 ))
              .toISOString()
              .split("T")[0];
    },
  },
  methods: {
    ...mapActions("modEditLetter", [
      "actGetTemplate",
    ]),
    ...mapActions("modRequest", [
    "actGetRequest",
    ]),

    loadInfoDates(){
      let monthsA = [];
      let monthsR = [];
      for(let i=0; i<this.employees.length; i++){
        monthsA = [];
        monthsR = [];
        this.employees[i]['approvalString'] = "";
        this.employees[i]['rejectedString'] = "";
        for(let j=0; j<this.approvals.length; j++){        
          
          if(this.employees[i].sharp_id == this.approvals[j].sharp_id && this.approvals[j].status == 'approved'){          
            this.employees[i]['approvalString'] += this.approvals[j].date.substring(8,10)+ ', ';
            //alert(parseInt(this.approvals[j].date.substring(5,7)));
            monthsA.push(this.monthNames[parseInt(this.approvals[j].date.substring(5,7))]);
          }
          
          if(this.employees[i].sharp_id == this.approvals[j].sharp_id && this.approvals[j].status != 'approved'){            
            this.employees[i]['rejectedString'] += this.approvals[j].date.substring(8,10)+ ', ';
            monthsR.push(this.monthNames[parseInt(this.approvals[j].date.substring(5,7))]);
          }
        }
        // Generamos los meses para imprimir 1 sola vez        
        if(this.employees[i]['approvalString']){
          let months1 = this.uniq(monthsA);
          months1.forEach(element => {
            this.employees[i]['approvalString'] += " "+element;
          });
          this.employees[i]['approvalString'] += '.';
        }
        if(this.employees[i]['rejectedString']){
          let months2 = this.uniq(monthsR);
          months2.forEach(element => {
            this.employees[i]['rejectedString'] += " "+element;
          });
          this.employees[i]['rejectedString'] += '.';
        }
      }
    },
    uniq(a) {
      var seen = {};
      var out = [];
      var len = a.length;
      var j = 0;
      for(var i = 0; i < len; i++) {
          var item = a[i];
          if(seen[item] !== 1) {
                seen[item] = 1;
                out[j++] = item;
          }
      }
      return out;
    }
  },
};
</script>

<style lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Open+Sans&display=swap');
.page-letter-request {
  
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