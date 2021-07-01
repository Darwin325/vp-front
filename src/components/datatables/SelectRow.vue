<template>  
  <input type="checkbox" v-model="row.selected" @change="emitSelected">
</template>

<script>
import { mapActions, mapState, mapGetters } from "vuex";

export default {
  name: "SelectRow",
  data() {
    return {
      selected: false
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
    

    emitSelected: function () {
      //this.row.selected = this.selected;
      console.log('emitSelected', this.row.selected, this.selected);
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
  updated: function () {
    
  }
};
</script>

<style lang="scss" scoped>

</style>