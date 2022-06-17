<template>
  <b-overlay :show="loadingTips" rounded opacity="0.6" spinner-variant="primary" class="d-inline-block mr-4">
     <b-card header-tag="header" footer-tag="footer">
      <template #header>
        <b class="text-center">
          <span class="icon icon-money mr-2 text-success"></span> {{tipsConfig.title}}
        </b>
        <h4 class="text-center">
          {{tipsConfig.name}} 
          <strong v-if="propinasGeneral.lineDeal != undefined"> {{propinasGeneral.lineDeal.name}} </strong> 
          <strong v-if="propinasGeneral.pointSale != undefined"> {{propinasGeneral.pointSale.name}} </strong> 
          <strong v-if="propinasGeneral.date != undefined"> - {{propinasGeneral.date}} </strong> 
          {{tipsConfig.general}}
        </h4>
      </template>
      <b-card-body class="pl-4">
        <div class="row mt-3">
          <div class="col-8">
            <h5><b>Punto de Venta</b></h5>
            <h5>Empleados</h5>
          </div>
          <div class="col-4 text-right">
            <h5>$ {{ propinasGeneral.employees | cero | formatPrice }}</h5>
          </div>
        </div>
        <div class="row mt-3" v-for="supportBag in propinasGeneral.supportBags" v-bind:key="supportBag.name">
          <div class="col-8">
            <h5><b>Bolsas de apoyo</b></h5>
            <h5>{{supportBag.name}}</h5>
          </div>
          <div class="col-4 text-right">
            <h5>$ {{supportBag.value_finish | cero | formatPrice}}</h5>
          </div>
        </div>
      </b-card-body>
      <template #footer>
        <div class="row mt-3">
          <div class="col-8">
            <h4><b>Consolidado total</b></h4>
          </div>
          <div class="col-4 text-right text-success">
            <h4>$ {{ propinasGeneral.valor_final | cero | formatPrice }}</h4>
          </div>
        </div>
      </template>
    </b-card>

  </b-overlay>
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
    },
    formatPrice(value) {
        let val = (value/1).toFixed(2).replace('.', ',')
        return val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")
    },
  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
    }
  },
  computed: {
    ...mapState("modCore", ["user"]), 
    ...mapState("modReportTips", [
      "propinasGeneral", "loading", "loadingTips", "tipsConfig"
    ]),   
  },
  beforeMount() {
    
  },
  methods:{
    
  }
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
.content-loader-tips{
    position: fixed;
    width: 100%;
    height: 100%;
    z-index: 1071;
    background-color: #fff;
    opacity: 0.9;
  }

  /* Center the loader */
    .loader-tips{
      position: absolute;
      left: 12%;
      top: 10%;
      z-index: 1;
      width: 100px;
      height: 100px;
      margin: 0px 0 0 0px;
      border: 10px solid #f3f3f3;
      border-radius: 50%;
      border-top: 10px solid #3498db;
      width: 60px;
      height: 60px;
      -webkit-animation: spin 2s linear infinite;
      animation: spin 2s linear infinite;
    }
</style>