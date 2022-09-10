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
      pageHistorial: 1,
      bodegaSelected: null,
      modification_type: 2,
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
      "loadingIndex",
      "error",
      "message",
      "loadingHistorial",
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
      this.actGetHistorialTables({
        modification_type: this.modification_type,
        page: this.pageHistorial,
      });
    },

    paginarHistory(page) {
      this.pageHistorial = page;
      this.actGetHistorialTables({
        modification_type: this.modification_type,
        page: this.pageHistorial,
      });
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