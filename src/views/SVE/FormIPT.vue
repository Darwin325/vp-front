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
                  @click.prevent="
                    () =>
                      $router.push({
                        name: 'detailSve',
                        params: { id: ges_id },
                      })
                  "
                >
                  Volver al GES
                </button></label
              >
            </div>
            <div class="mb-5">
              <ProfileEmployee :employee="employee" :loading="loading" />
            </div>
            <div class="mb-5">
              <FormSectionFirst />
            </div>
            <div class="mb-5">
              <TabsComponent />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import ApiPermisos from "@/services/apiPermisos";
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";
import ProfileEmployee from "./components/formIpt/ProfileEmployee.vue";
import FormSectionFirst from "./components/formIpt/FormSectionFirst.vue";
import TabsComponent from "./components/formIpt/TabsComponent.vue";

export default {
  components: {
    HeaderV2: () => import("@/components/common/header/HeaderV2.vue"),
    MainBarMenuV2,
    HeadingUser,
    ProfileEmployee,
    FormSectionFirst,
    TabsComponent,
  },
  data() {
    return {
      id: this.$route.params.id,
      ges_id: this.$route.params.ges_id,
      employee: {},
      loading: true,
    };
  },
  methods: {
    async loadProfileEmployee() {
      const me = this;
      me.loading = true;
      try {
        const { data } = await ApiPermisos.getEmployeeInfo(me.id);
        me.employee = data?.employee;
      } catch (error) {
        console.log(error);
      } finally {
        me.loading = false;
      }
    },
  },
  mounted() {
    const me = this;
    me.loadProfileEmployee();
  },
};
</script>

<style lang="scss">
.breadcrumb-link {
  color: #5d5fef;
  font-family: "Ubuntu";
  font-style: normal;
  font-weight: 700;
  font-size: 12px;
  line-height: 16px;
  margin-top: 0.125em;
}
.card-form-section {
  // background-color: white;
  border-radius: 8px;
  padding: 16px;
  // box-shadow: 0 0rem 0.5rem rgba(0, 0, 0, 0.175);
  border: 1px solid #CFD8DC;
}
</style>
