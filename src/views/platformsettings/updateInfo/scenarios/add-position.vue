<template>
  <div
    class="d-flex flex-row add-position p-2 ml-0"
    :class="{ 'border-informacion-lf': btnNuevo }"
    v-if="!loadingCargos"
  >
    {{ position_sub_scenario.position.id }}
    <div class="col-6 m-0 p-2">
      <b-form-group class="" label="Cargo">
        <b-form-select
          size="lg"
          value-field="id"
          text-field="name"
          :options="cargos"
          :v-model="position_sub_scenario.position.id"
        >
          <b-form-select-option :value="null">
            Asigna un cargo
          </b-form-select-option>
        </b-form-select>
        <b-form-invalid-feedback :state="true">
          <span class="icon icon-info"></span> Obligatorio
        </b-form-invalid-feedback>
      </b-form-group>
    </div>

    <div class="col-4 m-0 p-2">
      <b-form-group class="" label="Puntaje">
        <b-form-input
          size="lg"
          placeholder="Puntaje"
          v-model="position_sub_scenario.pints"
          type="number"
        ></b-form-input>
        <b-form-invalid-feedback :state="true">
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
        @click="$emit('agregar')"
        >+</b-button
      >
      <b-button
        class="align-middle delete mt-5 ml-4"
        pill
        size="lg"
        v-b-tooltip.hover
        title="Eliminar"
        v-if="btnEditar"
        @click="$emit('eliminar')"
        >X</b-button
      >
    </div>
  </div>
</template>

<script>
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
      default: null,
      type: Object,
    },
  },
  emits: ["agregar", "eliminar"],
  beforeMount() {},
  computed: {
    ...mapState("modScenarios", ["loadingCargos", "cargos"]),
  },
  methods: {},
};
</script>

<style>
.add-position {
  min-height: 50px;
  overflow-y: 50px;
}
</style>