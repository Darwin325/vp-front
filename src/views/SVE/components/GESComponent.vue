<template>
  <div>
    <div style="display: flex; left: 15px; margin-bottom: 10px">
      <label class="mr-2 breadcrumb-link"
        ><button
          class="mt-0 p-0 pb-1 d-flex align-items-center breadcrumb-link back"
          @click.prevent="() => $emit('backTables')"
        >
          Todos los Ges
        </button></label
      >
      <label class="breadcrumb-nolink"> > {{ gesInfo?.name }}</label>
    </div>

    <div>
      <b-overlay :show="loading" rounded="sm">
        <template #overlay>
          <OverlayButton clase="overlay-md"> </OverlayButton>
        </template>
        <div class="infoGES p-4 mb-4">
          <div class="d-flex">
            <div>
              <label class="body_bold" style="color: #607d8b">
                GES
                <span v-if="gesInfo.type == 'administrative'"
                  >Administrativo</span
                >
                <span v-else>Operativo</span> </label
              ><label class="body_bold ml-2 mr-2" style="color: #5d5fef">
                /
              </label>
              <label class="body_bold">{{ gesInfo.name }}</label>
            </div>
            <div style="position: absolute; width: 90%">
              <button
                @click.prevent="() => $emit('editGes')"
                class="button-secundary"
                :disabled="loading"
                style="
                  width: 126px;
                  height: 32px;
                  margin-left: auto;
                  margin-right: auto;
                "
              >
                <b-overlay :show="getProcessingEmployees" rounded="sm">
                  <template #overlay>
                    <OverlayButton clase="overlay-md"> </OverlayButton>
                  </template>
                  <span style="width: 80%">Editar Ges</span>
                  <span class="icon-pencil ml-2" style="width: 10%"> </span>
                </b-overlay>
              </button>
            </div>
            <br />
          </div>
          <div class="linea"></div>
          <div class="d-flex flex-nowrap numbersGES col-12 p-0 mt-4">
            <div class="col-ms-3 ml-2 p-2 card-color">
              <img
                class="centerImg1 ml-2 mt-2"
                src="@/assets/images/icons/people.svg"
              />

              <div class="align-items-center mt-1">
                <div class="row">
                  <div class="col">
                    <span class="table-value" style="font-size: 1.4rem"
                      >Total personas</span
                    >
                  </div>
                </div>
                <div class="row">
                  <div class="col">
                    <h3 class="font-weight-bold m-0">
                      {{ gesInfo.total_employees }}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
            <div
              v-if="!newCalification"
              class="col-ms-3 ml-3 p-2 card-color gray"
            >
              <img
                class="centerImg1 ml-2 mt-2"
                src="@/assets/images/icons/stethoscope.svg"
              />
              <div class="align-items-center mt-1">
                <div class="row">
                  <div class="col">
                    <span class="table-value" style="font-size: 1.4rem"
                      >Casos enfermedades</span
                    >
                  </div>
                </div>
                <div class="row">
                  <div class="col">
                    <h3 class="font-weight-bold m-0">
                      {{ gesInfo.total_diseases }}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
            <div
              v-if="!newCalification"
              class="col-ms-3 ml-3 p-2 card-color orange"
            >
              <img
                class="centerImg1 ml-2 mt-2"
                src="@/assets/images/icons/security.svg"
              />
              <div class="align-items-center mt-1">
                <div class="row">
                  <div class="col">
                    <span class="table-value" style="font-size: 1.4rem"
                      >IPT Requeridas por GES</span
                    >
                  </div>
                </div>
                <div class="row">
                  <div class="col">
                    <h3 class="font-weight-bold m-0">{{ gesInfo.ipts }}</h3>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-ms-3 ml-2 p-2 card-color red">
              <img
                class="centerImg1 ml-2 mt-2"
                src="@/assets/images/icons/help_outline.svg"
              />
              <div class="align-items-center mt-1">
                <div class="row">
                  <div class="col">
                    <span class="table-value" style="font-size: 1.4rem"
                      >Caracterización GES</span
                    >
                  </div>
                </div>
                <div class="row">
                  <div class="col">
                    <h3 class="font-weight-bold m-0">
                      {{
                        gesInfo.characterization_code == null
                          ? "Sin Asignar"
                          : gesInfo.characterization_code
                      }}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </b-overlay>

      <b-tabs content-class="mt-5">
        <b-tab title="Información de personas" v-model="tabsGesEmployees">
          <div v-if="gesInfo.ipts > 0" class="d-flex justify-content-start">
            <button
              class="button-primary"
              :disabled="isDisabled"
              @click.prevent="saveSelected"
            >
              <span
                >Guardar selección
                <img
                  class="pl-1 mb-1"
                  src="@/assets/images/icons/save-white.svg"
                />
              </span>
            </button>
          </div>
          <div>
            <b-table
              :fields="fields"
              :busy="getProcessingEmployees"
              :items="getEmployeesGES.data"
              selectable
              @row-selected="onRowSelected"
              ref="selectableTable"
              class="col-12 mt-5 table-views p-0 table-view-employees"
            >
              <template #cell(name)="row">
                {{ row.item.name }}<br />
                <b>c.c. {{ row.item.cc }}</b>
              </template>
              <template #table-busy>
                <div class="text-center my-2 mb-3">
                  <OverlayButton clase="overlay-md"></OverlayButton>
                </div>
              </template>
              <template #cell(selected)="row">
                <div
                  class="d-flex justify-content-center align-items-center"
                  style="height: 30px"
                >
                  <input type="checkbox" :checked="row.item.isSelected" />
                </div>
              </template>
            </b-table>
            <div
              class="col-12 cont-pagination my-5 d-flex justify-content-center"
            >
              <Pagination
                :data="getEmployeesGES"
                :limit="10"
                @pagination-change-page="paginateEmployeeGES"
              >
              </Pagination>
            </div>
          </div>
        </b-tab>
        <b-tab
          title="Historial de modificaciones"
          @click.prevent="getHistoryGes(1)"
          class="regular text-left"
        >
          <div id="modal-history-ges">
            <b-table
              :items="itemsHistoryGes"
              :fields="fieldsHistoryGes"
              :busy="loadinghis"
              class="col-12 mt-5 table-views p-0"
            >
              <template #cell(Detalles)="row" @click="row.toggleDetails">
                <template @click="row.toggleDetails">
                  <a
                    v-if="row.item.details[0]"
                    size="sm"
                    @click="row.toggleDetails"
                    class="mr-2"
                    style="
                      cursor: pointer;
                      color: #5d5fef;
                      vertical-align: middle;
                    "
                  >
                    <img
                      v-if="row.detailsShowing"
                      class="centerImg1"
                      src="@/assets/images/icons/arrow-drop-up-line.svg"
                      width="20px"
                    />

                    <img
                      v-else
                      class="centerImg1 resaltar"
                      src="@/assets/images/icons/eye-line.svg"
                      width="20px"
                    />

                    {{ row.detailsShowing ? "Ocultar" : "Ver" }} Detalles
                  </a>

                  <p v-else>---</p>
                </template>
              </template>
              <template #table-busy>
                <div class="text-center my-2 mb-3">
                  <OverlayButton clase="overlay-md"></OverlayButton>
                </div>
              </template>
              <template #row-details="row">
                <b-table
                  :items="row.item.details"
                  style="background-color: #f3f3f3"
                >
                </b-table>
              </template>
            </b-table>
            <div
              class="col-12 cont-pagination my-5 d-flex justify-content-center"
            >
              <!-- @pagination-change-page="getHistoryGes" -->
              <Pagination :data="gesHistory"></Pagination>
            </div>
          </div>
        </b-tab>
      </b-tabs>
    </div>
    <ModalSavePersonIPTRequired v-if="!isDisabled" :selected="selected" />
  </div>
</template>

<script>
import OverlayButton from "@/components/core/overlay/overlay-button.vue";
import Pagination from "laravel-vue-pagination";
import ModalSavePersonIPTRequired from "../modals/ModalSavePersonIPTRequired.vue";
import { mapGetters, mapActions, mapState } from "vuex";
export default {
  components: {
    OverlayButton,
    Pagination,
    ModalSavePersonIPTRequired,
  },
  props: {
    gesInfo: {
      type: Object,
      default: () => {},
    },
    loading: {
      type: Boolean,
      default: false,
    },
    risk: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      newCalification: false,
      tabsGesEmployees: 0,
      fields: [
        {
          key: "selected",
          label: "",
        },
        {
          key: "name",
          label: "Nombre / C.C",
          sortable: true,
        },
        {
          key: "charge",
          label: "Cargo",
          sortable: true,
        },
        {
          key: "area",
          label: "Área",
          sortable: true,
        },
        {
          key: "health_condition",
          label: "Condición de salud",
          sortable: true,
        },
        {
          key: "option",
          label: "",
        },
      ],
      itemsHistoryGes: [],
      fieldsHistoryGes: ["Id", "Tipo", "Fecha", "Detalles"],
      selected: [],
      page: 1,
    };
  },
  computed: {
    ...mapGetters("htGes", ["getProcessingEmployees", "getEmployeesGES"]),
    ...mapState("modSVE", ["gesHistory", "loadinghis"]),
    isDisabled() {
      const me = this;
      if (me.selected.length === me.gesInfo.ipts) {
        return false;
      } else {
        return true;
      }
    },
  },
  watch: {
    tabsGesEmployees() {
      const me = this;
      if (me.tabsGesEmployees === 1) {
        me.getHistoryGes(1);
      }
    },
    "getEmployeesGES.data"() {
      const me = this;
      if (me.selected.length > 0) me.loadSelected(me.getEmployeesGES.data);
    },
  },
  methods: {
    ...mapActions("modSVE", ["actGetHistoryGES", "ges"]),
    ...mapActions("htGes", ["indexEmployee", "updateSelectedEmployees"]),
    getHistoryGes(page = 1) {
      const me = this;
      me.itemsHistoryGes = [];
      let id = me.gesInfo.id;
      me.actGetHistoryGES({ id, page }).then(() => {
        me.gesHistory.data.forEach((x) => {
          me.itemsHistoryGes.push({
            Id: x.id,
            Tipo: x.modification_type,
            Fecha: x.date,
            details: x.history,
          });
        });
      });
    },
    paginateEmployeeGES(page = 1) {
      const me = this;
      me.page = page;
      me.indexEmployee({ id: me.gesInfo.id, values: { page } });
    },
    onRowSelected(items) {
      const me = this;
      if (!me.getProcessingEmployees) {
        // if (me.selected.length < me.gesInfo.ipts && me.gesInfo.ipts > 0) {
        me.getEmployeesGES.data.forEach((x) => {
          x.isSelected = items.some((y) => y.id === x.id);
        });
        // } else {
        //   me.getEmployeesGES.data.forEach((x) => {
        //     if (
        //       me.selected.some((y) => y.id === x.id) &&
        //       !items.some((y) => y.id === x.id)
        //     ) {
        //       x.isSelected = false;
        //     }
        //   });
        // }
  
        // if (me.gesInfo.ipts > 0 && items.length > me.gesInfo.ipts) {
        //   me.getEmployeesGES.data.forEach((x, index) => {
        //     if (!x.isSelected) me.$refs.selectableTable.unselectRow(index);
        //   });
        // }
        me.updateSelectedEmployees(me.getEmployeesGES.data);
        me.loadSelected(me.getEmployeesGES.data);
      }
    },
    loadSelected(items) {
      const me = this;
      if (!me.getProcessingEmployees) {
        const record = me.selected.find((y) => y.page === me.page);
        console.log(record)
        if (record) {
          record.data = items.filter((x) => x.isSelected);
        } else {
          me.selected.push({
            page: me.page,
            data: items.filter((x) => x.isSelected),
          });
        }
        console.log(me.selected);
      }
    },
    saveSelected() {
      const me = this;
      me.$bvModal.show("modal-save-person-ipt-required");
      console.log("selected", me.selected);
    },
  },
};
</script>

<style lang="css">
.table-view-employees thead tr th:first-child {
  width: 40px !important;
}

.table-view-employees tbody tr td:first-child {
  width: 40px !important;
}

/* .table-view-employees tr td {
  background-color: transparent !important;
} */
</style>
