<template>
  <div id="Char-Type-Abs">
    <div class="content-char-type">
      <b-row align-v="center">
        <!-- Estadisticas -->
        <b-col cols="12" sm="6">
          <div class="chart-type">
            <PieChart :chart-data="chartData" :chart-options="chartOptions" />
          </div>
        </b-col>
        <!-- end -->

        <!-- Tabla  -->
        <b-col cols="12" sm="6">
          <div v-if="dataEstadistics[0]">
            <div v-for="(item,index) in dataEstadistics"
                 :key="item.id"
                 class="col-12 p-0" >
              <div class="col-12 d-flex align-items-center my-2" >
                <h3 class="font-weight-bold m-0 mr-3">
                  40%
                </h3>
                <div
                    class="bullets m-0 mr-3"
                    :style="`background-color:${stadisticsColors[index]}`">
                </div>
                <p class="m-0">GA Incapacidad General Ambulatoria</p>
              </div>
            </div>
          </div>
          <div v-else>
            <p>
              No hay registro de información
            </p>
          </div>
        </b-col>
      </b-row>
    </div>
  </div>
</template>

<script>
import PieChart from "@/components/charts/PieChartDetail.js";
export default {
  props: {
    totalAbsenteeism:{},
    time:{},
  },
  components: {
    PieChart,
  },
  data() {
    return {
      stadisticsColors:[
        "#000186",
        "#C9CAFF",
        "#4E50F3",
        "#5D5FEF",
        "#53BE6B",
        "#8D00A5",
        "#B039CE",
        "#3713C7",
        "#0075FF",
        "#004BD1",
        "#59A5FF",
        "#1719DA"
      ],
      dataEstadistics:[
        "GA Incapacidad General Ambulatoria",
        "PG Prórroga Incapacidad General Ambulatoria",
        "IT Incapacidad Accidente de Trabajo",
        "PA Prórroga Incapcidad Accidente de Trabajo",
        "LM Licencia  de Maternidad",
        "LP Licencia de Paternidad",
        "Licencia Paternidad Empresa",
        "EP Incapacidad Enfermedad Profesional",
        "Incapacidad Inicial",
        "Incapacidad Prórroga",
      ],
      chartData: {
        labels:[
          "GA Incapacidad General Ambulatoria",
          "PG Prórroga Incapacidad General Ambulatoria",
          "IT Incapacidad Accidente de Trabajo",
          "PA Prórroga Incapcidad Accidente de Trabajo",
          "LM Licencia  de Maternidad",
          "LP Licencia de Paternidad",
          "Licencia Paternidad Empresa",
          "EP Incapacidad Enfermedad Profesional",
          "Incapacidad Inicial",
          "Incapacidad Prórroga",
        ],
        datasets: [
          {
            backgroundColor:[
              "#C9CAFF",
              "#4E50F3",
              "#5D5FEF",
              "#53BE6B",
              "#8D00A5",
              "#B039CE",
              "#3713C7",
              "#0075FF",
              "#004BD1",
              "#59A5FF",
            ],
            data: [40, 20, 80, 10, 40, 20, 80, 10, 40, 20]
          }
        ]
      },
      chartOptions: {
        responsive: true,
        maintainAspectRatio: false
      }
    }
  },
}
</script>

<style lang="scss">
#absenteeismIndex{
  .chart-type{
    width: 70%;
    margin: 0 auto;
    padding: 30px;
  }
  .chartjs-render-monitor {
    width: 100% !important;
    height: 100% !important;
  }
  .bullets{
    height:15px;
    width:15px;
    border-radius: 50px;
  }
  .tabs{
    margin-top: 1rem;
    margin-bottom: 1rem;
    .nav-tabs{
      border: 1px solid #C9CAFF !important;
      border-radius: 48px;
      padding: 3px;
      display: inline-flex;
    }
    .nav-link{
      line-height: 1.2;
    }
    .nav-link.active{
      background: #5D5FEF;
      border-radius: 20px;
      color: #FFFFFF !important;
    }
    .nav-link:hover{
      border: none;
    }
  }
}
</style>