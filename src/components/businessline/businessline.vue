<template> 
  <div>
    <b-button variant="outline-success" pill href="reporttipspubbbc" class="ml-3">PUB BBC</b-button>
    <b-button variant="outline-success" pill href="reporttipsbodegasbbc" class="ml-3">Bodegas BBC</b-button>
    <b-button variant="outline-success" pill href="reporttipsfriteartoisdetail" class="ml-3">Frites Artois</b-button>
    <b-button variant="outline-success" pill href="reporttipsvistacoronadetail" class="ml-3">Vista Corona</b-button>
  </div>
</template>

<script>
import { mapActions, mapState, mapGetters } from "vuex";

export default {
  name: "Businessline",
  data() {
    return {
      selected: false
    }
  },
  props: ['row','field'],
  computed: {
    ...mapState("modTipshiftReport", ["tipshift","selectAll"]),
      ...mapGetters([
      'modTipshiftReport',
      ["getAllSelected"]
    ]),
  },
  methods: {
    ...mapActions("modTipshiftReport", [
      "actSaveTipshift",
      "actGetTipshift",
      "actGetSelectAll",
      "actSelectRow"
    ]),
    

    emitSelected: function () {
      this.actSelectRow(this.row).then(() =>{
        console.log(this.row);
      })
      .catch((response) => {
        this.error.flag = true;
        this.error.class = "is-invalid";
        this.error.message = "No se pudo seleccionar todos los registros: "+response;
      });
      }
  },
};
</script>

<style lang="scss" scoped>

</style>