<template>
  <div class="col-12 d-flex flex-column align-items-center p-0 m-0">
    <div class="col-12 m-0 p-0 mt-4">
      <div class="col-12 m-0 p-0 mt-2">
        <b-form-group class="input-vp3" label="Nombre">
          <b-form-input
            v-model.trim="$v.name.$model"
            :state="
              !$v.name.$dirty ? null : !$v.name.$error ? null : !$v.name.$error
            "
            class="input-vp2"
            trim
          ></b-form-input>
          <b-form-invalid-feedback
            :state="!$v.name.$dirty ? null : $v.name.required"
          >
            <span class="icon icon-info"></span> Obligatorio
          </b-form-invalid-feedback>
        </b-form-group>
      </div>

      <div class="col-12 m-0 p-0 mt-2">
        <b-form-group class="input-vp3" label="Línea de negocio">
          <b-form-select
            v-model="$v.linedeal_id.$model"
            :options="lineDeals.data"
            :state="
              !$v.linedeal_id.$dirty
                ? null
                : !$v.linedeal_id.$error
                ? null
                : !$v.linedeal_id.$error
            "
            value-field="id"
            text-field="name"
          >
            <b-form-select-option :value="null">
              Asigna una linea de Negocio
            </b-form-select-option>
          </b-form-select>
          <b-form-invalid-feedback
            :state="!$v.linedeal_id.$dirty ? null : $v.linedeal_id.required"
          >
            <span class="icon icon-info"></span> Obligatorio
          </b-form-invalid-feedback>
        </b-form-group>
      </div>
    </div>
    <div class="mt-4 d-flex">
      <SaveModal
        :disabled="this.$v.$invalid"
        @click:emit="$emit('guardar')"
        :loading="loadingSave"
      >
        Guardar cambios
      </SaveModal>
      <CancelModal @click:emit="$emit('cancelar')" :loading="loadingCancel">
        Cancelar
      </CancelModal>
    </div>
  </div>
</template>
<script>
const { required } = require("vuelidate/lib/validators");
import { mapState } from "vuex";
import SaveModal from "@/components/core/button/save-modal.vue";
import CancelModal from "@/components/core/button/cancel-modal.vue";
export default {
  name: "scenario-form",
  components: { SaveModal, CancelModal },
  computed: {
    ...mapState("modScenarios", ["scenarioselected", "lineDeals"]),
  },
  props: {
    loadingSave: {
      default: false,
      type: Boolean,
    },
    loadingCancel: {
      default: false,
      type: Boolean,
    },
    disabled: {
      default: false,
      type: Boolean,
    },
  },
  emits: ["guardar", "cancelar"],
  data() {
    return {
      id: null,
      name: null,
      linedeal_id: null,
    };
  },
  validations: {
    name: {
      required,
    },
    linedeal_id: {
      required,
    },
  },
  beforeMount() {},
  methods: {},
};
</script>
<style lang="scss">
</style>