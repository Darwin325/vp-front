<template>
  <div class="row">
    <div class="col-12">
      <div class="cont-heading d-flex justify-content-between align-items-center">
        <h1 class="text-uppercase mb-0">{{title}}</h1>
        <div class="cont-user-info ml-3 d-flex align-items-center">
          <div class="cont-txt">
            <b-dropdown
              toggle-class="text-decoration-none"
              variant="link"
              size="lg"
              no-caret>
              <template #button-content>
                <p class="desc text-upercase mb-0" align="left">
                  {{ user.name }}
                  <img class="centerImg1" src="@/assets/images/icons/chevron-down.svg">
                  </p>
                <p class="desc text-upercase mb-0">{{ user.position }}</p>
              </template>
              <b-dropdown-item>
                <router-link to="/profile" class="menu-button">         
                  <p class="name text-capitalize mb-0">Configurar perfil</p>
                </router-link>
              </b-dropdown-item>
              <b-dropdown-item @click="closeSession">
                  <p class="name text-capitalize mb-0">Cerrar sesión</p>
              </b-dropdown-item>
            </b-dropdown>
          </div>
          <div class="cont-symbol">
            <b-button v-b-toggle.sidebar-right size="lg" variant="light">
              <span class="icon-bell"></span>
            </b-button>
            <b-sidebar id="sidebar-right" title="NOTIFICACIONES" right shadow>
              <div class="px-3 py-2">
                <div class="row">
                  <div class="col-3">
                    <b-button pill><b>Todo</b></b-button>
                  </div>
                  <div class="col-4">
                    <b-button pill><b>Hace 1 día</b></b-button>
                  </div>
                  <div class="col-4">
                    <b-button pill><b>Hace 2 días</b></b-button>
                  </div>
                </div>
              </div>
            </b-sidebar>
          </div>
        </div>
        <!-- .cont-user-info -->
      </div>
      <!-- .cont-heading -->
    </div>
    <!-- .col -->
  </div>
  <!-- .row -->
</template>

<script>
import { mapState, mapMutations } from "vuex";
import serverConfig from "./../../services/config";
export default {
  serverPath: serverConfig.permisosURL,
  name: "HeadingUser",
  props: {
    title: {
      type: String,
      default: "Virtual Partner",
    },
  },
  computed: {    
    ...mapState("modCore", ["user"]),
  },
  methods:{
    ...mapMutations("modCore", ["setUser"]),

    closeSession(){
      this.setUser('');
      localStorage.setItem('token', '');
      this.$router.push({ path: '/' });
    }
  }
};
</script>

<style lang="scss" scoped>
.cont-heading {
  h1 {
    font-size: 18px;

    @media (min-width: 768px) {
      font-size: 24px;
    }
  }

  .cont-user-info {
    .cont-txt {
      .name {
        color: #1c3a4e;
        font-weight: 500;
        font-size: 12px;
      }

      .desc {
        color: #454545;
        font-size: 10px;
      }
    }

    .cont-symbol {
      border-left: 1px solid #454545;
      padding: 0 10px;
      margin-left: 15px;
    }
  }
  .centerImg1 {
  width: 10px;
  height: 10px;
  //position: absolute;
  //left: 50%;
  top: 100%; 
  //margin-left: -8px;
  //margin-top: 8px;
  float: right;
  //clear: right;
  }
}
</style>