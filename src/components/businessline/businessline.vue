<template> 
  <div>
    <div class="btn-group">
      <div v-for="linedeal in listLineDeals" v-bind:key="linedeal.id">
          <b-button variant="outline-success ml-1 mr-1" pill v-on:click="hrefLineDeal(linedeal)" >{{ linedeal.name }}</b-button>
      </div>
    </div>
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
    ...mapState("modReportTips", [
      "propinasGeneral", "loading", "listLineDeals"
    ]),
  },
  methods: {
    ...mapActions("modTipshiftReport", [
      "actSaveTipshift",
      "actGetTipshift",
      "actGetSelectAll",
      "actSelectRow"
    ]),

    ...mapActions("modReportTips", [
      "actGetPropinasGeneral", "actSetComponentePropinas", "actGetZonas"
    ]),

    hrefLineDeal(linedeal){
      if(linedeal.only_point_sale == 0){
        this.$router.push({ path:'/reporttipslinedeal/'+linedeal.id})
      }else{
        this.$router.push({ path:'/reporttipsdaily/'+linedeal.point_sale.id + '/' + linedeal.id})
      }
    },
    
    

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

  beforeMount() {
      
  },
};
</script>

<style lang="scss" scoped>

</style>