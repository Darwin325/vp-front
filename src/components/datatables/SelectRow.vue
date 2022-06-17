<template>  
  <div class="form-check form-check-inline">
    <input type="checkbox" class="ml-2" v-model="row.selected" value="1" :disabled="row.descanso">
    <input type="checkbox" class="ml-2" v-model="row.descanso" @change="activarEmit" value="2">
  </div>
</template>

<script>
import { mapActions, mapState, mapGetters } from "vuex";

export default {
  name: "SelectRow",
  data() {
    return {
      selected: false,
      activar: this.row.descanso
    }
  },
  props: ['row'],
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

    activarEmit(){
      if(this.row.descanso){
        this.row.selected = !this.row.descanso;
      }
    }
    
  },
  watch: {
    
  },
  updated: function () {
  }
};
</script>

<style lang="scss" scoped>

</style>