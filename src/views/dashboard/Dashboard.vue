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
              <select name="year" class="chart-select">
                <option value="2020">Año 2020</option>
                <option value="2019">Año 2019</option>
                <option value="2018">Año 2018</option>
              </select>
            </div>
            <time-tickets-chart
              :chart-data="ticketsLineChartdatacollection"
              :options="ticketLineChartOptions"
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
            <availability-permissions-chart
              :chart-data="availabilityPermisionsChartdatacollection"
              :options="availabilityPermisionChartOptions"
            />
            <div class="cont-txt position-absolute text-center">
              <p class="title">Total de permisos</p>
              <p class="number">999</p>
              <div class="cont-desc">
                <p>Convención</p>
                <p>2019 - 2020</p>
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
            <availability-permissions-chart
              :chart-data="availabilityPermisionsChartdatacollection"
              :options="availabilityPermisionChartOptions"
            />
            <div class="cont-txt position-absolute text-center">
              <p class="title">Total de permisos</p>
              <p class="number">999</p>
              <div class="cont-desc">
                <p>Convención</p>
                <p>2019 - 2020</p>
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
                  <p class="number mr-3 mr-md-4 mb-0">85</p>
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
                  >Es la relación Permisos:Tiquetes Por cada 3 permisos solicitados, 1 requiere tiquete</p>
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
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";

import TimeTicketsChart from "@/components/charts/TimeTicketsChart.js";
import AvailabilityPermissionsChart from "@/components/charts/AvailabilityPermissionsChart.js";

export default {
  name: "Dashboard",
  components: {
    MainBarMenu,
    HeadingUser,
    TimeTicketsChart,
    AvailabilityPermissionsChart,
  },
  data() {
    return {
      ticketsLineChartdatacollection: {},
      ticketLineChartOptions: {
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
      availabilityPermisionsChartdatacollection: {},
      availabilityPermisionChartOptions: {
        responsive: true,
        maintainAspectRatio: false,
        cutoutPercentage: 80,
        legend: {
          display: false,
        },
      },
    };
  },
  mounted() {
    this.fillTicketsLineChartData();
    this.fillAvailabilityPermisionsChart();
  },
  methods: {
    fillTicketsLineChartData() {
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
            label: "Tiquetes",
            backgroundColor: "#4F656E",
            borderColor: "#4F656E",
            fill: true,
            data: [
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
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
          },
          {
            label: "Permisos",
            backgroundColor: "#8196AA",
            borderColor: "#8196AA",
            data: [
              this.getRandomInt(),
              this.getRandomInt(),
              this.getRandomInt(),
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
          },
        ],
      };
    },
    fillAvailabilityPermisionsChart() {
      this.availabilityPermisionsChartdatacollection = {
        datasets: [
          {
            backgroundColor: ["#4F656E", "#8196AA"],
            data: [10, 20],
          },
        ],

        labels: ["Utilizados", "Disponibles"],
      };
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