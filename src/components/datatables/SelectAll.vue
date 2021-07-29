<template>  
  <input type="checkbox" class="ml-2 checkbox-blue" v-model="selected" @change="emitSelection">
</template>

<script>
import { mapActions, mapState, mapGetters } from "vuex";

export default {
  name: "SelectAll",
  data() {
    return {
      selected: this.selectAll
    }
  },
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
      "actGetSelectAll"
    ]),

    emitSelection: function(){
        this.actGetSelectAll(this.selected ? true : false).then(() =>{
        })
        .catch((response) => {
          this.error.flag = true;
          this.error.class = "is-invalid";
          this.error.message = "No se pudo seleccionar todos los registros: "+response;
        });
    }
  },
  created: function(){
    
  },

  updated(){
    //this.selected = this.selectAll;
  },

  watch: { 
    // Si se deselcciona una casilla la casilla del encabezado tambien se deselecciona
    selectAll: function(newVal) { // watch it
      this.selected = newVal;
    }
  }
};
</script>

<style lang="scss" scoped>
  
</style>