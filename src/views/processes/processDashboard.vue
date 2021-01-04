<template>
  <div class="d-flex" id="page-dashboard">
    <MainBarMenu />
    <div class="layout-content container-fluid">
      <HeadingUser title="Dashboard" />
      <div class="row mt-3 mt-md-5">
        <div class="col-12 mb-3 mb-md-5">
          <div class="cont-title d-flex align-items-center mb-4">
            <span class="icon icon-wait-clock mr-3"></span>
            <h3 class="mb-0">Uso de permisos y tiquetes en el tiempo</h3>
          </div>
          <!-- .cont-title -->
          <div class="shadow-1 cont-chart p-1 p-md-3">
            <div class="w-100 d-flex justify-content-end">
              
              <select 
                v-model="penaltySel"
                @change="updataDataProcesses()"
                class="chart-select"
                >
                  <option value="">--Filtrar Sanción--</option>
                  <option v-for="item in penalties" :key="item.id" :value="item.id">
                    {{ item.name }}
                  </option>
              </select>
              <select 
                v-model="prioritySel"
                @change="updataDataProcesses()"
                class="chart-select"
                >
                  <option value="">--Filtrar Categoría--</option>
                  <option value="11">Baja</option>
                  <option value="12">Media</option>
                  <option value="13">Alta</option>
              </select>
              <select 
                v-model="appealSel"
                @change="updataDataProcesses()"
                class="chart-select"
                >
                  <option value="">--Filtrar Apelación--</option>
                  <option value="1">Con apelación</option>
                  <option value="0">Sin apelación</option>
              </select>
              <select 
                v-model="reviewSel"
                @change="updataDataProcesses()"
                class="chart-select"
                >
                  <option value="">--Filtrar Revisión--</option>
                  <option value="1">Con revisión</option>
                  <option value="0">Sin revisión</option>
              </select>
            </div>
            <div class="w-100 d-flex justify-content-end">
              <select 
                v-model="yearSel"
                @change="updataDataProcesses()"
                class="chart-select">
                  <option :value="this.year">Año {{this.year}}</option>
                  <option :value="this.year-1">Año {{this.year-1}}</option>
                  <option :value="this.year-2">Año {{this.year-2}}</option>
              </select>
              <select 
                v-model="societySel"
                @change="updataDataProcesses()"
                class="chart-select"
                >
                  <option value="">--Filtrar Sociedad--</option>
                  <option v-for="item in societies" :key="item.id" :value="item.id">
                    {{ item.name }}
                  </option>
              </select>
              <select 
                v-model="siteSel"
                @change="updataDataProcesses()"
                class="chart-select"
                >
                  <option value="">--Filtrar Site--</option>
                  <option v-for="item in sites" :key="item.id" :value="item.id">
                    {{ item.name }}
                  </option>
              </select>
            </div>
            <time-tickets-chart v-if="refresh"
              :chart-data="processLineChartdatacollection"
              :options="processLineChartOptions"
            />
          </div>
          <!-- .cont-chart -->
        </div>
        <!-- .col -->
        <div class="col-12 col-md-6">
          <div class="cont-title d-flex align-items-center mb-4">
            <span class="icon icon-check-calendar mr-3"></span>
            <h3 class="mb-0">Disponibilidad de permisos</h3>
          </div>
          <!-- .cont-title -->
          <div class="shadow-1 py-1 py-md-3 px-2 px-md-5 position-relative cont-doughnut-chart">
            <!-- <availability-permissions-chart
              :chart-data="availabilityPermisionsChartdatacollection"
              :options="availabilityPermisionChartOptions"
            /> -->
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
        <div class="col-12 col-md-6 mt-4 mt-md-0">
          <div class="cont-title d-flex align-items-center mb-4">
            <span class="icon icon-airplane mr-3"></span>
            <h3 class="mb-0">Disponibilidad de tiquetes</h3>
          </div>
          <!-- .cont-title -->
          <div class="shadow-1 py-1 py-md-3 px-2 px-md-5 position-relative cont-doughnut-chart">
            <!-- <availability-permissions-chart
              :chart-data="availabilityTicketsChartdatacollection"
              :options="availabilityTicketsChartOptions"
            /> -->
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
        <div class="col-12 mt-5">
          <div class="cont-title d-flex align-items-center mb-4">
            <span class="icon icon-check-calendar mr-3"></span>
            <h3 class="mb-0">Uso de permisos</h3>
          </div>
          <div class="shadow-1 p-3 cont-permisions">
            <div class="row">
              <div class="col-12 col-md-6">
                <div class="d-flex align-items-center">
                  <p class="number mr-3 mr-md-4 mb-0">{{this.halfLicenses}}</p>
                  <p
                    class="txt mb-0"
                  >Permisos solicitados con anticipación contabilizados como 1/2 permiso.</p>
                </div>
              </div>
              <!-- .col -->
              <div class="col-12 col-md-6">
                <div class="d-flex align-items-center">
                  <p class="number mr-3 mr-md-4 mb-0">3:1</p>
                  <p
                    class="txt mb-0"
                  >Es la relación Permisos: Tiquetes Por cada 3 permisos solicitados, 1 requiere tiquete</p>
                </div>
              </div>
              <!-- .col -->
            </div>
            <!-- .row -->
          </div>
        </div>
        <!-- .col -->
      </div>
      <!-- .row -->
      <div class="mb-menu"></div>
    </div>
    <!-- .layout-content -->
  </div>
  <!-- #page-dashboard -->
</template>

<script>
import { mapActions, mapMutations, mapState } from "vuex";
import serverConfig from "./../../services/config";
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";

import TimeTicketsChart from "@/components/charts/TimeTicketsChart.js";
// import AvailabilityPermissionsChart from "@/components/charts/AvailabilityPermissionsChart.js";

export default {
  name: "Dashboard",
  components: {
    MainBarMenu,
    HeadingUser,
    TimeTicketsChart,
    // AvailabilityPermissionsChart,
  },
  data() {
    return {

      available_tickets:[],
      availabilityTicketsChartdatacollection: null,
      halfLicenses: null,
      available_licenses: null,
      availabilityTicketsChartOptions: null,

      serverPath: serverConfig.permisosURL,

      societySel: "",
      siteSel: "",
      penaltySel: "",
      prioritySel: "",
      appealSel: "",
      reviewSel: "",
      
      yearSel: "",
      year: "",

      processLineChartOptions: {
        responsive: true,
        maintainAspectRatio: false,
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
    };
  },
  beforeMount() {
    this.actGetSites();
    this.actGetSocieties();
    this.actGetPenalties();

    let date = new Date();
    this.year = date.getFullYear();
    this.yearSel = this.year-1;

    this.updataDataProcesses();
  },
  computed: {    
    ...mapState("modCore", ["user"]),
    ...mapState("modProcessDashboard", [
      "sites",
      "societies",
      "processes",
      "processLineChartdatacollection",
      "refresh",
    ]),
    ...mapState("modProcessEmployee", [
      "penalties",
    ]),
  },
  methods: {
    ...mapActions("modProcessDashboard", [
      "actGetSites",
      "actGetSocieties",
      "actGetProcesses",
    ]),
    ...mapActions("modProcessEmployee", [
                                        "actGetPenalties",
                                        ]),
    ...mapMutations("modProcessDashboard", [
      "setRefresh"
    ]),
    updataDataProcesses (){
      this.setRefresh(false);
      this.actGetProcesses({
        year: this.yearSel,
        society: this.societySel,
        site: this.siteSel,
        penalty: this.penaltySel,
        priority: this.prioritySel,
        appeal: this.appealSel,
        review: this.reviewSel,
        });
    },
  },
};
</script>

<style lang="scss">
#page-dashboard {
  .cont-title {
    h3 {
      color: #1c3a4e;
      font-size: 12px;
      line-height: 18px;
      line-height: 22px;

      @media (min-width: 768px) {
        font-size: 16px;
        line-height: 20px;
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

  .cont-chart {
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
}
</style>