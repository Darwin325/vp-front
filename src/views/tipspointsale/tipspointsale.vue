<template>
  <div class="d-flex pagetipspintsale">
    <MainBarMenuV2 />
    <div class="layout-content container-fluid">
      <HeadingUser />
      <div class="py-3">
        <div class="container">
          <div class="row">
            <div class="col-md-12">
              <div class="title-view">Ajuste de Puntos de Ventas</div>
            </div>
          </div>
          <filter-content
            @limpiar="limpiar"
            @historial="ver_historial"
            :showHistorial="false"
            imgClass="col-md-4"
            :disabledBtnLimpiar="disabledBtnLimpiar"
          >
            <div class="col-md-6 mt-4">
              <span class="cta" style="color: #5d5fef">Escenario</span>
              <div class="border-top pt-4">
                <b-form-checkbox-group size="lg">
                  <b-form-checkbox
                    v-for="scenario in pointSaleIndex.scenarios"
                    v-model="escenario"
                    :key="scenario.id"
                    :value="scenario.id"
                  >
                    {{ scenario.name }}
                  </b-form-checkbox>
                </b-form-checkbox-group>
              </div>
            </div>
            <div class="col-md-6 mt-4">
              <span class="cta" style="color: #5d5fef">Punto de venta</span>
              <div class="border-top pt-4">
                <b-form-select
                  class="form-control mb-4"
                  v-model="bodegaSelected"
                  :options="pointSaleIndex.points_sale"
                  value-field="id"
                  text-field="name"
                >
                  <template #first>
                    <b-form-select-option :value="null" selected
                      >- Punto de venta -</b-form-select-option
                    >
                  </template>
                </b-form-select>
              </div>
            </div>
          </filter-content>
          <div class="row">
            <div class="col col-lg-9">
              <Tipspointsaletable
                @ver="verRegistro"
                @paginar="obtenerDatatableFilter"
                :registros="pointSales"
                :loading="loading"
              ></Tipspointsaletable>
            </div>
          </div>
          <!-- .row -->
        </div>
        <!-- .layout-content -->
      </div>

      <!-- Modal editar -->
      <FormModal :id="idFormModal" :title="bodega_title">
        <TipspointsaleForm
          @confirmar="abriModalConfirmar"
          :list="pointSaleIndex"
          :pointsale="pointsale"
        />
      </FormModal>
      <!-- Modal Confirmar -->
      <confirm-modal
        :id="idConfirModal"
        title="ComfirmModal"
        size="md"
        variantAlert="warning"
        textAlert="textAlertModal"
        :iconAlert="true"
        :eliminarRegistro="eliminarRegistro"
      >
        coNFIRAMR MODAL
      </confirm-modal>

      <!-- Mensaje modal -->
      <b-modal id="modal-msg" centered @hidden="obtenerDatatable()">
        <template>
          <div class="col-12 text-center">
            <h3>{{ this.mensaje }}</h3>
          </div>
        </template>
        <template #modal-footer="{ ok }" class="text-center">
          <div class="col-12 text-center">
            <b-button
              pill
              class="text-center"
              size="lg"
              variant="success"
              @click="ok()"
            >
              Entendido
            </b-button>
          </div>
        </template>
      </b-modal>

      <b-modal id="modal-historial" size="xl" centered>
        <template>
          <div class="col-12 text-center">
            <h1
              class="display-1 text-center"
              style="margin: auto; width: auto; margin-bottom: 35px"
            >
              <span v-bind:class="modal_class"></span>
            </h1>
            <h3 v-if="datatableHistorial.rows.length > 0">
              <b>Historial del modificaciones realizadas</b>
            </h3>
            <h3 v-if="datatableHistorial.rows.length == 0">
              <b>No tiene historial</b>
            </h3>
          </div>
          <div class="col-12">
            <datatable
              :columns="datatableHistorial.columns"
              :data="datatableHistorial.rows"
              class="table table-hover table-borderless"
              v-if="datatableHistorial.rows.length > 0"
            >
            </datatable>
          </div>
        </template>

        <template
          #modal-footer="{ ok }"
          class="text-center"
          style="width: 100%; display: flex"
        >
          <div class="col-12 d-flex flex-column align-items-center mt-0 w-100">
            <button
              class="button-secundary text-center"
              size="lg"
              @click="ok()"
            >
              <span class="cta-small">Volver</span>
            </button>
          </div>
        </template>
      </b-modal>
    </div>
  </div>

  <!-- #page-tips-pint-sale -->
</template>
<script>
import HeadingUser from "@/components/user/HeadingUser.vue";
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import FilterContent from "@/components/core/filters/filter-content.vue";
import { mapActions, mapState } from "vuex";
import serverConfig from "../../services/config";
import Tipspointsaletable from "./components/tips-point-sale-table.vue";
import TipspointsaleForm from "./components/tispointsale-form.vue";
import FormModal from "@/components/core/modal/form-modal.vue";
import ConfirmModal from "@/components/core/modal/confirm-modal.vue";

export default {
  name: "tipspointsale",
  components: {
    MainBarMenuV2,
    HeadingUser,
    FilterContent,
    Tipspointsaletable,
    FormModal,
    TipspointsaleForm,
    ConfirmModal,
  },
  data() {
    return {
      id: [],
      idFormModal: "modal-scoped",
      idConfirModal: "modal-confir",
      eliminarRegistro: true,
      fecha: this.$route.params.fecha,
      pdv: this.$route.params.pdv,
      escenario: [],
      pagina: 1,
      bodegaSelected: null,
      bodegas: [],
      mensaje: "",
      serverPath: serverConfig.permisosURL,

      // Modal
      bodega_title: "",
      pdvSelected: {},
      escenarioM: null,
      // Modal
      modal_title: "",
      modal_msg: "",
      modal_class: "icon icon-success text-success",

      // Datatable historial
      datatableHistorial: {
        total: 18,
        filter: "",
        perPage: 9,
        last_page: 2,
        page: 1,
        columns: [
          {
            label: "Usuario",
            align: "left",
            field: "usuario",
            sortable: false,
          },
          {
            label: "Tipo de modificación",
            field: "accion",
            align: "left",
            representedAs: function (row) {
              return row.accion + " - " + row.colaborador;
            },
          },
          {
            label: "Origen",
            field: "origen",
            align: "left",
          },
          {
            label: "Fecha y hora",
            field: "fecha",
            align: "right",
          },
        ],
        rows: [
          {
            usuario: "15 - Supervisor de bodega - SALUSTIANO SALCEDO AMAYA",
            accion: "Relacionar Bodega chapinero con el Escenario 1",
            origen: "Editar escenario",
            fecha: "2022-04-07 11:43:19",
          },
        ],
      },
    };
  },

  watch: {
    escenario: function () {
      this.obtenerDatatable();
    },
    bodegaSelected: function () {
      this.obtenerDatatable();
    },
  },
  mounted() {
    if (localStorage.user) {
      this.id = this.user.core_role_id;
    } else alert();
  },
  beforeMount() {
    this.getPdv();
  },
  computed: {
    ...mapState("modCore", ["user", "userData"]),
    ...mapState("modTipshiftPointSale", [
      "pointSaleIndex",
      "loadingSave",
      "historial",
      "loading",
      "pointSales",
      "pointsale",
    ]),

    disabledBtnLimpiar() {
      return this.escenario.length > 0 || this.bodegaSelected != null
        ? false
        : true;
    },
  },

  methods: {
    ...mapActions("modRequest", ["actGetSettings", "actGetHistorial"]),

    ...mapActions("modTipshiftPointSale", [
      "actGetDatatable",
      "actSavePdvEscenarios",
      "actGetIndex",
      "actSetPointSale",
    ]),

    obtenerDatatableFilter(pagina) {
      this.pagina = pagina;
      this.obtenerDatatable();
    },

    obtenerDatatable() {
      let data = [];
      data = {
        page: this.pagina,
        pro_scene_id: this.escenario,
        point_sale_id: this.bodegaSelected,
      };
      this.actGetDatatable(data);
    },

    limpiar() {
      this.bodegaSelected = null;
      this.escenario = [];
    },

    getPdv() {
      // Obtener la cargar de la página
      this.actGetIndex();
      // Obtener el listado de turnos
      this.obtenerDatatable();
    },

    verRegistro(row) {
      // ABRIR MODAL
      this.actSetPointSale(row);
      this.message = "";
      this.escenarioM = row.pro_scene_id;
      this.pdvSelected = row;
      this.bodega_title = row.name;
      this.$bvModal.show("modal-scoped");
    },

    abriModalConfirmar() {
      this.$root.$emit("bv::hide::modal", this.idFormModal);
      this.$root.$emit("bv::show::modal", this.idConfirModal);
      /*this.$bvModal
        .msgBoxConfirm(
          "¿Estás segura/o de asignarle a la bodega " +
            this.pointsale.name +
            " el escenario " +
            this.pointSaleIndex.scenarios.find(
              (scenario) => scenario.id == this.pointsale.pro_scene_id
            ).name +
            "?",
          {
            title: "¿Está seguro de eliminar este Sub-scenario?",
            buttonSize: "lg",
            okVariant: "danger",
            okTitle: "Si",
            cancelTitle: "No",
            footerClass: "p-2",
            hideHeaderClose: false,
            centered: true,
          }
        )
        .then((value) => {
          // si es false => confirmar cambio
          if (!value) {
            // Guardar escenario
            let data = {
              pro_scene_id: this.escenarioM,
              id: this.pdvSelected.id,
            };
            this.actSavePdvEscenarios(data)
              .then((res) => {
                // mostrar msg
                this.mensaje = res.message;
                this.$bvModal.hide("modal-scoped");
                this.$bvModal.show("modal-msg");
              })
              .catch((response) => {
                this.error.flag = true;
                this.error.class = "is-invalid";
                this.error.message =
                  "No se pudo conectar al servicio: error: " + response;
              });
          }
        });*/
      // Mostrar ventana para confirmar
      /*this.boxTwo = "";
      this.$bvModal
        .msgBoxConfirm(
          "¿Estás segura/o de asignarle a la bodega " +
            this.pdvSelected.name +
            " el escenario " +
            this.escenarioM +
            "?",
          {
            title: "",
            okVariant: "",
            cancelVariant: "success",
            okTitle: "No, seguir editando",
            cancelTitle: "Si, estoy seguro",
            footerClass: "p-2",
            hideHeaderClose: false,
            centered: true,
          }
        )
        .then((value) => {
          // si es false => confirmar cambio
          if (!value) {
            // Guardar escenario
            let data = {
              pro_scene_id: this.escenarioM,
              id: this.pdvSelected.id,
            };
            this.actSavePdvEscenarios(data)
              .then((res) => {
                // mostrar msg
                this.mensaje = res.message;
                this.$bvModal.hide("modal-scoped");
                this.$bvModal.show("modal-msg");
              })
              .catch((response) => {
                this.error.flag = true;
                this.error.class = "is-invalid";
                this.error.message =
                  "No se pudo conectar al servicio: error: " + response;
              });
          }
        })
        .catch((err) => {
          // An error occurred
          console.error(err);
        });*/
    },

    actualizarTabla(response) {
      this.datatable.rows = response.data.data;
      this.datatable.last_page = response.data.last_page;
      this.datatable.per_page = response.data.per_page;
      this.datatable.total = response.data.total;
    },
    ver_historial() {
      this.$bvModal.show("modal-historial");
      this.actGetHistorial(this.id);
    },
  },
};
</script>

<style lang="scss" scoped>
.pagetipspintsale {
  .collapsed > .when-opened,
  :not(.collapsed) > .when-closed {
    display: none;
  }
}
</style>