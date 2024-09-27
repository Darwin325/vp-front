<template>
  <div>
    <AlertComponent
      v-if="!detailActivity"
      :text="'Selecciona una actividad para poder identificar peligros y evaluar riesgos.'"
    />
    <div v-else>
      <div class="content-title-activity">
        <img
          src="@/assets/images/icons/icon-matriz-iper/icon-left.png"
          alt=""
        />
        <h1>{{ detailActivity?.name }}</h1>
      </div>
      <h2 class="subtitle-activity">Formato de Matríz IPER / Matríz vigente</h2>
      <hr class="hr-filter-info" />
      <b-overlay :show="loading" rounded="sm">
        <template #overlay>
          <OverlayButton clase="overlay-md"> </OverlayButton>
        </template>
        <b-tabs
          v-model="tabIndex"
          class="tabs-section-form-calificacion-activity"
        >
          <div class="mt-5 text-left">
            <hr class="hr-form-ipt" />
            <b-tab>
              <template #title>Caracterización</template>
              <FormCaracterizacion />
            </b-tab>
            <b-tab>
              <template #title>Sin mitigación</template>
              <FormNoMitigation />
            </b-tab>
            <b-tab>
              <template #title>Controles</template>
              <FormControl />
            </b-tab>
            <b-tab>
              <template #title>Con mitigación</template>
              <FormWithMitigation />
            </b-tab>
            <div class="mt-5 d-flex justify-content-between">
              <button
                class="button_primary"
                :disabled="tabIndex <= 0 || isBusy"
                @click.prevent="previous"
              >
                Anterior
              </button>
              <button
                class="button_primary"
                @click.prevent="saveCalification"
                :disabled="isBusy"
                v-if="isDisabled"
              >
                Guardar
                <b-spinner v-if="isBusy" />
              </button>
              <button
                class="button_primary"
                @click.prevent="next"
                v-else
                :disabled="isDisabled"
              >
                Siguiente
              </button>
            </div>
          </div>
        </b-tabs>
      </b-overlay>
    </div>
    <ModalKinney />
  </div>
</template>

<script>
import AlertComponent from "./AlertComponent.vue";
import OverlayButton from "@/components/core/overlay/overlay-button.vue";
import FormCaracterizacion from "./forms/FormCaracterization.vue";
import FormNoMitigation from "./forms/FormNoMitigation.vue";
import FormWithMitigation from "./forms/FormWithMitigation.vue";
import FormControl from "./forms/FormControl.vue";
import ModalKinney from "../../modals/ModalKinney.vue";
export default {
  components: {
    AlertComponent,
    OverlayButton,
    FormCaracterizacion,
    FormNoMitigation,
    FormWithMitigation,
    FormControl,
    ModalKinney,
  },
  props: {
    detailActivity: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      tabIndex: 0,
      loading: false,
      isBusy: false,
    };
  },
  computed: {
    isDisabled() {
      const me = this;
      return me.tabIndex === 3 ? true : false;
    },
  },
  methods: {
    previous() {
      const me = this;
      me.tabIndex = me.tabIndex - 1;
    },
    next() {
      const me = this;
      me.tabIndex = me.tabIndex + 1;
    },
    saveCalification() {},
  },
};
</script>

<style lang="css">
.content-title-activity {
  display: flex;
  align-items: center;
}
.content-title-activity h1 {
  font-size: 21px !important;
  color: #37474f !important;
}
.subtitle-activity {
  color: #546e7a !important;
  font-size: 16px !important;
  line-height: 28px !important;
}

.button_primary {
  display: flex;
  align-items: center;
  background-color: #5d5fef;
  height: 40px;
  border-radius: 8px;
  font-size: 18px;
  gap: 10px;
  border: none;
  color: white;
  padding: 15px;
}
</style>
