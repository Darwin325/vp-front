<template>
  <div
    class="d-flex flex-row add-position p-2 ml-0"
    :class="{ 'border-informacion-lf': btnNuevo }"
    v-if="!loadingCargos"
  >
    <div class="col-6 m-0 p-2">
      <b-form-group class="" label="Cargo">
        <b-form-select
          size="lg"
          value-field="id"
          text-field="name"
          :options="cargos"
          v-model="$v.position_sub_scenario.pro_position_id.$model"
          :state="
            !this.$v.position_sub_scenario.pro_position_id.$dirty
              ? null
              : !this.$v.position_sub_scenario.pro_position_id.$error
              ? null
              : !this.$v.position_sub_scenario.pro_position_id.$error
          "
        >
          <b-form-select-option :value="null">
            Asigna un cargo
          </b-form-select-option>
        </b-form-select>
        <b-form-invalid-feedback
          :state="
            !$v.position_sub_scenario.pro_position_id.$dirty
              ? null
              : $v.position_sub_scenario.pro_position_id.required
          "
        >
          <span class="icon icon-info"></span> Obligatorio
        </b-form-invalid-feedback>
      </b-form-group>
    </div>

    <div class="col-4 m-0 p-2">
      <b-form-group class="" label="Puntaje">
        <b-form-input
          size="lg"
          placeholder="Puntaje"
          v-model="$v.position_sub_scenario.pints.$model"
          type="number"
          :state="
            !this.$v.position_sub_scenario.pints.$dirty
              ? null
              : !this.$v.position_sub_scenario.pints.$error
              ? null
              : !this.$v.position_sub_scenario.pints.$error
          "
        ></b-form-input>
        <b-form-invalid-feedback
          :state="
            !$v.position_sub_scenario.pints.$dirty
              ? null
              : $v.position_sub_scenario.pints.required
          "
        >
          <span class="icon icon-info"></span> Obligatorio
        </b-form-invalid-feedback>
      </b-form-group>
    </div>

    <div class="col-2 m-0 p-2 pl-0">
      <b-button
        class="align-middle add-btn mt-5 ml-4"
        pill
        size="lg"
        v-if="btnNuevo"
        v-b-tooltip.hover
        title="Agregar"
        @click="agregar"
        >+</b-button
      >
      <b-button
        class="align-middle delete mt-5 ml-4"
        pill
        size="lg"
        v-b-tooltip.hover
        title="Eliminar"
        v-if="btnEditar"
        @click="eliminar"
        >X</b-button
      >
    </div>
  </div>
</template>

<script>
const { required } = require("vuelidate/lib/validators");
import { mapState } from "vuex";
export default {
  name: "add-position",
  data() {
    return {};
  },
  props: {
    id: {
      default: null,
      type: Number,
    },
    index: {
      default: null,
      type: Number,
    },
    btnNuevo: {
      default: true,
      type: Boolean,
    },
    btnEditar: {
      default: false,
      type: Boolean,
    },
    puntos: {
      default: null,
      type: Number,
    },
    position_id: {
      default: null,
      type: Number,
    },
    position_sub_scenario: {
      type: Object,
      default() {
        return {
          id: null,
          pro_position_id: null,
          pro_subscenario_id: null,
          pints: null,
          position: {
            id: null,
            name: null,
            category_type: null,
            pro_category_id: null,
            pro_section_id: null,
            training: null,
            core_role_id: null,
          },
        };
      },
    },
  },
  validations: {
    position_sub_scenario: {
      pro_position_id: {
        required,
      },
      pints: {
        required,
      },
    },
  },
  beforeMount() {},
  computed: {
    ...mapState("modScenarios", ["loadingCargos", "cargos"]),
  },
  methods: {
    agregar() {
      this.$v.position_sub_scenario.$touch();
      if (this.$v.position_sub_scenario.$invalid) {
        return false;
      }
      this.$emit("agregar", this.position_sub_scenario);
    },
    eliminar() {
      // Crear ventana para validar la eliminación del cargo.
      this.$emit("eliminar", this.position_sub_scenario);
    },
  },
};
</script>

<style>
.add-position {
  min-height: 50px;
  overflow-y: 50px;
}
</style>