<template>  
  <div id="main-menu-bar" class="text-center">
    <div class="cont-frist-icon mt-0 mb-0 d-none d-lg-block">
      <!--span class="icon-logovp"></span-->
      <img src="@/assets/images/icons/logovp.svg" width="100%" />
    </div>
    
    <div class="cont-buttons d-flex flex-lg-column justify-content-around" v-if="user.core_role_id < '11' && user.core_role_id > '16'">
      <!--div class="mb-3 d-none d-lg-block d-xl-table"></div-->

      <div v-if="user.core_role_id == '1'">
        <router-link to="/homerequest" class="menu-button">
          <span class="icon icon-table-edit"></span>
          <p class="mb-0 d-none d-lg-block">Nueva solicitud</p>
        </router-link>
      </div>

     <!-- <div v-if="user.core_role_id == '2' || user.core_role_id == '3' || user.core_role_id == '4'">
        <router-link to="/homeProcesses" class="menu-button">
          <span class="icon icon-table"></span>
          <p class="mb-0 d-none d-lg-block">Nuevo Proceso</p>
        </router-link>
      </div> -->

      <div v-if="user.core_role_id == '6'">
        <router-link to="/settle" class="menu-button">
          <span class="icon icon-table"></span>
          <p class="mb-0 d-none d-lg-block">Solicitudes</p>
        </router-link>
      </div>
      <div v-else-if="user.core_role_id == '8' || user.core_role_id == '9'">
        <router-link to="/listRP" class="menu-button">
          <span class="icon icon-table"></span>
          <p class="mb-0 d-none d-lg-block">Solicitudes</p>
        </router-link>
      </div>
      <div v-else>
        <router-link to="/solicitudes" class="menu-button">
          <span class="icon icon-table"></span>
          <p class="mb-0 d-none d-lg-block">Solicitudes</p>
        </router-link>
      </div>
      
      <router-link to="/dashboard" class="menu-button">
        <span class="icon icon-dashboard"></span>
        <p class="mb-0 d-none d-lg-block">Estadísticas</p>
      </router-link>
      
      <router-link to="/help" class="menu-button">
        <span class="icon icon-circle-help"></span>
        <p class="mb-0 d-none d-lg-block">Ayuda</p>
      </router-link>
      
      <div v-if="user.core_role_id == '1'">
        <router-link to="/editletter" class="menu-button">
          <span class="icon icon-layout-edit"></span>
          <p class="mb-0 d-none d-lg-block">Editar plantilla</p>
        </router-link>
      </div>
      <!--div v-if="user.core_role_id == '1'">
        <router-link to="/rightpetition" class="menu-button">
          <p class="mb-0 d-none d-lg-block">Derechos</p>
        </router-link>
      </div-->
      <footer class="w-100 position-absolute d-none d-lg-block">
        <img src="@/assets/images/icons/logo-dp.svg" alt="logo dp" />
      </footer>   
    </div>


    <!-- Propinas -->
    <div class="cont-buttons d-flex flex-lg-column justify-content-around" 
      v-if="user.core_role_id > '10' && user.core_role_id < 17">

      <div>
        <router-link to="/tipshiftReport" class="menu-button">
          <span class="icon icon-users"></span>
          <p class="mb-0 d-none d-lg-block">Reporte de turnos</p>
        </router-link>
      </div>

      <div>
        <router-link to="/tipsreporthistory" class="menu-button">
          <span class="icon icon-history"></span>
          <p class="mb-0 d-none d-lg-block">Historial de reportes</p>
        </router-link>
      </div>

      <div>
        <router-link to="/tips" class="menu-button">
          <span class="icon icon-money"></span>
          <p class="mb-0 d-none d-lg-block">Mis propinas</p>
        </router-link>
      </div>

      <div>
        <router-link to="/pointsale" class="menu-button" v-if="user.core_role_id==16">
          <span class="icon icon-office"></span>
          <p class="mb-0 d-none d-lg-block">Punto de venta</p>
        </router-link>
      </div>
      
      
      <router-link to="/help" class="menu-button">
        <span class="icon icon-circle-help"></span>
        <p class="mb-0 d-none d-lg-block">Ayuda</p>
      </router-link>
      
      <footer class="w-100 position-absolute d-none d-lg-block">
        <img src="@/assets/images/icons/logo-dp.svg" alt="logo dp" />
      </footer>   
    </div>
  </div>  
  <!-- #main-menu-bar -->  
</template>

<script>
import { mapState } from "vuex";
import serverConfig from "./../../services/config";
export default {
  name: "MainBarMenu",
  data() {
    return {
      serverPath: serverConfig.permisosURL,
    }
  },
  computed: {
    ...mapState("modCore", ["user"]),    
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