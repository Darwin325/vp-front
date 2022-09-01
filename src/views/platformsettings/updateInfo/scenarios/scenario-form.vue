<template>
  <div class="col-12 d-flex flex-column align-items-center p-0 m-0">
    <div class="col-12 m-0 p-0 mt-4">
      <div class="col-12 m-0 p-0 mt-2">
        <b-form-group class="input-vp3" label="Nombre">
          <b-form-input
            v-model.trim="$v.name.$model"
            :state="validateName"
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
            v-model="$v.pro_line_deal_id.$model"
            :options="lineDeals.data"
            :state="validateLineDealID"
            value-field="id"
            text-field="name"
          >
            <b-form-select-option :value="null">
              Asigna una linea de Negocio
            </b-form-select-option>
          </b-form-select>
          <b-form-invalid-feedback
            :state="
              !$v.pro_line_deal_id.$dirty ? null : $v.pro_line_deal_id.required
            "
          >
            <span class="icon icon-info"></span> Obligatorio
          </b-form-invalid-feedback>
        </b-form-group>
      </div>
    </div>
    <div class="mt-4 d-flex">
      <SaveModal
        :disabled="this.$v.$invalid"
        @click="guardar"
        :loading="loadingSave"
      >
        Guardar cambios
      </SaveModal>
      <CancelModal
        @click="cancelar"
        :loading="loadingCancel"
        v-if="this.id == null"
      >
        Cancelar
      </CancelModal>
      <DelModal :loading="loadingDel" @click="eliminar" v-else>
        Borrar {{ textDel }}
      </DelModal>
    </div>
  </div>
</template>
<script>
const { required } = require("vuelidate/lib/validators");
import { mapActions, mapState } from "vuex";
import SaveModal from "@/components/core/button/save-modal.vue";
import CancelModal from "@/components/core/button/cancel-modal.vue";
import DelModal from "@/components/core/button/del-modal.vue";
export default {
  name: "scenario-form",
  components: { SaveModal, CancelModal, DelModal },
  computed: {
    ...mapState("modScenarios", ["scenarioselected", "lineDeals", "scenario"]),
    validateName() {
      return !this.$v.name.$dirty
        ? null
        : !this.$v.name.$error
        ? null
        : !this.$v.name.$error;
    },
    validateLineDealID() {
      return !this.$v.pro_line_deal_id.$dirty
        ? null
        : !this.$v.pro_line_deal_id.$error
        ? null
        : !this.$v.pro_line_deal_id.$error;
    },
  },
  props: {
    textDel: {
      default: "",
      type: String,
    },
    loadingSave: {
      default: false,
      type: Boolean,
    },
    loadingCancel: {
      default: false,
      type: Boolean,
    },
    loadingDel: {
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
      pro_line_deal_id: null,
    };
  },
  validations: {
    name: {
      required,
    },
    pro_line_deal_id: {
      required,
    },
  },
  beforeMount() {
    this.setData();
  },
  methods: {
    ...mapActions("modScenarios", [
      "actSetScenario",
      "actLineDeals",
      "actScenarios",
      "actSaveScenario",
      "actUpdateScenario",
      "actDeleteScenario",
    ]),

    setData() {
      this.id = this.scenario.id;
      this.name = this.scenario.name ? this.scenario.name : null;
      this.pro_line_deal_id = this.scenario.pro_line_deal_id
        ? this.scenario.pro_line_deal_id
        : null;
    },

    guardar() {
      // Revalidar formulario
      this.$v.$touch();

      if (this.validarFormulario()) {
        return false;
      }
      if (this.validarSubScenarios()) {
        return false;
      }
      if (this.validarCargos()) {
        return false;
      }

      this.guardarEstadoScenario();

      this.$emit("guardar");
    },

    cancelar() {
      this.limpiarEstadoScenario();
      this.$emit("cancelar");
    },

    eliminar() {
      this.$emit("eliminar");
    },

    validarFormulario() {
      return this.$v.$invalid;
    },

    validarSubScenarios() {
      return false;
    },

    validarCargos() {
      return false;
    },

    guardarEstadoScenario() {
      let scenario = {
        id: this.id,
        name: this.$v.name.$model,
        pro_line_deal_id: this.$v.pro_line_deal_id.$model,
      };
      this.actSetScenario(scenario);
      return true;
    },

    limpiarEstadoScenario() {
      return true;
    },
  },
};
</script>
<style lang="scss">
</style>