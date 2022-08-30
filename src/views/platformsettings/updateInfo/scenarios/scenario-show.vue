<template>
  <div class="col-12 d-flex flex-column align-items-center p-0 m-0">
    <div>
      {{ scenario }}
      <span class="font-weight-bold">Escenario: </span>
      <!--<span>{{ formulario.name }}</span>-->
    </div>
    <div>
      <span class="font-weight-bold">Lineas de Negocio: </span>
      <!--<span>{{ formulario.linedeal_id }}</span>-->
    </div>
    <div class="mt-2 d-flex">
      <PreviusEditModal @click="$emit('cancelar')" :loading="loadingPrevius">
        Seguir Editando
      </PreviusEditModal>
      <SaveModal @click="$emit('guardar')" :loading="loadingSave">
        Guardar cambios
      </SaveModal>
    </div>
  </div>
</template>
<script>
import SaveModal from "@/components/core/button/save-modal.vue";
import PreviusEditModal from "@/components/core/button/previus-edit-modal.vue";
import { mapState } from "vuex";
export default {
  name: "scenario-show",
  components: { SaveModal, PreviusEditModal },
  computed: {
    ...mapState("modScenarios", ["scenarioselected", "lineDeals", "scenario"]),
  },
  props: {
    loadingSave: {
      default: false,
      type: Boolean,
    },
    loadingPrevius: {
      default: false,
      type: Boolean,
    },
    formulario: {
      type: Object,
    },
  },
  emits: ["guardar", "cancelar"],
  data() {
    return {
      id: null,
      name: null,
      linedealid: null,
      linedeal: {
        id: "",
        name: "",
      },
      linedeals: [],
    };
  },
  beforeMount() {},
  methods: {},
};
</script>
<style lang="scss">
</style>