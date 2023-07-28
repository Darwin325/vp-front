<template>
  <div id="page-letter-request" class="d-flex">
    <div class="layout-content container-fluid d-flex">
      <!--HeadingUser  h-100 scrollable flex-shrink-0" style="max-height: 85vh/-->      
      <div class="page-letter-request py-0">
        <div class="row">
          <div class="col-12 text-right">
          </div>
        </div>
        <div class="container" style="border:1px solid #cecece;">
          <b-tabs content-class="mt-3">
            <b-tab title="Permiso">
              <div class="row">
                <div class="col-12">
                  <b-skeleton-img v-if="processing" height="100px" />
                  <img v-else align="center" width="475" height="100"
                    :src="serverPath+'/'+template.data.header_img"
                    @error="imageLoadError" alt=""/>
                </div> 
              </div>              
              <div class="row">            
                <div class="col-12">
                  <p class="p3"><br>
                    <span v-if="processing">
                      <b-skeleton />
                    </span>
                    {{ cityName }}, <b class="p1">{{fechaSol}}</b><br>
                    Sres.<br>
                    <span v-if="processing">
                      <b-skeleton />
                    </span>
                    {{this.bpSociety.name}}<br>                
                    <b class="p1"> <span v-if="processing">
                      <b-skeleton />
                    </span> {{bp}}</b><br>
                    <i>Business Partner</i><br>
                    <br>
                    Ref: Permisos Sindicales<br>
                    <br>
                    Cordial saludo,<br>
                    <span v-if="processing">
                      <b-skeleton />
                    </span>
                    <b class="p1">{{this.petitioner.name}}, {{this.petitioner.core_role.name}} de {{this.laborUnion}}</b>, me dirijo a 
                    ustedes para informarles entre los días<b class="p1"> {{fechaIni}} al {{fechaFin}}</b> con motivo de
                    <b class="p1"> {{motivoPermiso}} </b> solicitamos los permisos sindicales correspondientes para 
                    los siguientes socios:<br><br>
                    <b class="p1">
                      <span v-for="item in colaboradores" :key="item.core_employee.sharp_id">
                        {{ item.core_employee.name }},
                      </span>
                    </b>                    
                    <span v-show="tiquetes">
                      <br><br>
                      De acuerdo a la convención colectiva de trabajo también solicitamos viáticos y tiquetes.
                    </span>
                    <br>
                    <br>
                    <template v-if="isNational && !tiquetes">
                      <br>
                      Ciudad Destino:
                        <b class="p1">
                          {{ ciudadActividad }}.
                        </b>
                      <br>
                    </template>
                    <template v-if="tiquetes">
                      <template v-if="isNational">
                        <br>
                        Ciudad Destino:
                        <b class="p1">
                          {{ ciudadActividad }}.
                        </b>
                        <br>
                        Ciudad Origen:
                        <b class="p1">
                          {{ ciudadInter }}.
                        </b>
                      </template>
                      <template v-if="isInternational">
                        Pais Destino:
                        <b class="p1">
                          {{ countryDestino }}.
                        </b>
                        <br>
                        Ciudad Destino:
                        <b class="p1">
                          {{ ciudadActividad }}.
                        </b>
                        <br>
                        Ciudad Origen:
                        <b class="p1">
                          {{ ciudadInter}}.
                        </b>
                        <br>
                      </template>
                    </template>
                    <br>
                    <br>
                    {{template.data.legal_context}}<br><br>
                    <b class="p1">
                      <span v-if="processing"> <b-skeleton /> </span>
                      {{infoAdicional}}
                    </b><br><br>
                    Agradezco la atención prestada y quedo atento a su pronta respuesta.<br> 
                    Cordialmente.
                  </p>
                </div>
              </div>
              <div class="row">
                <div class="col-6">
                  <b-skeleton-img v-if="processing" width="100px" height="100px" />
                  <img v-else align="center" style="width:100px;height:100px;"
                    :src="serverPath+'/'+template.data.signature1"
                    @error="imageLoadError" alt="" />
                </div>
                <div class="col-6">
                  <b-skeleton-img v-if="processing" width="100px" height="100px" />
                  <img v-else align="center" style="width:100px;height:100px;"
                    :src="serverPath+'/'+template.data.signature2"
                    @error="imageLoadError"  alt=""/>
                </div>
              </div>
              <div class="row">
                <div class="col-6">
                  <span v-if="processing">
                      <b-skeleton />
                  </span>
                  <p class="p3">{{template.data.name1}}</p>
                </div>
                <div class="col-6">
                  <span v-if="processing">
                      <b-skeleton />
                  </span>
                  <p class="p3">{{template.data.name2}}</p>
                </div>
              </div>
              <div class="row">
                <div class="col-6">
                  <span v-if="processing">
                      <b-skeleton />
                  </span>
                  <p class="p3">{{template.data.position1}}</p>
                </div>
                <div class="col-6">
                  <span v-if="processing">
                      <b-skeleton />
                  </span>
                  <p class="p3">{{template.data.position2}}</p>
                </div>
              </div>
              <div class="row">
                <div class="col-12">
                  <b-skeleton-img v-if="processing" height="100px"/>
                  <img v-else align="center" width="475" height="100"
                  :src="serverPath+'/'+template.data.footer_img"
                  @error="imageLoadError" alt=""/>
                </div>
              </div>
            </b-tab>

            <b-tab title="Respuesta" active>                   
              <div v-if="this.flagStatus > 0">
                <b-alert show variant="danger">
                  Esta solicitud tiene aprobaciones pendientes
                </b-alert>
              </div>
              <div v-else class="row layout-content container-fluid d-flex">
                <div class="col-12 text-center">
                  <span v-if="processing"> <b-skeleton /> </span>
                  <span v-for="society in societiesLicense" :key="society.id">
                    <div class="form-check form-check-inline">
                      <p class="p3">
                        <input type="radio" 
                          v-model="societySelected"
                          :value="society.id"
                          v-on:change="loadImgs"
                          name="sociedad"
                          class="form-check-input" 
                          :id="society.id">
                        <label class="form-check-label" :for="society.id">
                          {{society.name}}
                        </label>
                      </p>
                    </div>
                  </span>
                </div>
                <div class="col-12">
                  <b-skeleton-img v-if="processing" width="100%" height="100px" />
                  <img v-else align="center" width="475" height="100"
                  :src="serverPath+this.bpSociety.header_img" alt="">
                </div>
                <p class="p3"><br>
                  <span v-if="processing"> <b-skeleton /> </span>
                  {{ cityName }}, {{dateString}} <br>
                  Señores <span v-if="processing"> <b-skeleton /> </span> {{this.laborUnion}} <br>
                  Sr. <span v-if="processing"> <b-skeleton /> </span> {{this.petitioner.name}}<br>
                  Asunto: Respuesta a solicitud permiso sindical del {{fechaSol}} <br><br>
                  En atención a su solicitud de permiso sindical numero: {{id}}, la Empresa
                  respetuosa de los derechos de Asociación y Libertad Sindical, soportados bajo
                  la legislación vigente y la Jurisprudencia de la Corte Constitucional, y
                  entendiendo que la Organización Sindical ha evaluado la solicitud de los permisos
                  bajo los principios de necesidad, proporcionalidad y razonabilidad, para el
                  ejercicio de su actividad sindical, <b>se han aprobado tal y como se indica a continuación:</b><br><br>
                  <span v-show="tiquetes">
                    De acuerdo a la convención colectiva de trabajo también solicitamos viáticos y tiquetes para:
                  </span>
                <br>
                <br>

                <template v-if="isNational && !tiquetes"  >
                  <br>
                  Ciudad Destino:
                  <b class="p1">
                    {{ ciudadActividad }}.
                  </b>
                  <br>
                </template>
                <template v-if="tiquetes">
                  <template v-if="isNational">
                    <br>
                    Ciudad Destino:
                    <b class="p1">
                      {{ ciudadActividad }}.
                    </b>
                    <br>
                    Ciudad Origen:
                    <b class="p1">
                      {{ ciudadInter }}.
                    </b>
                  </template>
                  <template v-if="isInternational">
                    Pais Destino:
                    <b class="p1">
                      {{ countryDestino }}.
                    </b>
                    <br>
                    Ciudad Destino:
                    <b class="p1">
                      {{ ciudadActividad }}.
                    </b>
                    <br>
                    Ciudad Origen:
                    <b class="p1">
                      {{ ciudadInter}}.
                    </b>
                    <br>
                  </template>
                </template>
                  <br>
                  <br>
                <b-skeleton-table
                    v-if="processing"
                    :rows="1"
                    :columns="5"
                    :table-props="{ bordered: true, striped: true }" />

                <table v-else border="1" width="100%">
                    <thead>
                    <tr align="center" bgcolor="#c4c4c4">
                      <td><b class="p1">ID HCM</b></td><td><b class="p1">Colaborador</b></td><td><b class="p1">Días de permiso</b></td><td><b class="p1">Tiquete</b></td><td><b class="p1">Firma aprobador</b></td>
                    </tr>
                    </thead>
                    <tbody v-for="colaborador in colaboradores" :key="colaborador.core_employee.sharp_id" align="center">
                    <tr v-if="colaborador.approvalString && colaborador.core_employee.society.id == societySelected">
                      <td>
                        {{colaborador.core_employee.hcm_id}}
                      </td>

                      <td>
                        {{colaborador.core_employee.name}}
                      </td>
                      <td>
                        {{colaborador.approvalString}}
                      </td>
                      <td>
                        {{ getTicketType(colaborador.ticket.status) }}
                      </td>
                      <td>
                        <img align="center" style="width:50px;height:25px;"
                             :src="serverPath+colaborador.approver.signature"
                             @error="imageLoadError" alt=""
                        >
                      </td>
                    </tr>
                    </tbody>
                  </table>

                  <br><br><b>Por las razones descritas en cada caso, no se pueden otorgar los siguientes permisos:</b><br><br>

                  <b-skeleton-table
                      v-if="processing"
                      :rows="1"
                      :columns="5"
                      :table-props="{ bordered: true, striped: true }" />
                  <table v-else border="1" width="100%">
                    <thead>
                    <tr align="center" bgcolor="#c4c4c4">
                      <td><b class="p1">ID HCM</b></td><td><b class="p1">Colaborador</b></td><td><b class="p1">Días de permiso</b></td><td><b class="p1">Motivo</b></td>
                    </tr>
                    </thead>
                    <tbody v-for="colaborador in colaboradores" :key="colaborador.core_employee.sharp_id" align="center">
                    <tr v-if="colaborador.rejectedString && colaborador.core_employee.society.id == societySelected">
                      <td>
                        {{colaborador.core_employee.hcm_id}}
                      </td>
                      <td>
                        {{colaborador.core_employee.name}}
                      </td>
                      <td>
                        {{colaborador.rejectedString}}
                      </td>
                      <td bgcolor="#edabab">
                        <b class="p1">
                          {{colaborador.reason}}
                        </b>
                      </td>
                    </tr>
                    </tbody>
                  </table>

                  <br><br><b>Comentarios:</b><br> <span v-if="processing"> <b-skeleton /> </span> {{comentarios}}

                  <br><br><b>Los permisos sindicales aprobados deben ser gestionados directamente por cada trabajador a través de
                            la plataforma CARO agradecemos que como se ausentaran de la Empresa en la fecha correspondiente
                            de manera previa deben enterarse con sus jefes inmediatos sobre el siguiente turno programado por la
                            compañía en el cuál deberán laborar.</b><br><br>
                </p>
              </div>
              <div class="row mb-0">
                <div class="col-6">
                  <b-skeleton-img v-if="processing" width="100px" height="100px" />
                  <img v-else align="center" style="width:250px;height:100px;"
                  :src="serverPath+'/'+this.firmaBP"
                  @error="imageLoadError" alt="">
                </div>
              </div>
              <div class="row mt-0">
                <div class="col-6">
                  <p class="p3"><span v-if="processing"> <b-skeleton /> </span> {{bp}}</p>
                  <p class="p3">Business Partner</p>
                </div>                
              </div>
              <div class="row">
                <div class="col-12">
                  <b-skeleton-img v-if="processing" width="100px" height="100px" />
                  <img v-else align="center" width="475" height="100"
                  :src="serverPath+this.bpSociety.footer_img"
                  @error="imageLoadError" alt="">
                </div>
            </div>
            </b-tab>
            <template #tabs-end>
              <li v-if="validDownloadPDF"
                  role="presentation"
                  class="nav-item align-self-center p4">
                  Descargar PDF's:
                <a :href="serverPath+'/licensePDF/'+id" target="_blank"
                   style="text-decoration: underline;">
                  Permiso
                </a>
                <template v-if="allowDownloadWithOneApproval">
                  -
                  <a
                      :href="serverPath+'/approvalPDF/'+id+'/'+societyId"
                      target="_blank"
                      style="text-decoration: underline;">
                    Respuesta
                  </a>
                </template>
              </li>
            </template>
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
import { NATIONAL, INTERNATIONAL } from "../../common/constants/ticket-types";

export default {
  props: {
    id: {
      type: String
    },
  },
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
      success: {
        flag: false,
        class: "", //is-valid
        message: "",
      },
      template: {
          data: "",
        },
      flagStatus: false,
      date: new Date(),
      bp: '',
      petitioner: {
        core_role: {
          name: '',
        },
      },
      solStatus: '',
      laborUnion: "",
      bpSociety: [],
      fechaSol: '',
      fechaIni: '',
      fechaFin: '',
      motivoPermiso: '',
      colaboradores: '',
      infoAdicional: '',
      tiquetes: '',
      firmaBP: '',
      ciudadActividad: '',
      departmentDestination: '',
      ciudadInter: '',
      countryDestino: '',
      optionCountry: '',
      comentarios:'',
      monthNames: ["cero", "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
      "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
      societiesLicense: [],
      societySelected: ''
      , processing: true
    };
  },
  async beforeMount() {
    this.processing = true
    await this.actGetRequest(this.$route.params.id).then(() =>{
        this.flagStatus = this.validateState();
        this.fechaSol = this.request.data.license.created_at.substring(0,10);
        this.bp = this.request.data.license.bp_name;
        this.fechaIni = this.request.data.license.startDate;
        this.fechaFin = this.request.data.license.endDate;
        this.motivoPermiso = this.request.data.license.reason;
        this.colaboradores = this.request.data.license.license_employees;
        this.infoAdicional = this.request.data.license.additionalInfo;
        this.template.data = (this.request.data.license.template) ? this.request.data.license.template : [];
        this.petitioner = this.request.data.license.petitioner;
        this.bpSociety = this.request.data.license.petitioner_society;
        this.laborUnion = this.request.data.license.labor_union;
        this.tiquetes = this.request.data.license.tickets;
        this.optionCountry = this.request.data.license.license_employees[0].ticket.type;
        this.solStatus = this.request.data.license.status;
        this.firmaBP = this.request.data.license.bp_signature;
        if (this.request.data.license.lic_comments !== null){
          this.comentarios = this.request.data.license.lic_comments.text
        }else{
          this.comentarios = ""
        }
        this.loadInfoDates();
        this.findSocieties();
        //
        // if (this.isNational) {
        const { license_employees } = this.request.data.license
        const { ticket } = license_employees[0]

        let department_name = null
        let country_name = null

        const { destination_department, destination_country, destination_city_name, origin_city } = ticket

        if (
            destination_department
        ) {
           const  { destination_department: { name:department } } = ticket
           department_name = department
        }

        if (
            destination_country
        ) {
          const { destination_country: { name:country } } = ticket
          country_name = country
          this.countryDestino = country
        }

        if (
            this.tiquetes
        ) {
          if (
              origin_city
          ) {
            const  { origin_city: { name: city_name } } = ticket
            this.ciudadInter = (city_name).toLocaleUpperCase()
          }
        }

        this.ciudadActividad = (destination_city_name).toLocaleUpperCase()

        if (
            department_name !== 'INTERNACIONAL'
        ) {
          this.ciudadActividad = (destination_city_name).concat(`, ${department_name ? department_name.concat(', ' ) : ''} ${country_name??''}`).toLocaleUpperCase()
        }

      }).catch((response) => {
        this.error.flag = true;
        this.error.class = "is-invalid";
        this.error.message = "No se pudo conectar al servicio: "+response;
      }).finally(() => this.processing = false);
  }, 
  computed: {
    ...mapState("modCore", ["user"]),
    ...mapState("modRequest", ["request"])
    , cityName () {
      return this.request.data.license.bp_city ? this.request.data.license.bp_city.name : null
    }
    , isNational () {
      return (this.optionCountry === NATIONAL)
    }
    , isInternational () {
      return (this.optionCountry === INTERNATIONAL)
    }

    , dateString: function () {
      return new Date(this.date.getTime() - (this.date.getTimezoneOffset() * 60000))
          .toISOString()
          .split("T")[0];
    }
    , validDownloadPDF() {
      const values = ['closed', 'approved', 'pending']
      return this.request.data ? (values.includes(this.request.data.license.status) && this.societyId ) : false
    }

    , originCity ()
    {
      return this.request.data ? this.request.data.license.license_employees[0].ticket.origin_city ? this.request.data.license.license_employees[0].ticket.origin_city.name : null : null
    }
    , societyId ()
    {
      return this.request.data ? 'license_employees' in this.request.data.license ? this.getSocietyId(this.request.data.license.license_employees) :  0 : 0
    }
    /*
    Permite descargar la carta con una respuesta de un aprobador (No depende de otras)
     */
    , allowDownloadWithOneApproval ()
    {
      const values = [ 'approved' , 'closed', 'rejected' ]
      return this.request.data ? !!(this.request.data.license.license_employees.find(({ days }) => days.find(({ status }) => values.includes(status)))) : false
    }
  },
  methods: {
    ...mapActions("modRequest", [
    "actGetRequest",
    ])
    , getTicketType (value) {
      const values = {
        approved: 'Aprobado'
        , closed: 'Cerrado'
        , rejected: 'Rechazado'
        , pending: 'Pendiente'
      }
      if (value in values) return values[value]
      return 'No aplica'
    }
    , getSocietyId (license_employees)
    {
     return ([...new Set(license_employees.map(item => item.core_employee.society_id))].shift()??0)
    }

    ,validateState(){
      let cont = 0;
      if(this.user.core_role_id != 3){
        this.request.data.license.license_employees.forEach(worker =>{
          worker.days.forEach(day => {
            if(day.status == 'pending'){
              cont+=1;
            }
          })
        })
      }
      return cont;
    },
    
    loadInfoDates(){
      let monthsA = [];
      let monthsR = [];
      for(let i=0; i<this.colaboradores.length; i++){
        monthsA = [];
        monthsR = [];
        this.colaboradores[i]['approvalString'] = "";
        this.colaboradores[i]['rejectedString'] = "";        
        for(let j=0; j<this.colaboradores[i].days.length; j++){          
          if(this.colaboradores[i].days[j].status == 'approved'){            
            this.colaboradores[i]['approvalString'] += this.colaboradores[i].days[j].day.substring(8,10)+ ', ';            
            monthsA.push(this.monthNames[parseInt(this.colaboradores[i].days[j].day.substring(5,7))]);
          }
          if(this.colaboradores[i].days[j].status != 'approved'){            
            this.colaboradores[i]['rejectedString'] += this.colaboradores[i].days[j].day.substring(8,10)+ ', ';            
            monthsR.push(this.monthNames[parseInt(this.colaboradores[i].days[j].day.substring(5,7))]);
          }
        }
        // Generamos los meses para imprimir 1 sola vez        
        if(this.colaboradores[i]['approvalString']){
          let months1 = this.uniq(monthsA);
          months1.forEach(element => {
            this.colaboradores[i]['approvalString'] += " "+element;
          });          
        }
        if(this.colaboradores[i]['rejectedString']){
          let months2 = this.uniq(monthsR);
          months2.forEach(element => {
            this.colaboradores[i]['rejectedString'] += " "+element;
          });          
        }
      }
    },

    findSocieties(){      
      this.request.data.license.license_employees.forEach(row => {
        this.societiesLicense.push({
          'id': row.core_employee.society.id,
          'name': row.core_employee.society.name,
          'header': row.core_employee.society.header_img,
          'footer': row.core_employee.society.footer_img,
        })
      });

      const uniqueArray = this.societiesLicense.filter((r, index) => {
        const _r = JSON.stringify(r);
        return index === this.societiesLicense.findIndex(obj => {
          return JSON.stringify(obj) === _r;
        });
      });

      this.societiesLicense = uniqueArray;
      this.societySelected = this.societiesLicense[0].id;
      this.loadImgs();
    },

    loadImgs(){
      this.societiesLicense.forEach(r => {
        if(r.id == this.societySelected){
          this.bpSociety.header_img = r.header;
          this.bpSociety.footer_img = r.footer;
        }
      });
    },
    
    imageLoadError(event) {
      event.target.src = "";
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
  .p4 {
    color: #1C3A4E;
    font-family: "Open Sans";
    font-weight: normal;
    font-style: normal;
    font-size: 10px;
    line-height: 14px;
    padding: 1%;
    //text-decoration: underline;
  }

  img {
    width: 100%;
    height: auto;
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
}
</style>