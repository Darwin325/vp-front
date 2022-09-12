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
            :loading="loadingIndex"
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
            <div class="col-md-6 mt-4 pb-4">
              <span class="cta" style="color: #5d5fef">Punto de venta</span>
              <div class="border-top pt-4">
                <b-overlay :show="loadingPdvs">
                  <vue-bootstrap-typeahead
                    ref="vueBootstrapTypeaheadPDV"
                    inputClass="redondo-8 form-control form-control-lg mb-2"
                    v-model="bodegaSelectedName"
                    :data="pdvs"
                    :serializer="(item) => item.name"
                    @hit="pdvSeleccionado = $event"
                    placeholder="Buscar ..."
                  >
                  </vue-bootstrap-typeahead>
                  <template #overlay>
                    <overlay-button class="float-none"></overlay-button>
                  </template>
                </b-overlay>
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
      <FormModal :id="idFormModal" :title="pointsale.name">
        <TipspointsaleForm
          @confirmar="abriModalConfirmar"
          :list="pointSaleIndex"
          :pointsale="pointsale"
        />
      </FormModal>
      <!-- Modal Confirmar -->
      <confirm-modal
        :id="idConfirModal"
        title=""
        size="md"
        variantAlert="warning"
        textAlert="textAlertModal"
        :iconAlert="true"
        :eliminarRegistro="eliminarRegistro"
      >
        <TipspointsaleShow
          :pointsale="pointsale"
          :scenario="scenarioSeleccionado"
          :loadingPrevius="loadingSave"
          :loadingSave="loadingSave"
          @editar="editar"
          @cancelar="cancelar"
        />
      </confirm-modal>

      <!-- Modal OK -->
      <InfoModal
        :id="idInfoModal"
        :title="titleInfo"
        :content="
          this.error
            ? typeof this.error === 'object'
              ? 'Error consultando los datos'
              : this.error
            : this.message
        "
        :status="
          this.error
            ? typeof this.error === 'object'
              ? 'danger'
              : 'danger'
            : 'success'
        "
        @entendido="$bvModal.hide(idInfoModal)"
      />

      <!-- Historial -->
      <HistoryModal
        :id="idHistoryModal"
        size="lg"
        title="Historial de modificaciones realizadas"
      >
        <TipspointsaleTableHistory
          :loading="loadingHistorial"
          :registros="historial"
          @paginar="paginarHistory"
        />
      </HistoryModal>
    </div>
  </div>

  <!-- #page-tips-pint-sale -->
</template>
<script>
import HeadingUser from "@/components/user/HeadingUser.vue";
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import FilterContent from "@/components/core/filters/filter-content.vue";
import { mapActions, mapState } from "vuex";
import Tipspointsaletable from "./components/tips-point-sale-table.vue";
import TipspointsaleForm from "./components/tipspointsale-form.vue";
import TipspointsaleShow from "./components/tipspointsale-show.vue";
import TipspointsaleTableHistory from "./components/tipspointsale-table-history.vue";
import FormModal from "@/components/core/modal/form-modal.vue";
import ConfirmModal from "@/components/core/modal/confirm-modal.vue";
import InfoModal from "@/components/core/modal/info-modal.vue";
import HistoryModal from "@/components/core/modal/history-modal.vue";
import overlayButton from "@/components/core/overlay/overlay-button.vue";

export default {
  name: "tipspointsale",
  components: {
    MainBarMenuV2,
    HeadingUser,
    FilterContent,
    Tipspointsaletable,
    TipspointsaleTableHistory,
    FormModal,
    TipspointsaleForm,
    ConfirmModal,
    TipspointsaleShow,
    InfoModal,
    HistoryModal,
    overlayButton,
  },
  data() {
    return {
      id: [],
      idFormModal: "modal-scoped",
      idConfirModal: "modal-confir",
      idInfoModal: "modal-ok",
      idHistoryModal: "modal-history",
      eliminarRegistro: true,
      escenario: [],
      pagina: 1,
      bodegaSelected: null,
      bodegaSelectedName: null,
      pdvSeleccionado: null,
      paramHistory: {
        modification_type: 2,
        origin: [1],
        page: 1,
      },
      delay: 1500,
    };
  },

  watch: {
    escenario: function () {
      this.obtenerDatatable();
    },
    bodegaSelected: function () {
      this.obtenerDatatable();
    },
    bodegaSelectedName: function () {
      clearTimeout(this.runtime);
      this.runtime = setTimeout(() => {
        this.actGetPdvs({ string: this.bodegaSelectedName });
      }, this.delay);
    },
    pdvSeleccionado: function (event) {
      this.bodegaSelected = event.id;
      this.pdvSeleccionado = event;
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
      "loadingIndex",
      "error",
      "message",
      "loadingHistorial",
      "pdvs",
      "loadingPdvs",
    ]),

    titleInfo() {
      return this.error ? "¡Error!" : "¡Proceso exitoso!";
    },

    disabledBtnLimpiar() {
      return this.escenario.length > 0 || this.bodegaSelected != null
        ? false
        : true;
    },

    scenarioSeleccionado() {
      return this.pointSaleIndex.scenarios.find(
        (scenario) => scenario.id == this.pointsale.pro_scene_id
      );
    },
  },

  methods: {
    ...mapActions("modTipshiftPointSale", [
      "actGetDatatable",
      "actSavePdvEscenarios",
      "actGetIndex",
      "actSetPointSale",
      "actGetHistorialTables",
      "actGetPdvs",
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
      this.$refs.vueBootstrapTypeaheadPDV.inputValue = "";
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
      this.$bvModal.show(this.idFormModal);
    },

    abriModalConfirmar() {
      this.$root.$emit("bv::hide::modal", this.idFormModal);
      this.$root.$emit("bv::show::modal", this.idConfirModal);
    },

    editar() {
      // Guardar escenario
      let data = {
        pro_scene_id: this.pointsale.pro_scene_id,
        id: this.pointsale.id,
      };
      this.actSavePdvEscenarios(data).then(() => {
        this.$bvModal.hide(this.idConfirModal);
        this.$bvModal.show(this.idInfoModal);
        this.obtenerDatatable();
      });
    },

    cancelar() {
      this.$bvModal.hide(this.idConfirModal);
      this.$bvModal.show(this.idFormModal);
    },

    actualizarTabla(response) {
      this.datatable.rows = response.data.data;
      this.datatable.last_page = response.data.last_page;
      this.datatable.per_page = response.data.per_page;
      this.datatable.total = response.data.total;
    },
    ver_historial() {
      this.$bvModal.show(this.idHistoryModal);
      this.actGetHistorialTables(this.paramHistory);
    },

    paginarHistory(page) {
      this.paramHistory.page = page;
      this.actGetHistorialTables(this.paramHistory);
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