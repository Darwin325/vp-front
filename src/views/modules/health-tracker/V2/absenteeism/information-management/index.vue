<template>
  <div id="absenteeismIndex" class="d-flex">
    <MainBarMenuV2 />
    <div class="header-top">
      <div class="container-fluid">
        <HeadingUser />
      </div>
    </div>
    <div class="layout-content container-fluid mt-5">
      <div class="row mt-5">
        <div class="col-12 mt-5">
          <h2 class="m-0">
            <strong>
              Gestión de la Información ausentismos
            </strong>
          </h2>
          <h3 class="mt-1" style="color:#78909C;">📍Cerveceria Tocancipá </h3>
        </div>

        <div class="col-12 mt-5">
          <AbsFilters />
        </div>
        <div class="col-12">
          <div>
            <b-tabs content-class="mt-3">
              <b-tab title="Diagnósticos" active>
                <b-card-text>
                  <div class="content-total">
                    Total de ausentimos registrados: 80
                  </div>
                  <div class="content-generic pb-4">
                    Ausentismos por diagnóstico
                    <span>
                      Selecciona algún diagnóstico
                    </span>
                    <DiagnosticGraph />
                    <div class="content-generic">
                      <TableInformationAbs />
                    </div>
                  </div>
                </b-card-text>
              </b-tab>
              <b-tab title="Tipo de ausentismos">
                <b-card-text>
                <div class="content-generic">
                  <TypeAbsenteeism />
                </div>
                <div class="content-generic">
                  <TableInformationAbs />
                </div>
              </b-card-text>
              </b-tab>
              <b-tab title="Emisor de ausencia">
                <b-card-text>
                  <div class="content-generic">
                  <TypeAbsenteeism />
                </div>
                  <div class="content-generic">
                    <TableInformationAbs />
                  </div></b-card-text>
              </b-tab>
              <b-tab title="Tiempo de ausencia"><b-card-text>Tab contents 10</b-card-text></b-tab>
            </b-tabs>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import AbsFilters from "@/components/Modules/HealthTracker/V2/Absenteeism/InformationManagement/AbsFilters";
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2";
import HeadingUser from "@/components/user/HeadingUser";
import TypeAbsenteeism from "@/components/Modules/HealthTracker/V2/Absenteeism/InformationManagement/TypeAbsenteeism";
import TableInformationAbs from "@/components/Modules/HealthTracker/V2/Absenteeism/InformationManagement/TableInformationAbs";
import DiagnosticGraph from "@/components/Modules/HealthTracker/V2/Absenteeism/InformationManagement/DiagnosticGraph";
export default {
  name: "absenteeismIndex",
  components: {
    TypeAbsenteeism,
    MainBarMenuV2,
    HeadingUser,
    AbsFilters,
    TableInformationAbs,
    DiagnosticGraph,
  },
}
</script>
<style lang="scss">
h1{
  width: auto;
  height: auto;
}

.content-generic {
  box-shadow: 0px 0px 4px 2px rgba(0, 0, 0, 0.15);
  border-radius: 5px;
  padding: 30px 30px 0 30px;
  margin: 30px 0;
  display: block;
}
.content-total{
  box-shadow: 0px 0px 4px 2px rgba(0, 0, 0, 0.15);
  border-radius: 5px;
  display: inline-block;
  margin-top: 2.5rem;
  padding: 10px 15px;
}
.card-body {
  padding: 0;
}
.card_scroll {
  border: 0 !important;
  border-radius: 0;
  box-shadow: none !important;
}
.card_scroll .card-header {
  padding: 0;
  margin-bottom: 0;
  background-color: transparent !important;
  border-bottom: 0;
  display: block;
  text-align: center;
// border-radius: 48px;
}
.toggle-tab {
    ul {
      padding: 4px;
      background: #FFFFFF;
      border: 1px solid #C9CAFF;
      box-sizing: border-box;
      border-radius: 48px;
      flex: none;
      order: 0;
      flex-grow: 0;
      margin: 0.5px 0.5px;
      width: max-content;
    }
    li {
      padding: 3px 12px;
      a {
        font: normal normal 300 14px/22px 'Ubuntu';
        color: #000000;
        transition: all 0.3s ease;
      }
      a:hover, a.active {
        bottom: 0%;
        border-radius: 100px;
        flex-grow: 0;
        color: #FFFFFF !important;
        background-color: #5D5FEF;
      }
    }
}
</style>