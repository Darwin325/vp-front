<template>
  <div id="sve" class="d-flex">
    <MainBarMenuV2 />
    <div class="header-top">
      <div class="container-fluid">
        <HeadingUser />
      </div>
    </div>
    <div class="layout-content container-fluid mt-5">
      <div class="row p-2 mx-auto">
        <div class="col-12 content-title-page">
          <h1>Gestión de la Información Registro de diagnóstico</h1>
          <h2>Nacional</h2>
        </div>
        <div class="col-12 mt-4 mb-4">
          <FilterComponent :optionsSVE="optionsSVE" />
        </div>
        <div class="col-12 mt-5">
          <div class="row">
            <div class="col-8">
              <apexchart
                type="bar"
                height="350"
                :options="chartOptions3"
                :series="series3"
              ></apexchart>
            </div>
            <div class="col-4">
              <div class="d-flex flex-column">
                <div class="d-flex justify-content-between mb-2">
                  <strong>Población total:</strong> 1500 personas
                </div>
                <div class="d-flex justify-content-between mb-2">
                  <strong>Total Enfermedad Laboral:</strong> 600 personas
                </div>
                <div class="d-flex justify-content-between mb-2">
                  <strong>Total Enfermedad Común:</strong> 500 personas
                </div>
                <div class="d-flex justify-content-between mb-2">
                  <strong>Total Accidente Labora:</strong> 10000 personas
                </div>
              </div>
            </div>
          </div>
        </div>
        <hr class="hr-filter-info" />
        <div class="col-12 mt-4">
          <div class="row">
            <div class="col-8">
              <apexchart
                type="line"
                height="350"
                :options="chartOptions"
                :series="series2"
              ></apexchart>
            </div>
            <div class="col-4">
              <div class="d-flex flex-column">
                <div class="d-flex justify-content-between mb-2">
                  <strong>Prevalencia a nivel nacional:</strong> 24%
                </div>
                <div class="d-flex justify-content-between mb-2">
                  <strong
                    >Incidencia casos nuevo de acuerdo al periodo de
                    tiempo:</strong
                  >
                </div>
              </div>
            </div>
          </div>
        </div>
        <hr class="hr-filter-info" />
        <div class="col-12 mt-4">
          <apexchart
            type="bar"
            height="350"
            :options="options"
            :series="series"
          ></apexchart>
        </div>
        <hr class="hr-filter-info" />
        <div class="col-12 mt-4">
          <div class="row">
            <div class="col-6">
              <apexchart
                type="pie"
                width="450"
                :options="chartOptions4"
                :series="series4"
              ></apexchart>
            </div>
            <div class="col-6">
              <apexchart
                type="pie"
                width="450"
                :options="chartOptions6"
                :series="series6"
              ></apexchart>
            </div>
          </div>
        </div>
        <hr class="hr-filter-info" />
        <div class="col-12 mt-4 mb-5">
          <div class="row">
            <div class="col-6">
              <apexchart
                type="bar"
                height="350"
                :options="options5"
                :series="series5"
              ></apexchart>
            </div>

            <div class="col-6">
              <p>
                Actualmente, tienes 100 enfermedades registradas en tu
                ubicación:
              </p>
              <ul style="list-style: disc">
                <li>50 (50%) han sido investigadas.</li>
                <li>20 cuentan con notificación a la EPS.</li>
                <li>10 tienen el FUREL cargado.</li>
                <li>20 han sido notificadas al Ministerio.</li>
                <li>
                  30 han alcanzado la notificación a la EPS para seguimiento.
                </li>
                <li>
                  Un total de 30 casos han logrado una mejoría médica máxima.
                </li>
              </ul>
              <p>
                Estos indicadores reflejan el progreso en el manejo de las
                enfermedades y permiten identificar áreas de mejora en el
                proceso de gestión de salud.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";
import FilterComponent from "./components/graficFilter/FilterComponent.vue";
import { mapState, mapActions } from "vuex";
export default {
  components: {
    MainBarMenuV2,
    HeadingUser,
    FilterComponent,
  },
  data() {
    return {
      optionsSVE: [],
      options: {
        chart: {
          toolbar: {
            show: false,
          },
        },
        title: {
          text: "Rating Diagnóstico",
        },
        xaxis: {
          categories: ["Diagnostico 1", "Diagnostico 2", "Diagnostico 3", "Diagnostico 4", "Diagnostico 5", "Diagnostico 6", "Diagnostico 7", "Diagnostico 8", "Diagnostico 9", "Diagnostico 10", "Diagnostico 11", "Diagnostico 12", "Diagnostico 13", "Diagnostico 14", "Diagnostico 15"],
        },
      },
      series: [
        {
          name: "",
          data: [30, 40, 45, 50, 49, 60, 70, 91, 125, 30, 40, 45, 50, 49, 60],
        },
      ],
      series2: [
        {
          name: "Personas",
          type: "column",
          data: [440, 505, 414, 671, 227, 413, 201, 352, 752, 320, 257, 160],
        },
        {
          name: "Enfermedad laboral",
          type: "line",
          data: [23, 42, 35, 27, 43, 22, 17, 31, 22, 22, 12, 16],
        },
      ],
      chartOptions: {
        chart: {
          height: 350,
          type: "line",
          toolbar: {
            show: false,
          },
        },
        stroke: {
          width: [0, 4],
        },
        title: {
          text: "Prevalencia",
        },
        dataLabels: {
          enabled: true,
          enabledOnSeries: [1],
        },
        labels: [
          "01 Jan 2001",
          "02 Jan 2001",
          "03 Jan 2001",
          "04 Jan 2001",
          "05 Jan 2001",
          "06 Jan 2001",
          "07 Jan 2001",
          "08 Jan 2001",
          "09 Jan 2001",
          "10 Jan 2001",
          "11 Jan 2001",
          "12 Jan 2001",
        ],
        yaxis: [
          {
            title: {
              text: "Personas",
            },
          },
          {
            opposite: true,
            title: {
              text: "Enfermedad laboral",
            },
          },
        ],
      },
      series3: [
        {
          name: "Sanos",
          data: [44, 55, 41, 67, 22, 43],
        },
        {
          name: "Enfermedad laboral",
          data: [13, 23, 20, 8, 13, 27],
        },
        {
          name: "Enfermedad común",
          data: [11, 17, 15, 15, 21, 14],
        },
        {
          name: "Accidente laboral",
          data: [21, 7, 25, 13, 22, 8],
        },
      ],
      chartOptions3: {
        chart: {
          type: "bar",
          height: 350,
          stacked: true,
          toolbar: {
            show: false,
          },
          zoom: {
            enabled: false,
          },
        },
        plotOptions: {
          bar: {
            horizontal: false,
            borderRadius: 10,
            borderRadiusApplication: "end", // 'around', 'end'
            borderRadiusWhenStacked: "last", // 'all', 'last'
            dataLabels: {
              total: {
                enabled: true,
                style: {
                  fontSize: "13px",
                  fontWeight: 900,
                },
              },
            },
          },
        },
        xaxis: {
          type: "datetime",
          categories: [
            "01/01/2011 GMT",
            "01/02/2011 GMT",
            "01/03/2011 GMT",
            "01/04/2011 GMT",
            "01/05/2011 GMT",
            "01/06/2011 GMT",
          ],
        },
        legend: {
          position: "right",
          offsetY: 40,
        },
        fill: {
          opacity: 1,
        },
      },
      series4: [44, 55, 13, 43],
      chartOptions4: {
        chart: {
          width: 380,
          type: "pie",
        },
        title: {
          text: "Tipo de siniestro",
        },
        labels: [
          "Enfermedad Común",
          "Enfermedad Laboral",
          "Accidente Laboral",
          "Accidente Común ",
        ],
      },
      chartOptions6: {
        chart: {
          width: 380,
          type: "pie",
        },
        title: {
          text: "Estado",
        },
        labels: ["Calificada / En firme", "Controversia", "En Estudio"],
      },
      series6: [55, 13, 43],
      options5: {
        chart: {
          toolbar: {
            show: false,
          },
        },
        title: {
          text: "",
        },
        xaxis: {
          categories: ["Mejoría Médica Máxima", "Investigadas", "Notificación a EPS", "Notificación al Ministerio", "Furel cargado"],
        },
      },
      series5: [
        {
          name: "",
          data: [50, 30, 40, 17, 15],
        },
      ],
    };
  },
  computed: {
    ...mapState("modSVE", ["sveList"]),
  },
  methods: {
    ...mapActions("modSVE", ["actGetSVElist"]),
    listSVE() {
      this.actGetSVElist().then(() => {
        this.sveList.map((x) => {
          this.optionsSVE.push({
            id: x.id,
            name: x.name,
          });
        });
      });
    },
  },
  mounted() {
    const me = this;
    me.listSVE();
  },
};
</script>

<style lang="scss" scoped>
.content-title-page {
  margin-top: 40px;
}
.content-title-page h1 {
  font-weight: 700;
  font-size: 26px;
  color: #37474f;
}
.content-title-page h2 {
  font-weight: 500;
  font-size: 21px;
  color: #78909c;
  padding-left: 20px;
}
.hr-filter-info {
  border-bottom: 1px solid #d8d8d8;
  width: 100%;
  margin-top: 20px;
  margin-bottom: 20px;
}
</style>
