<template>
<div class="d-flex" id="page-dashboard">    
    <div class="layout-content container-fluid">        
      <div class="row mt-3 mt-md-5">
        <div class="col-12 mb-3 mb-md-5">
          <!-- .cont-title -->
          <div>
            <div class="cont-title d-flex align-items-center mb-4">
              <span class="icon icon-wait-clock mr-3"></span>
              <h3 class="mb-0">Uso de permisos y tiquetes en el tiempo</h3>
            </div>
            <div class="shadow-1 cont-chart">
              <div>
                <Filters @change:user-selected="changeSelectUser"/>
              </div>
              <div class="d-none">
                <div class="w-100 d-flex justify-content-end">
                  <select
                      v-model="yearSel"
                      class="chart-select"
                      @change="findDashboard">
                    <option :value="this.year">Año {{this.year}}</option>
                    <option :value="this.year-1">Año {{this.year-1}}</option>
                    <option :value="this.year-2">Año {{this.year-2}}</option>
                  </select>
                </div>
                <div v-if="user.core_role_id != '1' && user.core_role_id != '6'" class="w-100 d-flex justify-content-end">
                  <select
                      v-model="laborUnion"
                      class="chart-select"
                      @change="findDashboard">
                    <option value="">--Filtrar Sindicato--</option>
                    <option v-for="laborUnion in laborUnions.data" v-bind:key="laborUnion.id" v-bind:value="laborUnion.id">
                      {{ laborUnion.name }}
                    </option>
                  </select>
                </div>
              </div>
            </div>
          </div>
          <!-- .cont-chart -->
        </div>
        <!-- card user selected -->
        <template v-if="userSelected.is_show">
          <div class="col-12 mb-3 mb-md-5">
            <div class="shadow-1 py-1 py-md-4 px-2 px-md-5 position-relative info-user">
              <div class="">
                <img class="logo-user"
                     src='../../assets/images/icons/icon-user.svg'
                     style="margin:auto;"  alt="logo" />
              </div>
              <div class="text-left">
                <p>{{ userSelected.name  }}</p>
                <p>Cc. {{  userSelected.identification_number  }}</p>
                <p>SharpID  {{ userSelected.sharp_id }}</p>
              </div>
            </div>
          </div>
          <div class="col-12 mb-3 mb-md-5">
            <div class="shadow-1 py-1 py-md-4 px-2 px-md-5 position-relative">
              <div class="row align-items-end">
                <h3>{{ userSelected.name  }} pertenece a {{ userSelected.count_of_unions }} sindicatos</h3>
                <b-card class="col-12">
                  <b-tabs v-for="(union, indexUnion) in userSelected.list_of_unions" :key="indexUnion">
                    <b-tab :title="union.name" />
                  </b-tabs>
                </b-card>
                <div class="col-md-6 border-column">
                  <div class="title-chart-multi">
                    Permisos aprobados
                  </div>
                  <bar-chart
                      :chart-data="permissionsDataCollection"
                      :options="permissionsChartOptions"
                  >
                  </bar-chart>
                </div>
                <div class="col-md-6">
                  <div class="title-chart-multi">
                    Tiquetes
                  </div>
                  <bar-chart
                      :chart-data="ticketsLineChartdatacollection"
                      :options="ticketLineChartOptions"
                  >
                  </bar-chart>
                </div>
              </div>
            </div>
          </div>
        </template>
        <!-- end -->

        <!-- .col -->
        <div class="col-12 col-md-4">

          <!-- .cont-title -->
          <div class="shadow-1 py-1 py-md-3 px-2 px-md-5 position-relative cont-doughnut-chart">
            <div class="cont-title d-flex align-items-center mb-4">
              <span class="icon icon-check-calendar mr-3"></span>
              <h3 class="mb-0">Disponibilidad de permisos</h3>
            </div>
            <div class="dashboard-permissions">
              <availability-permissions-chart
                  :chart-data="availabilityPermisionsChartdatacollection"
                  :options="availabilityPermisionChartOptions"
              />
            </div>

            <div class="cont-txt position-absolute text-center">
              <p class="title">Total permisos</p>
              <p class="number">{{this.available_licenses}}</p>
              <div class="cont-desc">
                <p>Convención</p>
                <p>{{this.yearSel}}</p>
              </div>
              <!-- .cont-desc -->
            </div>
            <!-- .cont-txt -->
          </div>
          <!-- .cont-doughnut-chart -->
        </div>
        <!-- .col -->
        <div class="col-12 col-md-4 mt-4 mt-md-0">
          <!-- .cont-title -->
          <div class="shadow-1 py-1 py-md-3 px-2 px-md-5 position-relative cont-doughnut-chart">
            <div class="cont-title d-flex align-items-center mb-4">
              <span class="icon icon-airplane mr-3"></span>
              <h3 class="mb-0">Disponibilidad de tiquetes</h3>
            </div>
            <div class="dashboard-permissions">
              <availability-permissions-chart
                  :chart-data="availabilityTicketsChartdatacollection"
                  :options="availabilityTicketsChartOptions"
              />
            </div>

            <div class="cont-txt position-absolute text-center">
              <p class="title">Total de tiquetes</p>
              <p class="number">{{this.available_tickets}}</p>
              <div class="cont-desc">
                <p>Convención</p>
                <p>{{this.yearSel}}</p>
              </div>
              <!-- .cont-desc -->
            </div>
            <!-- .cont-txt -->
          </div>
          <!-- .cont-doughnut-chart -->
        </div>                     
        <!-- .col -->
        <div v-show="user.core_role_id == '1'" class="col-12 col-md-12 mt-5 mt-md-5">
          <div class="cont-title d-flex align-items-center mb-4">
            <span class="icon icon-check-calendar mr-3"></span>
            <h3 class="mb-1">Población del Sindicado</h3>
          </div>
          <!-- .cont-title -->
          <div class="shadow-1 py-1 py-md-3 px-2 px-md-5 position-relative cont-doughnut-chart">
            <div class="row">
              <div class="col-12 col-md-6">
                <div class="cont-txt text-center">
                  <!--p class="title">Total población</p-->
                  <p class="number">{{this.population}}</p>
                  <p class="title">Personas</p>              
                  <!-- .cont-desc -->
                </div>
              </div>
              <div class="col-12 col-md-6">
                <div class="d-flex align-items-center  cont-permisions">
                  <p class="number mr-3 mr-md-4 mb-0">{{this.halfLicenses}}</p>
                  <p
                    class="txt mb-0"
                  >Permisos solicitados con anticipación contabilizados como 1/2 permiso.</p>
                </div>
              </div>
            </div>
            <!-- .cont-txt -->
          </div>
          <!-- .cont-doughnut-chart -->
        </div>
        
        <div v-show="user.core_role_id != '1'" class="col-12 col-md-12 mt-5 mt-md-5">          
          <div class="cont-title d-flex align-items-center mb-0">
            <span>
              Selecciona el item del que quieres ver estadísticas
            </span>
          </div>
          <div class="shadow-1 py-1 py-md-3 px-2 px-md-5 position-relative cont-doughnut-chart">
            <div class="row">
              <div class="col-12 col-md-4">
                <div class="mt-2">
                  <b-card
                    header="Filtros"
                    header-tag="header"
                  >
                    <p class="mt-3">Año:</p>
                    <b-form-select 
                      v-model="yearSel2"
                      @change="findFilterBar($event)">
                        <option :value="this.year">{{this.year}}</option>
                        <option :value="this.year-1">{{this.year-1}}</option>
                        <option :value="this.year-2">{{this.year-2}}</option>
                    </b-form-select>
                    <p class="mt-3">Item</p>
                    <b-form-select 
                      v-model="item"
                      :options="opcionItem" 
                      size="lg" 
                      class="mt-0"
                      @change="findItemBar($event)"
                      >
                      <!--option value="">--Total--</option-->
                    </b-form-select>
                    <p class="mt-3">Sociedad</p>
                    <b-form-select 
                      v-model="societySelect"  
                      :options="opcionSocieties" 
                      size="lg" 
                      class="mt-0"
                      @change="findFilterBar($event)"
                      >
                    </b-form-select>
                    <p class="mt-3">Site</p>
                    <b-form-select 
                      v-model="sitesSelect" 
                      :options="opcionSites" 
                      size="lg" 
                      class="mt-0"
                      @change="findFilterBar($event)"
                      >
                    </b-form-select>
                  </b-card>                  
                </div>
              </div>
              <div class="col-12 col-md-8">
                <bar-chart
                  :chart-data="this.chartData"
                  :options="this.options"
                ></bar-chart>
              </div>
            </div>
          </div>
        </div>        
        <!-- .col -->
      </div>
    </div>
  </div>
      <!-- .row -->
  <!-- #page-dashboard -->
</template>

<script>
import { mapActions, mapState } from "vuex";
import serverConfig from "./../../services/config";
import TimeTicketsChart from "@/components/charts/TimeTicketsChart.js";
import BarChart from "@/components/charts/BarChart.js";
import AvailabilityPermissionsChart from "@/components/charts/AvailabilityPermissionsChart.js";
import Filters from "@/components/Modules/PS/Dashboard/V2/Filters";

export default {
  name: "DashboardPermisos",
  components: {
    TimeTicketsChart,
    BarChart,
    AvailabilityPermissionsChart,
    Filters,
  },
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
      laborUnion: 1,
      year: new Date().getFullYear(),
      yearSel: "",
      yearSel2: "",
      halfLicenses: 0,
      permissionsDataCollection: {},
      ticketsLineChartdatacollection: {},
      ticketLineChartOptions: {
        responsive: true,
        maintainAspectRatio: false,
        type: 'horizontalBar',
        legend: {
          align: "center",
          labels: {
            boxWidth: 15,
            fontSize: 15,
            padding: 10,
          },
        },
        scales: {
          xAxes: [
            {
              stacked: true,
              gridLines: {
                display: false,
              },
            },
          ],
          yAxes: [
            {
              gridLines: {
                display: false,
              },
            },
          ],
        },
      },
      permissionsChartOptions: {
        responsive: true,
        maintainAspectRatio: false,
        type: 'horizontalBar',
        legend: {
          align: "center",
          labels: {
            boxWidth: 15,
            fontSize: 15,
            padding: 10,
          },
        },
        scales: {
          xAxes: [
            {
              stacked: true,
              gridLines: {
                display: false,
              },
            },
          ],
          yAxes: [
            {
              gridLines: {
                display: false,
              },
            },
          ],
        },
      },
      available_licenses: 0,
      available_tickets: 0,
      available_viatics: 0,
      population: 127,
      availabilityPermisionsChartdatacollection: {},
      availabilityTicketsChartdatacollection: {},
      availabilityViaticsChartdatacollection: {},
      availabilityPermisionChartOptions: {
        responsive: true,
        maintainAspectRatio: false,
        cutoutPercentage: 80,
        legend: {
        //   display: false,
          position:  'bottom',
          labels: {
            usePointStyle: true,
            boxWidth: 12
          }
         },
      },
      availabilityTicketsChartOptions: {
        responsive: true,
        maintainAspectRatio: false,
        cutoutPercentage: 80,
        legend: {
        //   display: false,
          position:  'bottom',
          labels: {
            usePointStyle: true,
            boxWidth: 12
          }
        },
      },

      item: 'Permisos',
      opcionItem: [
        { value: 'Permisos', text: 'Permisos'},          
        { value: 'TiquetesNacionales', text: 'Tiquetes nacionales'},
        { value: 'TiquetesInternacionales', text: 'Tiquetes internacionales'},
        { value: 'Viaticos', text: 'Viáticos'},
      ],

      sitesSelect: '',
      opcionSites: [{
        value: "",
        text: "-- Todas --",
      }],
      societySelect: '',
      opcionSocieties: [{
        value: "",
        text: "-- Todas --",
      }],

      chartData: {},
        options: {
          scales: {
            yAxes: [{
              ticks: {
                beginAtZero: true
              },
              gridLines: {
                display: true
              }
            }],
            xAxes: [{
              gridLines: {
                display: false
              }
            }]
          },
          legend: {
            display: true
          },
          responsive: true,
          maintainAspectRatio: false
        },

      titleOption: 'Dashboard de Permisos Sindicales',
      userSelected : {
         is_show: false
        ,sharp_id: null
        ,name: null
        ,list_of_unions: null
        ,identification_number: null
        ,count_of_unions: null
      }
    };
  },
  beforeMount() {
    let data = [];
    data[0] = this.year;
    data[1] = (this.user.labor_union_admin_id) ? this.user.labor_union_admin_id : 1; // Sindicado por defecto
    this.yearSel = this.year;
    this.yearSel2 = this.year;

    this.actGetDashboard(data).then(() =>{
                this.fillTicketsLineChartData(this.year);
                this.fillAvailabilityPermisionsChart(this.year);
                this.fillAvailabilityTicketsChart(this.year);
                this.halfLicenses = this.dashboard.data[this.year].half_day_licenses;
                //this.fillAvailabilityViaticsChart(this.year);
                }).catch((response) => {
                  this.error.flag = true;
                  this.error.class = "is-invalid";
                  this.error.message = "No se pudo conectar al servicio: "+response;
                });
    
    let data2 = [];
    data2[0] = this.year;
    data2[1] = "";
    data2[2] = "";
    this.actGetDashboardBar(data2).then(() =>{
      this.findItemBar(this.item);      
    });

    this.actGetSites().then(() =>{
        this.sites.data.forEach(site => {
          this.opcionSites.push({
            'value': site.id,
            'text': site.name
          });
      });      
    });  

    this.actGetSocieties().then(() =>{
        this.societies.data.forEach(society => {
          this.opcionSocieties.push({
            'value': society.id,
            'text': society.name
          });
      });
    });   

    this.actGetLaborUnions();
  },
  computed: {    
    ...mapState("modCore", ["user"]),
    ...mapState("modRequest",[
      "dashboard",
      "laborUnions",
      "sites",
      "societies",
      "dashboardBar"
      ])
  },
  methods: {
    ...mapActions("modRequest", [
      "actGetDashboard",
      "actGetLaborUnions",
      "actGetSites",
      "actGetSocieties",
      "actGetDashboardBar"
    ]),
    changeSelectUser({ sharp_id, name, list_of_unions, identification_number, count_of_unions })
    {
      this.userSelected.is_show = true
      this.userSelected.sharp_id = sharp_id
      this.userSelected.name = name
      this.userSelected.list_of_unions = list_of_unions
      this.userSelected.identification_number = identification_number
      this.userSelected.count_of_unions = count_of_unions
    },
    findDashboard(){
      let data = [];
      data[0] = this.yearSel;
      data[1] = (this.laborUnion) ? this.laborUnion : 1; // Sindicado por defecto
      //alert(JSON.stringify(data));

      this.actGetDashboard(data).then(() =>{
                this.fillTicketsLineChartData(this.yearSel);
                this.fillAvailabilityPermisionsChart(this.yearSel);
                this.fillAvailabilityTicketsChart(this.yearSel);
                this.halfLicenses = this.dashboard.data[this.yearSel].half_day_licenses;
                //this.fillAvailabilityViaticsChart(this.year);
                }).catch((response) => {
                  this.error.flag = true;
                  this.error.class = "is-invalid";
                  this.error.message = "No se pudo conectar al servicio: "+response;
                });
    },

    fillTicketsLineChartData(year) {
      this.available_licenses = this.dashboard.data[year].available_licenses;
      this.available_tickets = this.dashboard.data[year].available_tickets;
      this.available_viatics = this.dashboard.data[year].available_viatics;
      //alert(JSON.stringify(this.dashboard.data));
      this.ticketsLineChartdatacollection = {
        labels: [
          "Enero",
          "Febrero",
          "Marzo",
          "Abril",
          "Mayo",
          "Junio",
          "Julio",
          "Agosto",
          "Septiembre",
          "Octubre",
          "Noviembre",
          "Diciembre",
        ],
        datasets: [
          {
            label: 'Nacionales',
            backgroundColor: '#B039CE',
            data: [20, 5, 10, 15, 10, 40, 39, 50, 0, 20, 2, 0],
          },
          {
            label: 'Internacionales',
            backgroundColor: '#29B0A0',
            data: [30, 10, 12, 19, 10, 30, 39, 60, 0, 20, 4, 0]
          },
          {
            label: 'Sin tiquetes ',
            backgroundColor: '#382983',
            data: [50, 15, 8, 29, 10, 10, 39, 80, 40, 20, 10, 0]
          },

          /*{
            label: "Tiquetes",
            backgroundColor: "#4F656E",
            borderColor: "#4F656E",
            fill: true,
            data: [
              this.dashboard.data[year].monthly_report[0].January.Tickets,
              this.dashboard.data[year].monthly_report[1].February.Tickets,
              this.dashboard.data[year].monthly_report[2].March.Tickets,
              this.dashboard.data[year].monthly_report[3].April.Tickets,
              this.dashboard.data[year].monthly_report[4].May.Tickets,
              this.dashboard.data[year].monthly_report[5].June.Tickets,
              this.dashboard.data[year].monthly_report[6].July.Tickets,
              this.dashboard.data[year].monthly_report[7].August.Tickets,
              this.dashboard.data[year].monthly_report[8].September.Tickets,
              this.dashboard.data[year].monthly_report[9].October.Tickets,
              this.dashboard.data[year].monthly_report[10].November.Tickets,
              this.dashboard.data[year].monthly_report[11].December.Tickets,
              /!*this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),*!/
            ],
          },
          {
            label: "Permisos",
            backgroundColor: "#8196AA",
            borderColor: "#8196AA",
            data: [
              this.dashboard.data[year].monthly_report[0].January.Licenses,
              this.dashboard.data[year].monthly_report[1].February.Licenses,
              this.dashboard.data[year].monthly_report[2].March.Licenses,
              this.dashboard.data[year].monthly_report[3].April.Licenses,
              this.dashboard.data[year].monthly_report[4].May.Licenses,
              this.dashboard.data[year].monthly_report[5].June.Licenses,
              this.dashboard.data[year].monthly_report[6].July.Licenses,
              this.dashboard.data[year].monthly_report[7].August.Licenses,
              this.dashboard.data[year].monthly_report[8].September.Licenses,
              this.dashboard.data[year].monthly_report[9].October.Licenses,
              this.dashboard.data[year].monthly_report[10].November.Licenses,
              this.dashboard.data[year].monthly_report[11].December.Licenses,
              /*this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
            ],
          },*/
        ],
      };
      this.permissionsDataCollection = {
        labels: [
          "Enero",
          "Febrero",
          "Marzo",
          "Abril",
          "Mayo",
          "Junio",
          "Julio",
          "Agosto",
          "Septiembre",
          "Octubre",
          "Noviembre",
          "Diciembre",
        ],
        datasets: [
          {
            label: 'Automáticos',
            backgroundColor: '#459BFF',
            data: [15, 5, 10, 19, 10, 40, 39, 80, 40, 20, 12, 5],
          },
          {
            label: 'Por aprobador',
            backgroundColor: '#1719DA',
            data: [30, 15, 5, 9, 10, 20, 19, 50, 20, 10, 10, 0]
          },
          /*{
            label: "Tiquetes",
            backgroundColor: "#4F656E",
            borderColor: "#4F656E",
            fill: true,
            data: [
              this.dashboard.data[year].monthly_report[0].January.Tickets,
              this.dashboard.data[year].monthly_report[1].February.Tickets,
              this.dashboard.data[year].monthly_report[2].March.Tickets,
              this.dashboard.data[year].monthly_report[3].April.Tickets,
              this.dashboard.data[year].monthly_report[4].May.Tickets,
              this.dashboard.data[year].monthly_report[5].June.Tickets,
              this.dashboard.data[year].monthly_report[6].July.Tickets,
              this.dashboard.data[year].monthly_report[7].August.Tickets,
              this.dashboard.data[year].monthly_report[8].September.Tickets,
              this.dashboard.data[year].monthly_report[9].October.Tickets,
              this.dashboard.data[year].monthly_report[10].November.Tickets,
              this.dashboard.data[year].monthly_report[11].December.Tickets,
              /!*this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),*!/
            ],
          },*/
          /*{
            label: "Permisos",
            backgroundColor: "#8196AA",
            borderColor: "#8196AA",
            data: [
              this.dashboard.data[year].monthly_report[0].January.Licenses,
              this.dashboard.data[year].monthly_report[1].February.Licenses,
              this.dashboard.data[year].monthly_report[2].March.Licenses,
              this.dashboard.data[year].monthly_report[3].April.Licenses,
              this.dashboard.data[year].monthly_report[4].May.Licenses,
              this.dashboard.data[year].monthly_report[5].June.Licenses,
              this.dashboard.data[year].monthly_report[6].July.Licenses,
              this.dashboard.data[year].monthly_report[7].August.Licenses,
              this.dashboard.data[year].monthly_report[8].September.Licenses,
              this.dashboard.data[year].monthly_report[9].October.Licenses,
              this.dashboard.data[year].monthly_report[10].November.Licenses,
              this.dashboard.data[year].monthly_report[11].December.Licenses,
              /!*this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),*!/
            ],
          },*/
        ],
      };
    },
    fillAvailabilityPermisionsChart(year) {
      //let numPermisos = 0;
      /*this.ticketsLineChartdatacollection.datasets[0].data.forEach(num => {
        numPermisos += num;
      });*/
      let numPermisos = 
              this.dashboard.data[year].monthly_report[0].January.Licenses+
              this.dashboard.data[year].monthly_report[1].February.Licenses+
              this.dashboard.data[year].monthly_report[2].March.Licenses+
              this.dashboard.data[year].monthly_report[3].April.Licenses+
              this.dashboard.data[year].monthly_report[4].May.Licenses+
              this.dashboard.data[year].monthly_report[5].June.Licenses+
              this.dashboard.data[year].monthly_report[6].July.Licenses+
              this.dashboard.data[year].monthly_report[7].August.Licenses+
              this.dashboard.data[year].monthly_report[8].September.Licenses+
              this.dashboard.data[year].monthly_report[9].October.Licenses+
              this.dashboard.data[year].monthly_report[10].November.Licenses+
              this.dashboard.data[year].monthly_report[11].December.Licenses;
      
      //alert(numPermisos);
      
      this.availabilityPermisionsChartdatacollection = {
        datasets: [
          {
            backgroundColor: ["#459BFF", "#1719DA"],
            data: [
              numPermisos, 
              this.dashboard.data[year].available_licenses - numPermisos
              ],
          },
        ],

        labels: ["Utilizados", "Disponibles"],
      };
    },
    fillAvailabilityTicketsChart(year) {
      
      let numTickets = 
      this.dashboard.data[year].monthly_report[0].January.Tickets+
      this.dashboard.data[year].monthly_report[1].February.Tickets+
      this.dashboard.data[year].monthly_report[2].March.Tickets+
      this.dashboard.data[year].monthly_report[3].April.Tickets+
      this.dashboard.data[year].monthly_report[4].May.Tickets+
      this.dashboard.data[year].monthly_report[5].June.Tickets+
      this.dashboard.data[year].monthly_report[6].July.Tickets+
      this.dashboard.data[year].monthly_report[7].August.Tickets+
      this.dashboard.data[year].monthly_report[8].September.Tickets+
      this.dashboard.data[year].monthly_report[9].October.Tickets+
      this.dashboard.data[year].monthly_report[10].November.Tickets+
      this.dashboard.data[year].monthly_report[11].December.Tickets;

      this.availabilityTicketsChartdatacollection = {
        datasets: [
          {
            backgroundColor: ["#459BFF", "#1719DA"],
            data: [
              numTickets, 
              this.dashboard.data[year].available_tickets - numTickets
              ],
          },
        ],

        labels: ["Utilizados", "Disponibles"],
      };
    },
    fillAvailabilityViaticsChart(year) {
      
      let numTickets = 
      this.dashboard.data[year].monthly_report[0].January.Tickets+
      this.dashboard.data[year].monthly_report[1].February.Tickets+
      this.dashboard.data[year].monthly_report[2].March.Tickets+
      this.dashboard.data[year].monthly_report[3].April.Tickets+
      this.dashboard.data[year].monthly_report[4].May.Tickets+
      this.dashboard.data[year].monthly_report[5].June.Tickets+
      this.dashboard.data[year].monthly_report[6].July.Tickets+
      this.dashboard.data[year].monthly_report[7].August.Tickets+
      this.dashboard.data[year].monthly_report[8].September.Tickets+
      this.dashboard.data[year].monthly_report[9].October.Tickets+
      this.dashboard.data[year].monthly_report[10].November.Tickets+
      this.dashboard.data[year].monthly_report[11].December.Tickets;

      this.availabilityViaticsChartdatacollection = {
        datasets: [
          {
            backgroundColor: ["#4F656E", "#8196AA"],
            data: [
              numTickets, 
              this.dashboard.data[year].available_tickets - numTickets
              ],
          },
        ],

        labels: ["Utilizados", "Disponibles"],
      };
    },

    findFilterBar(){
      let data = [];
      data[0] = this.yearSel2;
      data[1] = this.societySelect;
      data[2] = this.sitesSelect;
      this.actGetDashboardBar(data).then(() =>{
        this.findItemBar(this.item);      
      });
    },
        
    findItemBar(e){
      let labels = [];
      let data = [];

      for(let anno in this.dashboardBar.data){
        for(let i=0; i<this.dashboardBar.data[anno].length; i++){
          let nameTmp = this.dashboardBar.data[anno][i].name.replace('SINDICALIZADOS','');          
          let name = nameTmp.replace('Sindicato','');
          labels.push(this.stringConvert(name));
          if(e == 'Permisos'){
            data.push(this.dashboardBar.data[anno][i].licenses_days);
          }
          if(e == 'TiquetesNacionales'){
            data.push(this.dashboardBar.data[anno][i].national_tickets);
          }
          if(e == 'TiquetesInternacionales'){
            data.push(this.dashboardBar.data[anno][i].international_tickets);
          }
          if(e == 'Viaticos'){
            data.push(this.dashboardBar.data[anno][i].viatics);
          }
        }
      }

      this.chartData = {
      labels: labels,
          datasets: [{
            label: e,
            borderWidth: 1,
            backgroundColor: [
              'rgba(255, 99, 132, 0.2)',
              'rgba(54, 162, 235, 0.2)',
              'rgba(255, 206, 86, 0.2)',
              'rgba(75, 192, 192, 0.2)',
              'rgba(153, 102, 255, 0.2)',
              'rgba(255, 159, 64, 0.2)',
              'rgba(255, 99, 132, 0.2)',
              'rgba(54, 162, 235, 0.2)',
              'rgba(255, 206, 86, 0.2)',
            ],
            borderColor: [
              'rgba(255,99,132,1)',
              'rgba(54, 162, 235, 1)',
              'rgba(255, 206, 86, 1)',
              'rgba(75, 192, 192, 1)',
              'rgba(153, 102, 255, 1)',
              'rgba(255, 159, 64, 1)',
              'rgba(255,99,132,1)',
              'rgba(54, 162, 235, 1)',
              'rgba(255, 206, 86, 1)',
            ],
            pointBorderColor: '#2554FF',
            data: data
          }]
      }      
    },

    stringConvert(str){
      return str.toLowerCase()
            .trim()
            .split(' ')
            .map( v => v[0].toUpperCase() + v.substr(1) )
            .join(' ');  
    },

    getRandomInt() {
      return Math.floor(Math.random() * (50 - 5 + 1)) + 5;
    },

  },
};
</script>

<style lang="scss">
#page-dashboard {

  .cont-title {
    margin-top: 5px;
    h3 {
      color: #1c3a4e;
      font-size: 12px;
      line-height: 18px;

      @media (min-width: 768px) {
        font-size: 16px;
        line-height: 20px;
        font-weight: 600;
      }
    }

    .icon {
      color: #1c3a4e;
      font-size: 18px;

      @media (min-width: 768px) {
        font-size: 22px;
      }
    }
  }
  .dashboard-permissions{
    width: 300px;
    margin: 0 auto;
    position: relative;
  }
  .title-chart-multi{
    font-size: 19px;
    font-weight: 600;
  }
  .border-column{
    border-bottom: 1px solid #e9e9e9;
    @media (min-width: 768px) {
      border-right: 1px solid #e9e9e9;
    }
  }
  .cont-chart {
    padding: 20px 20px 30px 20px;
    .chart-select {
      border: 0 none;
      color: #303030;
      font-weight: 500;
      outline: none;

      &:focus {
        outline: none;
      }
    }
  }

  .cont-doughnut-chart {
    .cont-txt {
      color: #303030;
      width: 126px;
      height: 120px;
      top: calc(50% - 60px);
      left: calc(50% - 63px);

      .title {
        font-size: 14px;
        margin-bottom: 0;
      }
      .number {
        font-size: 40px;
        line-height: 40px;
        font-weight: bold;
        margin-bottom: 0;
        padding: 10px 0;
      }

      .cont-desc {
        font-size: 12px;
        p {
          margin-bottom: 0;
        }
      }
    }
  }

  .cont-permisions {
    color: #303030;
    .number {
      font-size: 28px;
      font-weight: bold;

      @media (min-width: 768px) {
        font-size: 48px;
      }
    }
    .txt {
      font-size: 14px;
      line-height: 16px;

      @media (min-width: 768px) {
        font-size: 16px;
        line-height: 18px;
      }
    }
  }
  .info-user {
    display: flex;
    flex-direction: row;
    gap: 20px;
    p {
      font-style: normal;
      font-weight: 700;
      font-size: 20px;
      line-height: 22px;
      margin-bottom: 6px;
    }
  }
}
</style>