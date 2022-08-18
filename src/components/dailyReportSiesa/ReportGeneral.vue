<template>
  <div class="card-personalizada">
    <div class="card-header text-left card-header-novedad">
      <b>Reportes del mes Julio - General</b>
    </div>
    <div class="card-body pl-4">
      <div class="row mt-3">
        <div class="col-12 mb-4">
          <!--b-form-datepicker
              :disabled="processing"
              locale="es"
              v-model="date"
              size="lg"
               :class="`mb-2 data_picker ${getErrors.date ? 'is-invalid' : null }`" 
              :max="date_end" /-->
          <b-form-datepicker
            :disabled="processing"
            locale="es"
            v-model="date"
            size="lg"
            :class="`mb-2 data_picker `"
            :max="date_end"
          />
          <!--b-form-invalid-feedback>
            {{ getErrors.date }}
            
          </b-form-invalid-feedback-->
        </div>

        <div class="col-md-9 mt-2">
          <div class="title-row">Reporte mensual de empleados tercerizados</div>
          <br />
          <div class="subtitle-row">Julio de 2021</div>
        </div>
        <div class="col-md-3 text-right mt-2">
          <button
            type="button"
            class="button-secundary btn_return"
            @click="getReport(1)"
          >
            <span>Descargar</span> <span class="icon icon-download"></span>
          </button>
        </div>

        <div class="col-md-9 mt-2">
          <div class="title-row">Reporte mensual de empleados directos</div>
          <br />
          <div class="subtitle-row">Julio de 2021</div>
        </div>
        <div class="col-md-3 text-right mt-2">
          <button
            class="btn_return button-secundary"
            :href="serverPath + '/consolidatedtipsexport/2021-11'"
            download
          >
            <span>Descargar</span> <span class="icon icon-download"></span>
          </button>
        </div>

        <div class="col-md-9 mt-2">
          <div class="title-row">Reporte consolidado de propinas</div>
          <br />
          <div class="subtitle-row">Julio de 2021</div>
        </div>
        <div class="col-md-3 text-right mt-2">
          <button class="btn_return button-secundary" @click="getReport(3)">
            <span>Descargar</span> <span class="icon icon-download"></span>
          </button>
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
      fechafin: null,
    };
  },
  props: ["row"],
  computed: {
    ...mapState("modTipshiftReport", ["tipshift", "selectAll"]),
    ...mapGetters(["modTipshiftReport", ["getAllSelected"]]),
  },
  methods: {
    ...mapActions("modTipshiftReport", [
      "actSaveTipshift",
      "actGetTipshift",
      "actGetSelectAll",
      "actSelectRow",
    ]),

    getReport(val) {
      switch (val) {
        case 1:
          window.open(
            "http://localhost:8000/api/v2/propinas/generalsiesareport/outsourcedexport/2021-11-01",
            "_blank"
          );
          break;
        case 2:
          window.open(
            "http://localhost:8000/api/v2/propinas/generalsiesareport/directexport/2021-11-01",
            "_blank"
          );
          break;
        case 3:
          window.open(
            "http://localhost:8000/api/v2/propinas/generalsiesareport/consolidatedtipsexport/2021-11-01",
            "_blank"
          );
          break;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.card-personalizada {
  //width: 772px;
  height: 324px;
  left: 112px;
  top: 152px;

  background: #ffffff;

  box-shadow: 0px 0px 9px rgba(0, 0, 0, 0.14);
  border-radius: 8px;
}
.title-row {
  /* Body Semibold */
  font-family: Open Sans;
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 19px;
  color: #454545;
}

.subtitle-row {
  font-family: Poppins;
  font-style: normal;
  font-weight: normal;
  font-size: 10px;
  line-height: 15px;
  color: #454545;
  opacity: 0.6;

  margin-top: -20px;
}

.text-mute {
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

  color: #aaaaaa;
}
</style>
<style>
.btn_return {
  position: absolute;
  bottom: 16px;
  left: 25%;
  margin: auto;
  align-items: center;
  padding: 6px 12px;
  gap: 4px;
  width: 123px;
  height: 32px;
  /* content/00 */
  background: #ffffff;
  /* CTA/03 */
  border: 1px solid #5d5fef;
  border-radius: 4px;
  top: 50%;
}
</style>