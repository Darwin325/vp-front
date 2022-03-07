<template> 
  <div class="card">
    <div class="card-header">
      <b>Reportes por día SIESA</b>
    </div>
    <div class="card-body pl-4">
      <div class="row mt-3">
        <div class="col-12 mb-4">
          <b-form-datepicker locale="es" v-model="fechaini" size="lg" class="mb-2" :max="fechafin"></b-form-datepicker>
        </div>
        
        <div class="col-md-8 mt-2">
          <div class="title-row">SIESA 30 de Julio de 2021</div><br>
          <div class="subtitle-row text-success"><span class="icon icon-checkmark mr-1"></span> Cargado</div>
        </div>
        <div class="col-md-4 text-right mt-2">
          <b-button pill class="text-center" variant="outline-primary" @click="getReport">
            Ver archivo <span class="icon icon-eye"></span>
          </b-button>
        </div>  

        <!--<div class="col-md-8 mt-2">
          <div class="title-row">SIESA 13 - 14 de diciembre</div><br>
          <div class="subtitle-row text-success"><span class="icon icon-checkmark mr-1"></span> Cargado</div>
        </div>
        <div class="col-md-4 text-right mt-2">
          <b-button pill class="text-center" variant="outline-primary">
            Ver archivo <span class="icon icon-eye"></span>
          </b-button>
        </div>  

        <div class="col-md-8 mt-2">
          <div class="title-row">SIESA 13 de diciembre </div><br>
          <div class="subtitle-row text-success"><span class="icon icon-checkmark mr-1"></span> Cargado</div>
        </div>
        <div class="col-md-4 text-right mt-2">
          <b-button pill class="text-center" variant="outline-primary">
            Ver archivo <span class="icon icon-eye"></span>
          </b-button>
        </div>  

        <div class="col-md-8 mt-2">
          <div class="title-row">SIESA 12 de diciembre</div><br>
          <div class="subtitle-row text-success"><span class="icon icon-checkmark mr-1"></span> Cargado</div>
        </div>
        <div class="col-md-4 text-right mt-2">
          <b-button pill class="text-center" variant="outline-primary">
            Ver archivo <span class="icon icon-eye"></span>
          </b-button>
        </div>  -->

      </div>
    </div>

  </div>
</template>

<script>
import { mapActions, mapState, mapGetters } from "vuex";

export default {
  name: "DailyReportSiesa",
  data() {
    return {
      selected: false,
      fechaini: null,
      fechafin: null
    }
  },
  props: ['row'],
  computed: {
    ...mapState("modTipshiftReport", [
        "tipshift","selectAll"
    ]),
    ...mapGetters([
      'modTipshiftReport',[
        "getAllSelected"  
    ]]),
  },
  methods: {
    ...mapActions("modTipshiftReport", [
      "actSaveTipshift",
      "actGetTipshift",
      "actGetSelectAll",
      "actSelectRow"
    ]),

    getReport(){
      window.open('https://api-dev.virtualpartner.com.co/outsourcedexport/2021-12-01','_blank');
      
      
    }
    

  },
};
</script>

<style lang="scss" scoped>
  .title-row{
    /* Body Semibold */
    font-family: Open Sans;
    font-style: normal;
    font-weight: 600;
    font-size: 14px;
    line-height: 19px;
    color: #454545;
  }

  .subtitle-row{
    font-family: Poppins;
    font-style: normal;
    font-weight: normal;
    font-size: 10px;
    line-height: 15px;
    color: #454545;
    opacity: 0.6;

    margin-top: -20px;
  }
</style>