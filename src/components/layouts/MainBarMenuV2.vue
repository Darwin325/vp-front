<template>  
  <div id="main-menu-bar" class="text-center">
    <div class="cont-frist-icon mt-0 mb-0 d-none d-lg-block">
      <router-link to="/on-boarding">
        <img src="@/assets/images/icons/logovp.svg" width="100%" />
      </router-link>
    </div>
    <!-- Propinas -->
    <div class="cont-buttons d-flex flex-lg-column justify-content-around">

      <div v-if="user.core_role_id > 10 && user.core_role_id <17">
        <div>
          <router-link to="/tipshiftReport" class="menu-button" v-if="user.core_role_code == 'manager' || user.core_role_code == 'supervisor-bodegas'">
            <span class="icon icon-users"></span>
            <p class="mb-0 d-none d-lg-block">Reporte de turnos</p>
          </router-link>
        </div>

        <div>
          <router-link to="/generalsiesareport" class="menu-button" v-if="user.core_role_code == 'nomina'">
            <span class="icon icon-download"></span>
            <p class="mb-0 d-none d-lg-block">Reportes</p>
          </router-link>
        </div>

        <div>
          <router-link to="/tipsfileUpload" class="menu-button" v-if="user.core_role_code == 'tesoreria'">
            <span class="icon icon-upload"></span>
            <p class="mb-0 d-none d-lg-block">Carga de archivos</p>
          </router-link>
        </div>

        <div>
          <router-link to="/novelties" class="menu-button" v-if="user.core_role_code == 'jefe-zona'">
            <span class="icon icon-spinner9"></span>
            <p class="mb-0 d-none d-lg-block">Novedades de nomina</p>
          </router-link>
        </div>

        <div>
          <router-link to="/reporttips" class="menu-button" v-if="user.core_role_code == 'jefe-zona'">
            <span class="icon icon-newspaper"></span>
            <p class="mb-0 d-none d-lg-block">Consulta de reportes</p>
          </router-link>
        </div>

        <!--<div>
          <router-link to="/tipshiftReport" class="menu-button" v-if="user.core_role_id == 14">
            <span class="icon icon-download"></span>
            <p class="mb-0 d-none d-lg-block">Reportes</p>
          </router-link>
        </div>-->

        <div>
          <router-link to="/tipsreporthistory" class="menu-button" v-if="user.core_role_code == 'manager' || user.core_role_code == 'supervisor-bodegas'">
            <span class="icon icon-history"></span>
            <p class="mb-0 d-none d-lg-block">Historial de reportes</p>
          </router-link>
        </div>

        <div>
          <router-link to="/pointsale" class="menu-button" v-if="user.core_role_code=='supervisor-bodegas'">
            <span class="icon icon-office"></span>
            <p class="mb-0 d-none d-lg-block">Puntos de ventas</p>
          </router-link>
        </div>

        <div>
          <router-link to="/tipsemployee" class="menu-button" v-if="user.core_role_code == 'manager' || user.core_role_code == 'jefe-zona' || user.core_role_code == 'supervisor-bodegas' || user.core_role_code == 'trabajador'">
            <span class="icon icon-money"></span>
            <p class="mb-0 d-none d-lg-block">Mis propinas</p>
          </router-link>
        </div>

        <div>
          <router-link to="/reporttips" class="menu-button" v-if="user.core_role_code == 'nomina'">
            <span class="icon icon-money"></span>
            <p class="mb-0 d-none d-lg-block">Consulta de propinas</p>
          </router-link>
        </div>

        <div>
          <router-link to="/allsettings" class="menu-button" v-if="user.core_role_code == 'nomina'">
            <span class="icon icon-pencil"></span>
            <p class="mb-0 d-none d-lg-block">Ajuste de la plataforma</p>
          </router-link>
        </div>

        
        
        
        <router-link to="/help" class="menu-button">
          <span class="icon icon-circle-help"></span>
          <p class="mb-0 d-none d-lg-block">Ayuda</p>
        </router-link>
      </div>

      <!-- HEALTH TRACKER -->

      <div v-if="user.core_role_id > 16 && user.core_role_id < 21 || user.core_role_code == 'business-partner'">

        <router-link v-if="user.core_role_id==17" to="/infoManagment" class="menu-button">
          <img class="mb-2" width="50%" src="@/assets/images/icons/edit.svg">
          <p class="mb-0 d-none d-lg-block">Gestión de la Info.</p>
        </router-link>

        <router-link v-if="user.core_role_id==18" to="/uploadFiles" class="menu-button">
          <img class="mb-2" width="50%" src="@/assets/images/icons/archive.svg">
          <p class="mb-0 d-none d-lg-block">Carga de archivos</p>
        </router-link>

        <router-link to="/employee" class="menu-button">
          <img class="mb-2" width="50%" src="@/assets/images/icons/medic-concepts.svg">
          <p class="mb-0 d-none d-lg-block">Conceptos médicos</p>
        </router-link>

        <router-link v-if="user.core_role_id==17" to="/sve" class="menu-button">
          <img class="mb-2" width="50%" src="@/assets/images/icons/notepad.svg">
          <p class="mb-0 d-none d-lg-block">SVE</p>
        </router-link>

        <router-link v-if="user.core_role_id==18 || user.core_role_id == 2" to="/resumeAbs" class="menu-button">
          <img class="mb-2" width="50%" src="@/assets/images/icons/document.svg">
          <p class="mb-0 d-none d-lg-block">Informes</p>
        </router-link>

       <!-- MENU ASIGNADO DE LA CARGA DE FOTOS Y TELEFONOS -->

      <div v-if="userData.responsible_upload_photos">
        <router-link to="/uploadPhotos" class="menu-button">
          <img class="p-0 mx-auto mb-3" src="@/assets/images/icons/photo.svg">
          <p class="mb-0 d-none d-lg-block">Carga de fotografías</p>
        </router-link>
      </div>

      <div v-if="userData.responsible_upload_phones">
        <router-link to="/uploadPhones" class="menu-button">
          <img class="p-0 mx-auto mb-3" src="@/assets/images/icons/phone.svg">
          <p class="mb-0 d-none d-lg-block">Teléfono de contacto</p>
        </router-link>
      </div>

        <div>
        <a class="menu-button" href="https://anheuserbuschinbev.sharepoint.com/sites/PeopleparaPeople" target="blanck">
          <img class="p-0 mx-auto" src="@/assets/images/icons/Group.svg" width="80%">
        </a>
        </div>

        <!-- <router-link to="/help" class="menu-button">
          <span class="icon icon-circle-help"></span>
          <p class="mb-0 d-none d-lg-block">Ayuda</p>
        </router-link> -->

      </div>
      
      <footer class="w-100 position-absolute d-none d-lg-block">
        <img src="@/assets/images/icons/logo-dp.svg" alt="logo dp" />
      </footer>   
    </div>
  </div>  
  <!-- #main-menu-bar -->  
</template>

<script>
import { mapState,mapActions } from "vuex";
import serverConfig from "../../services/config";
export default {
  name: "MainBarMenuV2",
  data() {
    return {
      serverPath: serverConfig.permisosURL,
    }
  },
  computed: {
    ...mapState("modCore", ["user","userData"]),    
  },
  methods: {
    ...mapActions("modCore", ["actUserLocalStorage"]),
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