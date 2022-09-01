<template>
  <div id="scenario" class="col-12 p-0">
    <div class="row-center">
      <div>
        <FormModal
          id="modal-create-sc"
          title="Agregar Escenario"
          @guardar="nextStep1SC('next')"
          @cancelar="$bvModal.hide('modal-create-sc')"
          :disabled="
            nameLN === '' ||
            selectedsc === { name: 'default', pro_line_deals: 0 }
          "
        >
          <input
            v-model="nameLN"
            type="text"
            class="form-control mt-5 input-vp2"
            placeholder="Nombre del Escenario"
          />
          <b-form-select
            class="mt-3"
            v-model="selectedsc"
            :options="optionssc"
          ></b-form-select>
        </FormModal>

        <!-- 2 MODAL CREACIÓN  -->
        <ComfirmModal
          id="modal-create2-sc"
          title="¿Estás seguro de guardar este Escenario?"
          @guardar="nextStep1SC('save')"
          @cancelar="nextStep1SC('previous')"
          :disabled="
            nameLN === '' ||
            selectedsc === { name: 'default', pro_line_deals: 0 }
          "
          size="lg"
          variantAlert="warning"
          textAlert="Por favor verifica la siguiente información antes de guardar este escenario."
          :iconAlert="true"
        >
          <div>
            <div>
              <span class="font-weight-bold">Escenario: </span>
              <span>{{ nameLN }}</span>
            </div>
            <div>
              <span class="font-weight-bold">Lineas de Negocio: </span>
              <span>{{ selectedsc.name }}</span>
            </div>
          </div>
        </ComfirmModal>

        <!-- 3 MODAL -- EXITOSO  -->

        <b-modal id="modal-create3-sc" hide-footer centered>
          <div class="col-12 d-flex flex-column align-items-center">
            <img
              class="centerImg1"
              src="@/assets/images/icons/check_circle_green.svg"
              width="20%"
            />
            <h3 class="pt-5 font-weight-bold">¡Proceso exitoso!</h3>
            <p class="pt-5">{{ message.message }}</p>
            <OkayModal @click:emit="$bvModal.hide('modal-create3-sc')">
              Entendido
            </OkayModal>
          </div>
        </b-modal>

        <!-- 3 MODAL FALLO DE OPERACIÓN -- FALLIDO -->

        <b-modal v-if="error.trace" id="modal-fail-sc" hide-footer centered>
          <div class="col-12 d-flex flex-column align-items-center">
            <img
              class="centerImg1"
              src="@/assets/images/icons/close.svg"
              width="20%"
            />
            <h3 class="pt-5 font-weight-bold">¡Proceso fallido!</h3>
            <p class="pt-5">{{ error.trace.message[0] }}</p>
            <OkayModal @click:emit="$bvModal.hide('modal-fail-sc')">
              Entendido
            </OkayModal>
          </div>
        </b-modal>
      </div>
    </div>
    <div class="row">
      <SelectSettings />
      <!-- Boton Crear Escenario -->
      <div class="col-lg-4 col-sm-12 mt-4">
        <AddCategory text="Agregar Escenario +" @nuevo="create"></AddCategory>
      </div>
    </div>
    <div class="row">
      <div class="col-md-12 col-sm-12">
        <div class="mb-4 card-personalizada">
          <div class="card-header card-header-left">
            <h3 style="color:color: #263238;">Lista de Escenarios</h3>
          </div>
          <div class="col-12">
            <div class="buscar-empleado mt-4 mb-4">
              <div class="input-group-prepend">
                <span class="icon icon-search1"></span>
              </div>
              <input
                type="search"
                placeholder="Buscar Escenario"
                aria-label="Buscar Escenario"
                autocomplete="off"
                class="form-control body_regular"
                v-model="datatable.filter"
                style="border: 0px"
                @keyup="finishTipyng()"
              />
            </div>
          </div>
          <b-overlay :show="loading" class="col-12">
            <template #overlay>
              <OverlayGeneral></OverlayGeneral>
            </template>
            <div class="col-12 ml-1 mt-2 mb-1 mr-2">
              <datatable
                :columns="datatable.columns"
                :data="this.scenarios.data"
                :per-page="datatable.perPage"
                :page="datatable.page"
                class="mt-5 table table-hover table-borderless"
                style="width: 100%"
              >
                <template slot-scope="{ row, columns }">
                  <tr @click="editScenarios(row)">
                    <template>
                      <datatable-cell
                        v-for="(column, j) in columns"
                        :key="j"
                        :column="column"
                        :row="row"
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
                  :data="scenarios"
                  :limit="10"
                  @pagination-change-page="getFilterDp"
                >
                  <template #prev-nav>
                    <span>&lt;</span>
                  </template>
                  <template #next-nav>
                    <span>&gt;</span>
                  </template>
                </Pagination>
              </div>
            </div>
          </b-overlay>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions, mapState } from "vuex";
import Pagination from "laravel-vue-pagination";
import SelectSettings from "@/components/platformSettings/selectSettings.vue";
//import SaveModal from "@/components/core/button/save-modal.vue";
//import CancelModal from "@/components/core/button/cancel-modal.vue";
import FormModal from "@/components/core/modal/form-modal.vue";
import ComfirmModal from "@/components/core/modal/confirm-modal.vue";
import OverlayGeneral from "@/components/core/overlay/overlay-general.vue";
import AddCategory from "@/components/core/button/add-category.vue";
//import DelModal from "@/components/core/button/del-modal.vue";
//import PreviusEditModal from "@/components/core/button/cancel-modal.vue";
//import OkayModal from "@/components/core/button/okay-modal.vue";
//import NoDelModal from "@/components/core/button/no-del-modal.vue";

export default {
  name: "LineBusiness",
  components: {
    Pagination,
    SelectSettings,
    //SaveModal,
    /*CancelModal,*/
    FormModal,
    ComfirmModal,
    //PreviusEditModal,
    OverlayGeneral,
    AddCategory,
  },
  data() {
    return {
      runTime: null,
      selectedsc: { id: 0, name: "default" },
      optionssc: [
        {
          value: { id: 0, name: "default" },
          text: "Asigna una linea de Negocio",
        },
      ],
      indexRow: 0,
      nameLN: "",
      modalCreateNew: "",
      datatable: {
        total: null,
        filter: "",
        perPage: 10,
        last_page: 2,
        page: 1,
        columns: [],
        rows: [],
      },
    };
  },
  beforeMount() {
    this.inicializarTabla();
    this.loadRows();
  },
  computed: {
    ...mapState("modPlatformSettings", [
      /*"lineDeals",
      "loading",
      "error",
      "message",*/
    ]),

    ...mapState("modScenarios", [
      "scenarios",
      "scenarioselected",
      "loading",
      "lineDeals",
      "error",
      "message",
      "history",
    ]),

    checkEdit: function () {
      return this.nameLN === "";
    },
  },
  methods: {
    /*...mapActions("modPlatformSettings", [
      "actLineDeals",
      "actScenarios",
      "actSaveScenario",
      "actUpdateScenario",
      "actDeleteScenario",
    ]),*/

    ...mapActions("modScenarios", [
      "actLineDeals",
      "actScenarios",
      "actSaveScenario",
      "actUpdateScenario",
      "actDeleteScenario",
    ]),

    guardarModal() {
      alert("guardarModal");
    },

    inicializarTabla() {
      let filter = {
        filter: "filter/false",
      };
      this.actLineDeals(filter).then(() => {
        this.optionssc = [
          {
            value: { id: 0, name: "default" },
            text: "Asigna una linea de Negocio",
          },
        ];
        this.lineDeals.data.forEach((x) => {
          this.optionssc.push({
            value: {
              id: x.id,
              name: x.name,
            },
            text: x.name,
          });
        });
      });
      this.datatable.columns = [
        {
          label: "Escenario",
          field: "name",
          align: "left",
          headerClass: "theading",
        },
        {
          label: "Sub-Escenario",
          field: "line_deal_name",
          align: "left",
          headerClass: "theading",
          representedAs: function (row) {
            return row.sub_scenarios.map(function (sub_scenario) {
              return sub_scenario.name;
            });
          },
          interpolate: true,
        },
        {
          label: "Cargos asociados",
          field: "line_deal_name",
          align: "left",
          headerClass: "theading",
          representedAs: function (row) {
            let data = row.sub_scenarios.map(function (sub_scenario) {
              if (sub_scenario.position_sub_scenario.length > 0) {
                return sub_scenario.position_sub_scenario.map(function (
                  position_sub_scenario
                ) {
                  if (position_sub_scenario.position.name) {
                    return position_sub_scenario.position.name;
                  }
                }) /*.join(", ")*/;
              }
            }); /*.join(", ")*/

            return data;
          },
          interpolate: true,
        },
        {
          label: "Línea de Negocio",
          field: "line_deal.name",
          align: "left",
          headerClass: "theading",
          interpolate: true,
        },
      ];
    },

    finishTipyng() {
      if (this.runTime) {
        clearTimeout(this.runTime);
        this.runTime = null;
      }
      this.runTime = setTimeout(() => {
        this.getFilterDp();
      }, 1000);
    },

    create() {
      this.nameLN = "";
      (this.selectedsc = { id: 0, name: "default" }),
        this.$root.$emit("bv::show::modal", "modal-create-sc");
    },

    nextStep1SC(x) {
      let data = {
        name: this.nameLN,
        pro_line_deal_id: this.selectedsc.id,
      };
      switch (x) {
        case "next":
          this.$root.$emit("bv::hide::modal", "modal-create-sc");
          this.$root.$emit("bv::show::modal", "modal-create2-sc");
          break;
        case "previous":
          this.$root.$emit("bv::hide::modal", "modal-create2-sc");
          this.$root.$emit("bv::show::modal", "modal-create-sc");
          break;
        case "save":
          this.actSaveScenario(data).then(() => {
            if (this.error.data) {
              this.$root.$emit("bv::hide::modal", "modal-create2-sc");
              this.$root.$emit("bv::show::modal", "modal-fail-sc");
              return;
            } else {
              this.nameLN = "";
              this.selectedsc = { name: "default", pro_line_deals: 0 };
              this.optionssc = [
                { value: null, text: "Asigna una linea de Negocio" },
              ];
              this.$root.$emit("bv::hide::modal", "modal-create2-sc");
              this.$root.$emit("bv::show::modal", "modal-create3-sc");
              this.loadRows();
            }
          });
          break;
        default:
      }
    },
    loadRows() {
      let filtros = {
        page: this.datatable.page,
        filter: this.datatable.filter,
      };
      this.actScenarios(filtros);
    },
    editScenarios(row) {
      this.selectedsc = { id: 0, name: "default" };
      this.nameLN = row.text;
      this.optionssc.forEach((x) => {
        if (x.text === row.lineDeals) {
          this.selectedsc = x.value;
        }
      });
      this.indexRow = row.value - 1;
      this.$root.$emit("bv::show::modal", "modal-edit-sc");
    },
    nextStep2SC(x) {
      let id = this.indexRow + 1;
      let data = {
        name: this.nameLN,
        pro_line_deal_id: this.selectedsc.id,
        id: id,
      };

      switch (x) {
        case "next":
          this.$root.$emit("bv::hide::modal", "modal-edit-sc");
          this.$root.$emit("bv::show::modal", "modal-edit2-sc");
          break;
        case "previous":
          this.$root.$emit("bv::hide::modal", "modal-edit2-sc");
          this.$root.$emit("bv::hide::modal", "modal-delete-sc");
          this.$root.$emit("bv::show::modal", "modal-edit-sc");
          break;
        case "edit":
          this.actUpdateScenario(data).then(() => {
            if (this.error.data) {
              this.nameLN = "";
              this.selectedsc = { name: "default", pro_line_deals: 0 };
              this.$root.$emit("bv::hide::modal", "modal-create2-sc");
              this.$root.$emit("bv::show::modal", "modal-fail-sc");
              return;
            } else {
              this.nameLN = "";
              this.selectedsc = { name: "default", pro_line_deals: 0 };
              this.$root.$emit("bv::hide::modal", "modal-edit2-sc");
              this.$root.$emit("bv::show::modal", "modal-edit3-sc");
              this.loadRows();
            }
          });
          break;
        case "nextD":
          this.$root.$emit("bv::hide::modal", "modal-edit-sc");
          this.$root.$emit("bv::show::modal", "modal-delete-sc");
          break;
        case "delete":
          this.actDeleteScenario(id)
            .then(() => {
              this.nameLN = "";
              this.selectedlb = [];
              this.$root.$emit("bv::hide::modal", "modal-delete-sc");
              this.$root.$emit("bv::show::modal", "modal-delete2-sc");
              this.loadRows();
            })
            .catch((response) => {
              this.$root.$emit("bv::hide::modal", "modal-delete-sc");
              this.$root.$emit("bv::show::modal", "modal-fail-sc");
              this.error.flag = true;
              this.error.class = "is-invalid";
              this.error.message =
                "No se pudo conectar al servicio: error: " + response;
            });
          break;
        default:
      }
    },

    getFilterDp(page = 1) {
      this.datatable.page = page;
      this.loadRows();
    },
  },
};
</script>
<style lang="scss">
#scenario {
  .buscar-empleado {
    /* Auto layout */

    display: flex;
    flex-direction: row;
    align-items: center;
    padding: 8px 12px;

    position: relative;
    width: 428px !important;
    height: 44px;
    //left: 30px;
    top: calc(50% - 44px / 2);
    margin-bottom: 24px;

    background: #ffffff;
    /* content/03 */

    border: 1px solid #b0bec5;
    border-radius: 22px;

    /* Inside auto layout */

    flex: none;
    order: 0;
    flex-grow: 1;
    margin: 16px 0px;
  }
  .buscar-empleado .form-control {
    border: 0px !important;
    font-family: Ubuntu !important;
    font-style: normal !important;
    font-weight: normal !important;
    font-size: 16px !important;
    line-height: 28px !important;
  }

  .card-header-left {
    /* Neutral / Gray blue light */
    background: #f5f5f5;
    /* Inside Auto Layout */
    flex: none;
    order: 0;
    align-self: stretch;
    flex-grow: 0;
    border-bottom: none;

    widows: 100%;
    border-top-left-radius: 8px !important;
    border-top-right-radius: 8px !important;
  }

  .card-header-text {
    /* Header Tablas */

    font-style: normal;
    //background: #F5F5F5;
    font-size: 16px;
    /* identical to box height */
    /* Alert/Succes */
    color: #263238 !important;
    width: 100%;
    border-top-left-radius: 8px !important;
    border-top-right-radius: 8px !important;
  }
  .card-personalizada {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 0px;
    position: static;
    background: #ffffff;
    border: 0px solid #eceff1 !important;
    box-sizing: border-box;
    box-shadow: 0px 6px 24px rgba(110, 116, 134, 0.2);
    border-radius: 12px !important;
    flex: none;
    order: 0;
    flex-grow: 0;
    //margin: 24px 0px;
  }

  select.custom-select {
    padding: 10px 10px;
    font-size: 15px;
    height: 50px;
    border-radius: 10px;
  }
  .table-views {
    box-shadow: 0px 6px 24px rgba(110, 116, 134, 0.2);
    border-radius: 8px;
    padding: 0;
    margin: 30px 5px;
    .t-head {
      background-color: #f5f5f5;
      padding: 5px 15px;
      text-align: left;
    }
    input {
      padding: 10px 10px;
      font-size: 15px;
      height: 50px;
      border-radius: 10px;
    }
    thead tr {
      background-color: #eef2fa;
      border-radius: 10px;
      text-align: left;
    }
    .theading {
      padding: 15px 15px;
    }
    tbody tr {
      border-radius: 10px;
    }
    tbody tr td {
      padding: 15px 15px;
      cursor: pointer;
    }
    tbody tr:hover {
      background-color: #f5f5f5;
    }
  }
}
</style>