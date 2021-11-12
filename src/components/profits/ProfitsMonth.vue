<template>
   <div class="card">
    <div class="card-header">
      <b class="text-center">
        <span class="icon icon-money mr-2 text-success"></span> Reporte de propina del mes 
      </b>
      <h5 class="text-center">Todas las Líneas de Negocio</h5>
    </div>
    <div class="card-body pl-4">
      <div class="row mt-3">
        <div class="col-8">
          <h6><b>Punto de Venta</b></h6>
          <h6>Empleados</h6>
        </div>
        <div class="col-4 text-right">
          <h6>$ {{ propinasGeneral.employees | cero  }}</h6>
        </div>
      </div>

      <div class="row mt-3" v-for="supportBag in propinasGeneral.supportBags" v-bind:key="supportBag.name">
        <div class="col-8">
          <h6><b>Bolsas de apoyo</b></h6>
          <h6>{{supportBag.name}}</h6>
        </div>
        <div class="col-4 text-right">
          <h6>$ {{supportBag.value_finish}}</h6>
        </div>
      </div>

    </div>

    <div class="card-footer">
      <div class="row mt-3">
        <div class="col-8">
          <h5><b>Consolidado total</b></h5>
        </div>
        <div class="col-4 text-right text-success">
          <h5>$ {{ propinasGeneral.valor_final | cero }}</h5>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
import serverConfig from "../../services/config";
export default {
  name: "ProfitsMonth",
  filters: {
    cero: function (value) {
      if (!value) return '0'
      if (value == null) return '0'

      return value;
    }
  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
    }
  },
  computed: {
    ...mapState("modCore", ["user"]), 
    ...mapState("modReportTips", [
      "propinasGeneral", "loading"
    ]),   
  },
  beforeMount() {
      
  },
};
</script>

<style lang="scss" scoped>
#main-menu-bar {
  width: 100%;
  background-color: #1c6776;
  border-radius: 5px 5px 0 0;
  color: #ffffff;
  position: fixed;
  z-index: 50;
  bottom: 0;
  left: 0;
  height: 50px;

  .cont-frist-icon {
    font-size: 20px;
    background-color: #FFFFFF;
    padding: 3px;
  }

  .cont-buttons {
    padding: 0 6px;
    .separator {
      width: 100%;
      height: 1px;
      background-color: #ffffff;
    }

    .menu-button {
      color: #ffffff;
      display: block;
      border-radius: 5px;
      padding: 15px;

      .icon {
        font-size: 24px;
      }

      p {
        font-size: 12px;
        line-height: 16px;
      }

      &:hover {
        background: #1c3a4e;
      }

      @media (min-width: 992px) {
        padding: 15px 5px;
      }
    }

    .router-link-exact-active {
      background: #1c3a4e;
    }
  }

  footer {
    background: #1c3a4e;
    border-radius: 5px;
    left: 0;
    bottom: 0;
    padding: 5px 5px;
  }

  @media (min-width: 992px) {
    width: 86px;
    height: calc(100vh - 30px);
    border-radius: 5px;
    //position: relative;
    position: sticky;
    position: -webkit-sticky;
    top: 15px;
    //position: fixed;    
  }
}
</style>