<template>
  <div id="ges-detail" class="d-flex">
    <MainBarMenuV2 />
    <div class="header-top">
      <div class="container-fluid">
        <HeadingUser />
      </div>
    </div>
    <div class="layout-content container-fluid mt-5">
      <div class="row p-2 mx-auto">
        <header-v2 :title="'Sistema de vigilancia epidemiológico'" />
        <div class="row w-100 mt-5">
          <div class="col-md-12">
            <div style="display: flex; left: 15px; margin-bottom: 10px">
              <label class="mr-2 breadcrumb-link"
                ><button
                  class="mt-0 p-0 pb-1 d-flex align-items-center breadcrumb-link back"
                  style="
                    border: none;
                    background-color: transparent;
                    font-size: 16px;
                  "
                  @click.prevent="() => $router.push('/sve')"
                >
                  Todos los Ges
                </button></label
              >
            </div>

            <div>
              <b-overlay :show="loading" rounded="sm">
                <template #overlay>
                  <OverlayButton clase="overlay-md"> </OverlayButton>
                </template>
                <info-ges
                  :getProcessingEmployees="getProcessingEmployees"
                  @updateGES="updateGES"
                />
              </b-overlay>

              <b-tabs content-class="mt-5" v-model="tabIndex">
                <b-tab title="Información de personas">
                  <table-info-person
                    :ges="ges"
                    @savePersonIpt="savePersonIpt"
                    :isLoadingEmployeeIpt="isLoadingEmployeeIpt"
                    :isIpt="isIpt"
                  />
                </b-tab>
                <b-tab title="Historial de modificaciones">
                  <div v-if="isVisibledHistory">
                    <table-history />
                  </div>
                </b-tab>
                <b-tab title="Personas seleccionadas para IPT" v-if="isIpt">
                  <table-person-selected-ipt
                    v-if="tabIndex === 2 ? true : false"
                  />
                </b-tab>
              </b-tabs>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- 3 MODAL PROCESO EXITOSO  -->
    <modal-success :messageModal="messageModal" :getUsersNotAdded="{}" />
  </div>
</template>

<script>
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";
import { mapGetters, mapActions, mapState } from "vuex";
import OverlayButton from "@/components/core/overlay/overlay-button.vue";
import TablePersonSelectedIpt from "./components/TablePersonSelectedIpt.vue";
import InfoGes from "./components/detailGes/InfoGes.vue";
import TableInfoPerson from "./components/detailGes/TableInfoPerson.vue";
import TableHistory from "./components/detailGes/TableHistory.vue";
import ModalSuccess from "./modals/ModalSuccess";
import { getEmployeesIpt } from "@/services/health-tracker/ges/service";

export default {
  components: {
    HeaderV2: () => import("@/components/common/header/HeaderV2.vue"),
    MainBarMenuV2,
    HeadingUser,
    OverlayButton,
    TablePersonSelectedIpt,
    InfoGes,
    TableInfoPerson,
    TableHistory,
    ModalSuccess,
  },
  data() {
    return {
      tabIndex: 0,
      id: this.$route.params.id,
      messageModal:
        "Recuerda por favor diligenciar el formulario de IPT por cada uno de los trabajadores",
      isIpt: false,
      isLoadingEmployeeIpt: false,
    };
  },
  computed: {
    ...mapGetters("htGes", ["getProcessingEmployees"]),
    ...mapState("modSVE", ["ges", "loading"]),
    isVisibledHistory() {
      const me = this;
      return me.tabIndex === 1 ? true : false;
    },
  },
  methods: {
    ...mapActions("modSVE", ["actGetGES"]),
    ...mapActions("htGes", ["indexEmployee", "updateStateEmployee"]),

    async getGes(id) {
      const me = this;
      me.updateStateEmployee();
      me.actGetGES(id).then(async () => {
        await me.indexEmployee({ id: me.ges.id });
        if (me.ges.ipts > 0) me.getEmployeesIpt();
      });
    },
    async getEmployeesIpt() {
      const me = this;
      me.isLoadingEmployeeIpt = true;
      const params = {
        page: me.page,
      };
      try {
        const { data } = await getEmployeesIpt(me.id, params);
        me.isIpt = data?.data?.length > 0 ? true : false;
      } catch (error) {
        console.log(error);
      } finally {
        me.isLoadingEmployeeIpt = false;
      }
    },
    updateGES() {
      const me = this;
      me.getGes(me.id);
    },
    savePersonIpt() {
      const me = this;
      me.tabIndex = 2;
    },
  },
  mounted() {
    const me = this;
    me.getGes(me.id);
  },
};
</script>

<style lang="scss">
.back {
  background-color: white;
  border: none;
}
</style>
