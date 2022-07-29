<template>
  <div id="Zones" class="col-12 p-0">
    <div class="row-center">
      <div>
        <!-- CREAR -->

        <!-- 1 MODAL CREACIÓN ZONA -->

        <b-modal id="modal-create-zn" hide-footer centered>
          <div class="col-12 d-flex flex-column align-items-center">
            <h2 class="text-uppercase font-weight-bold">agregar Zona</h2>
            <input
              v-model="nameLN"
              type="text"
              class="form-control mt-5 input-vp2"
              placeholder="Nombre de la Zona"
            />
            <b-form-select
              class="mt-3"
              v-model="selected"
              :options="options"
            ></b-form-select>
            <button
              :disabled="nameLN === '' || selected === { id: null, name: '' }"
              class="mt-5 col-6 btn btn-outline-success"
              @click="nextStep1LN('next')"
            >
              Guardar Cambios
            </button>
            <button class="regular" @click="$bvModal.hide('modal-create')">
              Cancelar
            </button>
          </div>
        </b-modal>

        <!-- 2 MODAL CREACIÓN ZONA -->

        <b-modal id="modal-create2-zn" hide-footer centered>
          <div class="col-12 d-flex flex-column align-items-center">
            <img
              class="centerImg1"
              src="@/assets/images/icons/warning.svg"
              width="15%"
            />
            <h3 class="pt-5 font-weight-bold">
              ¿Estás seguro de guardar está Zona?
            </h3>
            <p class="pt-5">
              <span class="text-uppercase font-weight-bold">{{ nameLN }}</span>
            </p>
            <p style="font-size: 16px">
              <span class="font-weight-bold">Linea de Negocio:</span>
              {{ selected.name }}
            </p>
            <button class="regular mt-3" @click="nextStep1LN('previous')">
              Seguir Editando
            </button>
            <button
              class="mt-2 mb-5 col-6 btn btn-success"
              @click="nextStep1LN('save')"
            >
              Guardar Cambios
            </button>
          </div>
        </b-modal>

        <!-- 3 MODAL PROCESO EXITOSO -->

        <b-modal id="modal-success" hide-footer centered>
          <div class="col-12 d-flex flex-column align-items-center">
            <img
              class="centerImg1"
              src="@/assets/images/icons/check_circle_green.svg"
              width="20%"
            />
            <h3 class="pt-5 font-weight-bold">¡Proceso exitoso!</h3>
            <p class="pt-5">{{ message.message }}</p>
            <button
              class="mt-5 mb-5 col-6 btn btn-success"
              @click="$bvModal.hide('modal-success')"
            >
              Entendido
            </button>
          </div>
        </b-modal>

        <!-- 3 MODAL PROCESO FALLIDO -->

        <b-modal v-if="error.trace" id="modal-fail" hide-footer centered>
          <div class="col-12 d-flex flex-column align-items-center">
            <img
              class="centerImg1"
              src="@/assets/images/icons/close.svg"
              width="20%"
            />
            <h3 class="pt-5 font-weight-bold">¡Proceso fallido!</h3>
            <p class="pt-5">{{ error.trace.message[0] }}</p>
            <button
              class="mt-2 mb-5 col-6 btn btn-danger"
              @click="$bvModal.hide('modal-fail')"
            >
              Entendido
            </button>
          </div>
        </b-modal>

        <!-- EDITAR/ELIMINAR -->

        <!-- 1 MODAL EDICIÓN ZONA -->

        <b-modal id="modal-edit" hide-footer centered>
          <div class="col-12 d-flex flex-column align-items-center">
            <h2 class="text-uppercase font-weight-bold">Editar Zona</h2>
            <input
              v-model="nameLN"
              type="text"
              class="form-control mt-5 input-vp2"
              placeholder="Nombre de la Zona"
            />
            <b-form-select
              class="mt-3"
              v-model="selected"
              :options="options"
            ></b-form-select>
            <button
              :disabled="nameLN === '' || selected === { id: null, name: '' }"
              class="mt-5 col-6 btn btn-outline-success"
              @click="nextStep2LN('next')"
            >
              Guardar Cambios
            </button>
            <button class="delete" @click="nextStep2LN('nextD')">
              Borrar Zona
              <img src="@/assets/images/icons/delete_trash.svg" alt="" />
            </button>
          </div>
        </b-modal>

        <!-- 2 MODAL EDICIÓN ZONA -->

        <b-modal id="modal-edit2" hide-footer centered>
          <div class="col-12 d-flex flex-column align-items-center">
            <img
              class="centerImg1"
              src="@/assets/images/icons/warning.svg"
              width="15%"
            />
            <h3 class="pt-5 font-weight-bold">
              ¿Estás seguro de modificar la Zona?
            </h3>
            <p class="pt-5">
              <span class="text-uppercase">{{ nameLN }}</span>
            </p>
            <p style="font-size: 16px">
              <span class="font-weight-bold">Linea de Negocio:</span>
              {{ selected.name }}
            </p>
            <button class="regular mt-3" @click="nextStep2LN('previous')">
              Seguir Editando
            </button>
            <button
              class="mt-2 mb-5 col-6 btn btn-success"
              @click="nextStep2LN('edit')"
            >
              Guardar Cambios
            </button>
          </div>
        </b-modal>

        <!-- 4 MODAL ELIMINAR ZONA -->

        <b-modal id="modal-delete" hide-footer centered>
          <div class="col-12 d-flex flex-column align-items-center">
            <img
              class="centerImg1"
              src="@/assets/images/icons/warning.svg"
              width="15%"
            />
            <h3 class="pt-5 font-weight-bold">
              ¿Estás seguro de eliminar la Zona?
            </h3>
            <p class="pt-5 text-danger">
              Al confirmar no podrás recuperar los cambios.
            </p>
            <p class="pt-5">
              <span class="text-uppercase">{{ nameLN }}</span>
            </p>
            <p style="font-size: 16px">
              <span class="font-weight-bold">Linea de Negocio:</span>
              {{ selected.name }}
            </p>
            <button class="regular mt-3" @click="nextStep2LN('previous')">
              Cancelar
            </button>
            <button
              class="mt-2 mb-5 col-6 btn btn-danger"
              @click="nextStep2LN('delete')"
            >
              Borrar Zona
            </button>
          </div>
        </b-modal>
      </div>
    </div>
    <div class="row">
      <SelectSettings />
      <!-- Boton Crear Linea de Negocio -->
      <div class="col-lg-4 col-sm-12 mt-4">
        <button
          @click="create"
          type="button"
          class="button-primary new-responsive"
          style="border: none"
        >
          <span class="cta-small m-2" style="width: 100%">
            Agregar Zona +
          </span>
        </button>
      </div>
    </div>
    <div class="row">      
      <div class="col-md-8 col-sm-12">
        <div class="mb-4 card-personalizada">
          <div class="card-header card-header-left">
            <h3 style="color:color: #263238;">Lista de Zonas</h3>
          </div>
          <div class="col-12">
            <div class="buscar-empleado mt-4 mb-4">
              <div class="input-group-prepend">
                <span class="icon icon-search1"></span>
              </div>
              <input
                type="search"
                placeholder="Buscar Zona"
                aria-label="Buscar Zona"
                autocomplete="off"
                class="form-control body_regular"
                v-model="datatable.filter"
                style="border: 0px"
                @keydown="startTipyng()"
                @keyup="finishTipyng()"
              />
            </div>
          </div>
          <div class="mt-5" v-if="loading" id="loader"></div>
          <div v-else class="col-12 ml-1 mt-2 mb-1 mr-2">
            <datatable
              :columns="datatable.columns"
              :data="datatable.rows"
              :filter="datatable.filter"
              :per-page="datatable.perPage"
              :page="datatable.page"
              class="col-12 mt-5 table table-hover table-borderless"
            >
              <template slot-scope="{ row, columns }">
                <tr @click="editLineOfBussiness(row)">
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
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions, mapState } from "vuex";
import SelectSettings from "@/components/platformSettings/selectSettings.vue";
export default {
  name: "LineBusiness",
  components: {
    SelectSettings,
  },
  data() {
    return {
      selected: { id: null, name: "" },
      options: [
        {
          value: { id: null, name: "" },
          text: "Seleccione una linea de Negocio",
        },
      ],
      indexRow: 0,
      nameLN: "",
      modalCreateNew: "",
      datatable: {
        total: 18,
        filter: "",
        perPage: 9,
        last_page: 2,
        page: 1,
        columns: [],
        rows: [],
      },
    };
  },
  beforeMount() {
    this.loadRows();
    this.callData();
  },
  computed: {
    ...mapState("modPlatformSettings", [
      "lineDeals",
      "zones",
      "zone",
      "loading",
      "error",
      "message",
    ]),

    checkEdit: function () {
      return this.nameLN === "";
    },
  },
  methods: {
    ...mapActions("modPlatformSettings", [
      "actGetZones",
      "actLineDeals",
      "actSaveZone",
      "actGetZone",
      "actActZone",
      "actDelZone",
      "actSetMessage",
      "actSetError",
    ]),

    startTipyng() {
      clearTimeout(this.runTime);
    },
    finishTipyng() {
      this.runTime = setTimeout(() => {
        this.getFilterDp();
      }, 500);
    },

    create() {
      this.nameLN = "";
      (this.selected = { id: null, name: "" }),
        this.$root.$emit("bv::show::modal", "modal-create-zn");
    },

    nextStep1LN(x) {
      let data = {
        name: this.nameLN,
        pro_line_deal_id: this.selected.id,
      };
      switch (x) {
        case "next":
          this.$root.$emit("bv::hide::modal", "modal-create-zn");
          this.$root.$emit("bv::show::modal", "modal-create2-zn");
          break;
        case "previous":
          this.$root.$emit("bv::hide::modal", "modal-create2-zn");
          this.$root.$emit("bv::show::modal", "modal-create-zn");
          break;
        case "save":
          this.actSaveZone(data).then(() => {
            if (this.error.data) {
              this.nameLN = "";
              this.selected = { id: null, name: "" };
              this.$root.$emit("bv::hide::modal", "modal-create2-zn");
              this.$root.$emit("bv::show::modal", "modal-fail");
              this.loadRows();
              this.callData();
            } else {
              this.nameLN = "";
              this.selected = { id: null, name: "" };
              this.$root.$emit("bv::hide::modal", "modal-create2-zn");
              this.$root.$emit("bv::show::modal", "modal-success");
              this.loadRows();
              this.callData();
            }
          });

          break;
        default:
      }
    },
    callData(data) {
      if (data == undefined) {
        data = {
          page: this.datatable.page,
        };
      }
      this.actGetZones(data).then(() => {
        this.zones.data.data.forEach((x) => {
          this.datatable.rows.push({
            id: x.id,
            name: x.name,
            name_line: x.name_line_deal,
          });
        });
      });
    },
    loadRows() {
      this.options = [
        {
          value: { id: null, name: "" },
          text: "Seleccione una linea de Negocio",
        },
      ];
      let filter = {
        filter: "filter/false",
      };
      this.actLineDeals(filter).then(() => {
        this.lineDeals.data.forEach((x) => {
          this.options.push({
            value: { id: x.id, name: x.name },
            text: x.name,
          });
        });
      });
      this.datatable = {
        total: 18,
        filter: "",
        perPage: 9,
        last_page: 2,
        page: 1,
        columns: [],
        rows: [],
      };
      this.datatable.columns = [
        {
          label: "Zona",
          field: "name",
          align: "left",
          headerClass: "theading",
        },
        {
          label: "Línea de Negocio",
          field: "name_line",
          align: "left",
          headerClass: "theading",
        },
      ];
    },
    newLineDeal() {
      this.nameLN = "";
      this.$root.$emit("bv::show::modal", "modal-create-lb");
    },

    editLineOfBussiness(row) {
      this.actGetZone(row.id).then(() => {
        this.nameLN = this.zone.name;
        this.options.forEach((x) => {
          if (x.value.id == this.zone.pro_line_deal_id) {
            this.selected = x.value;
          }
        });
        this.$root.$emit("bv::show::modal", "modal-edit");
      });
    },
    nextStep2LN(x) {
      let data = {
        id: this.zone.id,
        name: this.nameLN,
        pro_line_deal_id: this.selected.id,
      };

      switch (x) {
        case "next":
          this.$root.$emit("bv::hide::modal", "modal-edit");
          this.$root.$emit("bv::show::modal", "modal-edit2");
          break;
        case "previous":
          this.$root.$emit("bv::hide::modal", "modal-edit2");
          this.$root.$emit("bv::hide::modal", "modal-delete");
          this.$root.$emit("bv::show::modal", "modal-edit");
          break;
        case "edit":
          this.actActZone(data)
            .then(() => {
              this.nameLN = "";
              this.$root.$emit("bv::hide::modal", "modal-edit2");
              this.$root.$emit("bv::show::modal", "modal-success");
              this.loadRows();
              this.callData();
            })
            .catch((response) => {
              this.nameLN = "";
              this.actSetMessage(response).then(() => {
                this.$root.$emit("bv::hide::modal", "modal-edit2");
                this.$root.$emit("bv::show::modal", "modal-fail");
                this.loadRows();
                this.callData();
              });
            });
          break;
        case "nextD":
          this.$root.$emit("bv::hide::modal", "modal-edit");
          this.$root.$emit("bv::show::modal", "modal-delete");
          break;
        case "delete":
          this.actDelZone(data.id)
            .then(() => {
              this.nameLN = "";
              this.$root.$emit("bv::hide::modal", "modal-delete");
              this.$root.$emit("bv::show::modal", "modal-success");
              this.loadRows();
              this.callData();
            })
            .catch((error2) => {
              let error = {
                trace: {
                  message: [error2.response.data.message],
                },
              };
              this.nameLN = "";
              this.actSetError(error).then(() => {
                this.$root.$emit("bv::hide::modal", "modal-delete");
                this.$root.$emit("bv::show::modal", "modal-fail");
                this.loadRows();
                this.callData();
              });
            });
          break;
        default:
      }
    },
  },
};
</script>

<style lang="scss">
#Zones {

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