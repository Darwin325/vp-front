<template>
  <div id="main-menu-bar" class="text-center">
    <div class="cont-frist-icon mt-0 mb-0 d-none d-lg-block">
      <span class="icon-happy-message"></span>
    </div>
    
    <div class="cont-buttons d-flex flex-lg-column justify-content-around">
      <div class="separator mb-3 d-none d-lg-block"></div>

      <div v-if="user.core_role_id == '1'">
        <router-link to="/homerequest" class="menu-button">
          <span class="icon icon-table-edit"></span>
          <p class="mb-0 d-none d-lg-block">Nueva solicitud</p>
        </router-link>
      </div>

      <div v-if="user.core_role_id == '5'">
        <router-link to="/settle" class="menu-button">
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
        <p class="mb-0 d-none d-lg-block">Dashboard</p>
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
        <router-link to="/settle" class="menu-button">
          <p class="mb-0 d-none d-lg-block">Radicación</p>
        </router-link>
      </div-->
      <footer class="w-100 position-absolute d-none d-lg-block">
        <img src="@/assets/images/icons/logo-dp.svg" alt="logo dp" />
      </footer>
    </div>
    <div>
        <b-modal 
          ref="my-modal" 
          hide-footer 
          centered 
          title="Atención al mensaje:"
          no-close-on-backdrop
          @hidden="hideModal">
          <div class="d-block text-center">
            <h3>{{this.msjModal}}</h3>
          </div>
          <b-button class="mt-3" variant="outline-danger"
            block 
            @click="hideModal">
              Cerrar
          </b-button>
        </b-modal>
      </div>
  </div>
  <!-- #main-menu-bar -->
</template>

<script>
import { mapState,mapGetters,mapActions } from "vuex";
import serverConfig from "./../../services/config";
export default {
  name: "MainBarMenu",
  data() {
    return {
      msjModal: '',
      serverPath: serverConfig.permisosURL,
    }
  },
  mounted() {
    setTimeout(() => {
      
      /*this.actGetProfile(this.user.id).then(() =>{
                  
                })
                .catch((response) => {
                  alert(JSON.stringify(this.getUser(response)));
                  //alert(JSON.stringify(this.getUser()));
                  if (response.error.trace.function === "unauthenticated") {
                    this.showModal('Su sesión ha terminado, por favor vuelva a ingresar',1);
                    this.$router.push({ path: "/" });
                  }
                });*/
    }, 500);
  },

  computed: {
    ...mapState("modCore", ["user"]),    
  },

  methods:{
    ...mapGetters("modCore", ["getUser"]),
    ...mapActions("modCore", ["actGetProfile"]),

    showModal(msj,flag) {
      this.msjModal = msj;
      this.flagPath = flag;
      this.$refs['my-modal'].show()
    },
    hideModal() {
      this.$refs['my-modal'].hide()
      if(this.flagPath == 1){
        this.$router.push({ path: '/' });
      }
    },
  },
};
</script>

<style lang="scss" scoped>
#main-menu-bar {
  width: 100%;
  background-color: #1c6776;
  border-radius: 5px 5px 0 0;
  color: #ffffff;
  position: -webkit-sticky;
  position: sticky;
  top: 15px;
  z-index: 50;
  bottom: 0;
  left: 0;
  height: 50px;

  .cont-frist-icon {
    font-size: 40px;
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
    position: sticky;
    border-radius: 5px;
  }
}
</style>