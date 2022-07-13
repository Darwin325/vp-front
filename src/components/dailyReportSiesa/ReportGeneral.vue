<template> 
  <div class="card">
    <div class="card-header">
      <b>Reportes del mes Julio - General</b>
    </div>
    <div class="card-body pl-4">
      <div class="row mt-3">
        <div class="col-12 mb-4">
          <b-form-datepicker locale="es" v-model="fechaini" size="lg" class="mb-2" :max="fechafin"></b-form-datepicker>
        </div>

        <div class="col-md-9 mt-2">
          <div class="title-row">Reporte mensual de empleados tercerizados</div><br>
          <div class="subtitle-row">Julio de 2021 </div>
        </div>
        <div class="col-md-3 text-right mt-2">
          <b-button pill class="text-center" variant="outline-primary" @click="getReport(1)">
            Descargar <span class="icon icon-download"></span>
          </b-button>
        </div>  

        <div class="col-md-9 mt-2">
          <div class="title-row">Reporte mensual de empleados directos</div><br>
          <div class="subtitle-row">Julio de 2021 </div>
        </div>
        <div class="col-md-3 text-right mt-2">
          <b-button pill class="text-center" variant="outline-primary" :href="serverPath+'/consolidatedtipsexport/2021-11'" download>
            Descargar <span class="icon icon-download"></span>
          </b-button>
        </div>   

        <div class="col-md-9 mt-2">
          <div class="title-row">Reporte consolidado de propinas</div><br>
          <div class="subtitle-row">Julio de 2021 </div>
        </div>
        <div class="col-md-3 text-right mt-2">
          <!--<div class="text-mute mt-2">No disponible</div>-->
          <b-button pill class="text-center" variant="outline-primary" @click="getReport(3)">
            Descargar <span class="icon icon-download"></span>
          </b-button>
        </div>     

      </div>
    </div>

  </div>
</template>

<script>
import { mapActions, mapState, mapGetters } from "vuex";
import serverConfig from "./../../services/config";

export default {
  name: "ReportGeneral",
  data() {
    return {
      selected: false,
      serverPath: serverConfig.permisosURL,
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
    
    getReport(val){
      switch(val){
        case 1:
          window.open('http://localhost:8000/api/v2/propinas/generalsiesareport/outsourcedexport/2021-11-01','_blank');
          break;
        case 2:
          window.open('http://localhost:8000/api/v2/propinas/generalsiesareport/directexport/2021-11-01','_blank');
          break;
        case 3:
          window.open('http://localhost:8000/api/v2/propinas/generalsiesareport/consolidatedtipsexport/2021-11-01','_blank');
          break;
      }
      
      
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

  .text-mute{
    /* Body Semibold */
    font-family: Open Sans;
    font-style: normal;
    font-weight: 600;
    font-size: 14px;
    line-height: 19px;
    /* identical to box height */

    display: flex;
    align-items: center;
    text-align: center;

    /* Neutral / Gray 2 */

    color: #AAAAAA;
  }
</style>