<template>
  <div id="page-tips-pint-sale" class="d-flex">
    <MainBarMenuV2 />
    <div class="layout-content container-fluid">
      <HeadingUser />
      <div class="page-tips-pint-sale py-3">
        <div class="content-loader" v-if="loading">
          <div id="loader"></div>
        </div>
        <div class="container">
          <div class="row">
            <div class="col-md-12">
              <h2 class="mb-4 ml-4 text-uppercase">
                <b v-if="this.$route.params.id == 1">Reportes PUB BBC</b>
                <b v-if="this.$route.params.id == 3"
                  >Historial de reportes - Bodegas BBC
                  <b v-if="this.$route.params.zona != null">
                    {{ " - Zona " + this.$route.params.zona }}
                  </b>
                </b>
              </h2>
              <!--<h4>Selecciona la línea de negocio que quieres consultar</h4>-->
            </div>
            <div class="col-md-8 mb-4 mt-4">
              <div class="row">
                <div v-if="this.$route.params.id == 3" class="col-md-6 mt-4">
                  <b-form-select v-model="selectedZone" :options="zones">
                    <template #first>
                      <b-form-select-option :value="null"
                        >- Por favor seleccione la zona -</b-form-select-option
                      >
                    </template>
                  </b-form-select>
                </div>                
                <!--div class="col-md-6">
                  <div class="input-group text-buscar mt-4 mb-4">
                    <input
                      type="search"
                      placeholder="Buscar punto de venta"
                      aria-label="Aún no has buscado ningún empleado"
                      autocomplete="off"
                      class="form-control"
                      v-model="filter"
                      @keydown="startTipyng()"
                      @keyup="finishTipyng()"
                    />
                    <div class="input-group-prepend">
                      <span class="icon icon-search1"></span>
                    </div>
                  </div>
                </div>

                <div class="col-md-6 mt-4" v-if="this.$route.params.id == 3 || this.$route.params.id == 1">
                  <vue-monthly-picker
                    v-model="selectedMonth"
                    dateFormat="MMMM  YYYY"
                    :max="this.$moment()"
                    :monthLabels="monthLabels"
                    alignment="center"
                    placeHolder="Búsqueda por mes"
                  ></vue-monthly-picker>
                </div>

                <!-- Zona -->
                <div
                  class="col-md-12"
                  v-if="
                    this.$route.params.id == 3 &&
                    this.$route.params.zona == undefined
                  "
                >
                  <div class="ml-4 mt-2 mb-1 mr-1">
                    <datatable
                      :columns="datatableZona.columns"
                      :data="datatableZona.rows"
                      :per-page="datatableZona.perPage"
                      :page="datatableZona.page"
                      class="table table-hover table-borderless rounded-circle"
                    >
                      <template scope="{ row, columns }">
                        <tr
                          :class="[row.selected ? 'selection-table' : '']"
                          @click="selectRowFindZona(row)"
                          @dblclick="selectRowZona(row)"
                        >
                          <template>
                            <datatable-cell
                              v-for="(column, j) in columns"
                              :key="j"
                              :column="column"
                              :row="row"
                              class="cell-border"
                            >
                            </datatable-cell>
                          </template>
                        </tr>
                      </template>
                    </datatable>
                    <div
                      class="
                        col-12
                        cont-pagination
                        my-5
                        d-flex
                        justify-content-center
                      "
                    ></div>
                  </div>
                </div>

                <!-- Punto de venta -->
                <div
                  class="col-md-12"
                  v-if="
                    this.$route.params.id == 1 ||
                    this.$route.params.zona != undefined
                  "
                >
                  <div class="ml-4 mt-2 mb-1 mr-1">
                    <datatable
                      :columns="datatableDP.columns"
                      :data="datatableDP.rows"
                      :per-page="datatableDP.perPage"
                      :page="datatableDP.page"
                      class="table table-hover table-borderless "
                    >
                      <template scope="{ row, columns }">
                        <tr
                          :class="[row.selected ? 'selection-table' : '']"
                          @click="selectRowFind(row)"
                          @dblclick="selectRow(row)"
                        >
                          <template>
                            <datatable-cell
                              v-for="(column, j) in columns"
                              :key="j"
                              :column="column"
                              :row="row"
                              class="cell-border"
                            >
                            </datatable-cell>
                          </template>
                        </tr>
                      </template>
                    </datatable>
                    <div
                      class="
                        col-12
                        cont-pagination
                        my-5
                        d-flex
                        justify-content-center
                      "
                    >
                      <Pagination
                        :data="listpointsales.data"
                        :limit="10"
                        @pagination-change-page="getFilterDp"
                      ></Pagination>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-4 mt-4">
              <ProfitsMonth />
            </div>
          </div>
          <!-- .row -->
        </div>
        <!-- .layout-content -->
      </div>
    </div>
  </div>

  <!-- #page-tips-pint-sale -->
</template>

<script>
import HeadingUser from "@/components/user/HeadingUser.vue";
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import ProfitsMonth from "@/components/profits/ProfitsMonth.vue";
import Pagination from "laravel-vue-pagination";
import { mapActions, mapState } from "vuex";
import serverConfig from "../../services/config";

export default {
  name: "reporttipslinedeal",
  components: {
    MainBarMenuV2,
    ProfitsMonth,
    HeadingUser,
    Pagination,
  },
  data() {
    return {
      selectedMonth: null,
      selectedZone: null,
      monthLabels: [
        "Ene",
        "Feb",
        "Mar",
        "Abr",
        "May",
        "Jun",
        "Jul",
        "Ago",
        "Sep",
        "Oct",
        "Nov",
        "Dic",
      ],
      pro_line_deal_id: 1,
      searchTips: [],
      runtime: null,
      selected: null,
      text: "",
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
      filter: "",
      datatableDP: {
        total: 18,
        filter: "",
        perPage: 9,
        last_page: 2,
        page: 1,
        columns: [
          {
            label: "Puntos de venta",
            field: "name",
            align: "left",
            headerClass: "text-left",
          },
          {
            label: "Propinas hasta la fecha",
            field: "close_value",
            align: "right",
            headerClass: "text-right",
            representedAs: function (row) {
              let val =
                row.close_value == undefined
                  ? 0
                  : row.close_value == null
                  ? 0
                  : row.close_value;
              val = (val / 1).toFixed(2).replace(".", ",");
              val = val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
              return " $ " + val;
            },
          },
        ],
        rows: [],
      },

      datatableZona: {
        total: 18,
        filter: "",
        perPage: 9,
        last_page: 2,
        page: 1,
        columns: [
          {
            label: "Zona",
            field: "name",
            align: "left",
            headerClass: "text-left",
          },
          {
            label: "Propinas hasta la fecha",
            field: "point_sale_suma",
            align: "right",
            headerClass: "text-right",
            representedAs: function (row) {
              let val =
                row.point_sale_suma == undefined
                  ? 0
                  : row.point_sale_suma == null
                  ? 0
                  : row.point_sale_suma;
              val = (val / 1).toFixed(2).replace(".", ",");
              val = val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
              return " $ " + val;
            },
          },
        ],
        rows: [],
      },
    };
  },

  watch: {
    selectedZone: function (a) {
      if (this.$route.params.id == 3 && this.$route.params.zona == undefined) {
        this.getFilterZones();
      } else {
        this.$router.push({path: "/reporttipslinedeal/" + this.$route.params.id + "/" + a,});
        this.getFilterDp();
      }
    },

    selectedMonth: function () {
      if (this.$route.params.id == 3 && this.$route.params.zona == undefined) {
        this.getFilterZones();
      } else {
        this.getFilterDp();
      }
    },

    filter: function (a) {
      if (a == "") {
        this.getFilterDp();
      }
    },
  },

  beforeMount() {
    // Inicializar el tipo de linea de negocio
    this.pro_line_deal_id = this.$route.params.id;
    // Obtener listado datatable
    let datalist = {
      data: {
        pro_zone_id:
          this.$route.params.zona == undefined
            ? this.selected
            : this.$route.params.zona,
        page: this.datatableDP.page,
      },
      pro_point_sale_id: this.pro_line_deal_id,
    };

    // Validar si es bodega bbc para mostrar la tabla de las zonas.
    if (this.$route.params.id == 3) {
      if (this.$route.params.zona) {
        this.selectedZone = this.$route.params.zona;
        this.actGetPuntosVenta(datalist).then(() => {
          this.datatableDP.rows = this.listpointsales.data.data;
        });
      } else {
        this.getFilterZones();
      }
    } else {
      this.actGetPuntosVenta(datalist)
        .then(() => {
          this.datatableDP.rows = this.listpointsales.data.data;
        })
        .catch((response) => {
          if (
            this.demands.data.error != undefined &&
            this.demands.data.error.trace.function == "unauthenticated"
          ) {
            this.setUser("");
            localStorage.setItem("token", "");
            this.showModal(
              "Su sesión ha terminado o ha iniciado sesión en otro dispositivo, por favor vuelva a ingresar",
              1
            );
          } else {
            this.error.flag = true;
            this.error.class = "is-invalid";
            this.error.message =
              "No se pudo conectar al servicio: error: " + response;
          }
        });
    }

    // OBTENER LA ZONAS EN EL CASO QUE SEAN BODEGAS
    if (this.pro_line_deal_id == 3 && this.$route.params.zona == null) {
      this.actGetZonas(this.pro_line_deal_id)
        .then(() => {
          // Dibujar contenido
        })
        .catch((response) => {
          if (
            this.demands.data.error != undefined &&
            this.demands.data.error.trace.function == "unauthenticated"
          ) {
            this.setUser("");
            localStorage.setItem("token", "");
            this.showModal(
              "Su sesión ha terminado o ha iniciado sesión en otro dispositivo, por favor vuelva a ingresar",
              1
            );
          } else {
            this.error.flag = true;
            this.error.class = "is-invalid";
            this.error.message =
              "No se pudo conectar al servicio: error: " + response;
          }
        });
    }

    // setear config component
    let configTips = {
      id: this.pro_line_deal_id,
      name: "Linea de negocio ",
      title: "Ganancias del mes",
      general: " - General", // o fecha,
      nameTitle: "",
    };
    this.actSetComponentePropinas(configTips);

    // Obtener propinas por punto de venta o por zona
    let func = this.$route.params.id == 3 ? "getTipsZone" : "getTipsLineDeal";
    let data = {
      data: {
        pro_line_deal_id: this.pro_line_deal_id,
        pro_zone_id:
          this.$route.params.zona != undefined ? null : this.$route.params.zona,
      },
      func: func,
    };
    this.actGetPropinasGeneral(data)
      .then(() => {
        // Dibujar contenido
      })
      .catch((response) => {
        if (
          this.demands.data.error != undefined &&
          this.demands.data.error.trace.function == "unauthenticated"
        ) {
          this.setUser("");
          localStorage.setItem("token", "");
          this.showModal(
            "Su sesión ha terminado o ha iniciado sesión en otro dispositivo, por favor vuelva a ingresar",
            1
          );
        } else {
          this.error.flag = true;
          this.error.class = "is-invalid";
          this.error.message =
            "No se pudo conectar al servicio: error: " + response;
        }
      });
  },
  computed: {
    ...mapState("modCore", ["user", "userData"]),
    ...mapState("modTipshiftPointSale", ["turnos", "loadingH"]),

    ...mapState("modReportTips", [
      "propinasGeneral",
      "loading",
      "listpointsales",
      "listzonesales",
      "zones",
    ]),
  },

  methods: {
    ...mapActions("modRequest", ["actGetSettings"]),

    ...mapActions("modTipshiftPointSale", [
      "actGetDatatable",
      "actSavePdvEscenarios",
    ]),

    ...mapActions("modReportTips", [
      "actGetPropinasGeneral",
      "actGetPuntosVenta",
      "actGetZonasVenta",
      "actGetZonas",
      "actSetComponentePropinas",
    ]),

    selectRowFind(row) {
      // setear config component
      let configTips = {
        id: row.id,
        name: "Punto de venta ",
        title: "Ganancias del mes",
        general: " ", // o fecha,
        nameTitle: row.name,
      };
      this.actSetComponentePropinas(configTips);

      // Obtener propinas por punto de venta
      let data = {
        data: {
          pro_point_sale_id: row.id,
          monthYear: this.selectedMonth
        },
        func: "getTipsPointSale",
      };
      this.actGetPropinasGeneral(data)
        .then(() => {
          // Dibujar contenido
        })
        .catch((response) => {
          if (
            this.demands.data.error != undefined &&
            this.demands.data.error.trace.function == "unauthenticated"
          ) {
            this.setUser("");
            localStorage.setItem("token", "");
            this.showModal(
              "Su sesión ha terminado o ha iniciado sesión en otro dispositivo, por favor vuelva a ingresar",
              1
            );
          } else {
            this.error.flag = true;
            this.error.class = "is-invalid";
            this.error.message =
              "No se pudo conectar al servicio: error: " + response;
          }
        });
    },

    selectRow(row) {
      // setear config component
      let configTips = {
        id: row.id,
        name: "linea de negocio " + row.name,
        title: "Ganancias del mes",
        general: " - General", // o fecha,
        nameTitle: row.name,
      };
      this.actSetComponentePropinas(configTips);
      this.$router.push({ path: "/reporttipsdaily/" + row.id + "/" + this.$route.params.id});
    },

    selectRowFindZona(row) {
      // setear config component
      let configTips = {
        id: row.id,
        name: "Punto de venta ",
        title: "Ganancias del mes",
        general: " ", // o fecha,
        nameTitle: row.name,
      };
      this.selectedZone = this.$route.params.zona;
      this.actSetComponentePropinas(configTips);

      // Obtener propinas por punto de venta
      let data = {
        data: {
          pro_line_deal_id: this.$route.params.id,
          pro_zone_id: row.id,
        },
        func: "getTipsZone",
      };
      this.actGetPropinasGeneral(data)
        .then(() => {
          // Dibujar contenido
        })
        .catch((response) => {
          if (
            this.demands.data.error != undefined &&
            this.demands.data.error.trace.function == "unauthenticated"
          ) {
            this.setUser("");
            localStorage.setItem("token", "");
            this.showModal(
              "Su sesión ha terminado o ha iniciado sesión en otro dispositivo, por favor vuelva a ingresar",
              1
            );
          } else {
            this.error.flag = true;
            this.error.class = "is-invalid";
            this.error.message =
              "No se pudo conectar al servicio: error: " + response;
          }
        });
    },

    selectRowZona(row) {
      console.log("selectRowZona");
      // setear config component
      let configTips = {
        id: row.id,
        name: "linea de negocio " + row.name,
        title: "Ganancias del mes",
        general: " - General", // o fecha,
        nameTitle: row.name,
      };
      this.selectedZone = this.$route.params.zona;
      this.actSetComponentePropinas(configTips);

      // Obtener propinas por punto de venta
      let data = {
        data: {
          pro_line_deal_id: this.$route.params.id,
          pro_zone_id: row.id,
        },
        func: "getTipsZone",
      };
      this.actGetPropinasGeneral(data)
        .then(() => {
          // Dibujar contenido
        })
        .catch((response) => {
          if (
            this.demands.data.error != undefined &&
            this.demands.data.error.trace.function == "unauthenticated"
          ) {
            this.setUser("");
            localStorage.setItem("token", "");
            this.showModal(
              "Su sesión ha terminado o ha iniciado sesión en otro dispositivo, por favor vuelva a ingresar",
              1
            );
          } else {
            this.error.flag = true;
            this.error.class = "is-invalid";
            this.error.message =
              "No se pudo conectar al servicio: error: " + response;
          }
        });
    },

    selectRowZona(row) {
      console.log("selectRowZona");
      // setear config component
      let configTips = {
        id: row.id,
        name: "linea de negocio " + row.name,
        title: "Ganancias del mes",
        general: " - General", // o fecha,
        nameTitle: row.name,
      };
      this.actSetComponentePropinas(configTips);
      this.selectedZone = this.$route.params.zona;
      this.actualizarZona();
      this.$router.push({
        path: "/reporttipslinedeal/" + this.$route.params.id + "/" + row.id,
      });
      this.selectedZone = this.$route.params.zona;
    },

    actualizarZona() {
      let datalist = {
        data: {
          pro_zone_id:
            this.$route.params.zona == undefined
              ? this.selected
              : this.$route.params.zona,
          page: this.datatableDP.page,
        },
        pro_point_sale_id: this.pro_line_deal_id,
      };

      this.actGetPuntosVenta(datalist)
        .then(() => {
          this.datatableDP.rows = this.listpointsales.data.data;
        })
        .catch((response) => {
          if (
            this.demands.data.error != undefined &&
            this.demands.data.error.trace.function == "unauthenticated"
          ) {
            this.setUser("");
            localStorage.setItem("token", "");
            this.showModal(
              "Su sesión ha terminado o ha iniciado sesión en otro dispositivo, por favor vuelva a ingresar",
              1
            );
          } else {
            this.error.flag = true;
            this.error.class = "is-invalid";
            this.error.message =
              "No se pudo conectar al servicio: error: " + response;
          }
        });
    },

    getFilterDp(page = 1) {
      if (this.filter !== "") {
        //
      }
      // Obtener listado datatable
      let datalist = {
        data: {
          pro_zone_id: this.$route.params.zona
            ? this.$route.params.zona
            : this.selectedZone,
          page: page,
          month: this.selectedMonth,
          filter: this.filter,
        },
        pro_point_sale_id: this.pro_line_deal_id,
      };

      this.actGetPuntosVenta(datalist)
        .then(() => {
          this.datatableDP.rows = this.listpointsales.data.data;
        })
        .catch((response) => {
          if (
            this.demands.data.error != undefined &&
            this.demands.data.error.trace.function == "unauthenticated"
          ) {
            this.setUser("");
            localStorage.setItem("token", "");
            this.showModal(
              "Su sesión ha terminado o ha iniciado sesión en otro dispositivo, por favor vuelva a ingresar",
              1
            );
          } else {
            this.error.flag = true;
            this.error.class = "is-invalid";
            this.error.message =
              "No se pudo conectar al servicio: error: " + response;
          }
        });
    },

    getFilterZones(page = 1) {
      // Inicializar el tipo de linea de negocio
      this.pro_line_deal_id = this.$route.params.id;

      // Obtener listado datatable
      let datalist = {
        data: {
          pro_zone_id: this.$route.params.zona
            ? this.$route.params.zona
            : this.selectedZone,
          page: page,
          month: this.selectedMonth,
          filter: this.filter,
        },
        pro_point_sale_id: this.pro_line_deal_id,
      };

      this.actGetZonasVenta(datalist)
        .then(() => {
          this.datatableZona.rows = this.listzonesales.data.data;
        })
        .catch((response) => {
          if (
            this.demands.data.error != undefined &&
            this.demands.data.error.trace.function == "unauthenticated"
          ) {
            this.setUser("");
            localStorage.setItem("token", "");
            this.showModal(
              "Su sesión ha terminado o ha iniciado sesión en otro dispositivo, por favor vuelva a ingresar",
              1
            );
          } else {
            this.error.flag = true;
            this.error.class = "is-invalid";
            this.error.message =
              "No se pudo conectar al servicio: error: " + response;
          }
        });
    },

    startTipyng() {
      //clearTimeout(this.runTime);
    },
    finishTipyng() {
      clearTimeout(this.runTime);
      this.runTime = setTimeout(() => {
        this.getFilterDp();
      }, 1500);
    },
  },
};
</script>

<style lang="scss">
@import url("https://fonts.googleapis.com/css2?family=Open+Sans&display=swap");
.page-tips-pint-sale {
  .table tbody tr td {
    font-size: 10px;
    color: #454545;
  }

  .title-3 {
    font-size: 24px;
    font-weight: bold;
    color: #1c3a4e;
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
        background: #e9ecee;
        color: #1c3a4e;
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
    background: #99a6af;
    color: #ffffff;
    border-radius: 8px;
    height: 20px;
    font-size: 8px;
    text-align: left !important;
    padding-left: 5%;
    padding-right: 5%;
    &:hover {
      background: darken(#99a6af, 5);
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
  .mycheck {
    width: 1.3em;
    height: 1.3em;

    border-radius: 30%;
    vertical-align: middle;
    border: 1px solid #ddd;
    -webkit-appearance: none;
  }

  .mycheck:checked {
    background-color: #1c3a4e;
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
    -webkit-transition: 0.4s;
    transition: 0.4s;
  }

  .slider:before {
    position: absolute;
    content: "";
    height: 12px;
    width: 12px;
    left: 4px;
    bottom: 4px;
    background-color: #242424;
    -webkit-transition: 0.4s;
    transition: 0.4s;
  }

  input:checked + .slider {
    background-color: #779b49;
  }

  input:focus + .slider {
    box-shadow: 0 0 1px #779b49;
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

  .content-loader {
    position: fixed;
    width: 100%;
    height: 100%;
    z-index: 1071;
    background-color: #fff;
    opacity: 0.9;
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
    animation-duration: 1s;
  }

  @-webkit-keyframes animatebottom {
    from {
      bottom: -100px;
      opacity: 0;
    }
    to {
      bottom: 0px;
      opacity: 1;
    }
  }

  @keyframes animatebottom {
    from {
      bottom: -100px;
      opacity: 0;
    }
    to {
      bottom: 0;
      opacity: 1;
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

  .card-header {
    background-color: none !important;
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
    background: #e9ecee;
    color: #1c3a4e;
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
    border: 3px solid #e9ecee;
    border-color: #e9ecee;
    background: #e9ecee;
    -moz-border-radius: 6px;
    border-collapse: separate;
    border-spacing: 0px;
    padding-left: 5%;
    align-self: left;
  }
  .td1 {
    color: #1c3a4e;
    font-family: "Open Sans";
    font-weight: bold;
    font-size: 16px;
    line-height: 19px;
    padding-left: 0%;
    padding-right: 3%;
    text-align: left;
  }
  .td2 {
    background: #e9ecee;
    color: #1c3a4e;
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
    color: #1c3a4e;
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
    background: #1c3a4e;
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
    animation-duration: 1s;
  }

  @-webkit-keyframes animatebottom {
    from {
      bottom: -100px;
      opacity: 0;
    }
    to {
      bottom: 0px;
      opacity: 1;
    }
  }

  @keyframes animatebottom {
    from {
      bottom: -100px;
      opacity: 0;
    }
    to {
      bottom: 0;
      opacity: 1;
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
    background: #f5f5f5;
    /* Neutral / Gray 3 */
    border: 1px solid #dddddd;
    box-sizing: border-box;
    /* up leve */
    box-shadow: 0px 8px 8px rgba(110, 116, 134, 0.16);
    border-radius: 8px;
  }

  table {
    //border-collapse: collapse;
    border-radius: 8px !important;
  }

  thead > tr {
    flex-direction: column;
    align-items: flex-start;
    padding: 0px;
    /* Alert / Info Bg */
    background: #eef2fa;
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

  tbody > tr {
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
    border: 1px solid #aaaaaa;
    box-sizing: border-box;
    border-radius: 2px;
    background: #269887;
  }

  .selection-table {
    /* Neutral / Gray blue light */
    background: #f5f5f5;
    border-radius: 8px;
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
    color: #1c3a4e;
  }

  .text-buscar {
    background: #ffffff;
    /* Neutral / Gray 3 */
    border: 1px solid #dddddd;
    box-sizing: border-box;
    border-radius: 8px;

    .input-group-prepend {
      width: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .icon-search1 {
      color: #dadada;
    }

    .icon-search1::before {
      display: flex;
      align-items: center;
      justify-content: center;
      vertical-align: center;
    }
    input {
      height: 25px;
      border: 0px;
      margin-left: 0px;
    }

    ::placeholder {
      font-family: Open Sans;
      font-style: normal;
      font-weight: normal;
      font-size: 14px;
      color: #aaaaaa;
    }
  }
}


.buscar-empleado{
  /* Auto layout */

display: flex;
flex-direction: row;
align-items: center;
padding: 8px 12px;

position: relative;
//width: 220px !important;
height: 44px;
//left: 30px;
top: calc(50% - 44px/2);
margin-bottom: 24px;

background: #FFFFFF;
/* content/03 */

border: 1px solid #B0BEC5;
border-radius: 8px;

/* Inside auto layout */

flex: none;
order: 0;
flex-grow: 1;
margin: 16px 0px;
}
.buscar-empleado .form-control{
border:0px !important;
    font-family: Ubuntu !important;
    font-style: normal  !important;
    font-weight: normal   !important;
    font-size: 16px !important;
    line-height: 28px  !important;

}

</style>