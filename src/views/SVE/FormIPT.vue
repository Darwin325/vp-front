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
              <FormSectionFirst @changeFirstForm="changeFirstForm" />
            </div>
            <div class="mb-5">
              <TabsComponent @saveQuestion="saveQuestion" :isQuestionsFirst="isQuestionsFirst" :isBusy="isBusy" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { saveQuestion } from "@/services/health-tracker/ges/service";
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
      isBusy: false,
      formData: {
        inspection_by: "",
        tool_list: "",
        material_list: "",
        observation: "",
        work_analysis_file: null,
        answers: [],
      },
    };
  },
  computed: {
    isQuestionsFirst() {
      const me = this;
      return me.formData.inspection_by !== "" && me.formData.tool_list !== "" && me.formData.material_list !== "";
    }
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
    changeFirstForm(data) {
      const me = this;
      me.formData = { ...me.formData, ...data };
    },
    async saveQuestion(data) {
      const me = this;
      me.isBusy = true;
      me.formData = { ...me.formData, ...data };
      console.log(me.formData)
      const formData = new FormData();
      formData.append("inspection_by", me.formData.inspection_by);
      formData.append("tool_list", me.formData.tool_list);
      formData.append("material_list", me.formData.material_list);
      formData.append("observation", me.formData.observation);
      formData.append("work_analysis_file", me.formData.work_analysis_file);
      formData.append("answers", me.formData.answers);
      try {
        const res = await saveQuestion(me.id, formData);
        console.log(res)
      } catch (error) {
        console.log(error);
        me.$bvToast.toast("Error en el servidor, vuelve a intentarlo", {
          title: "Error al guardar Formulario",
          autoHideDelay: 3000,
          appendToast: true,
          variant: "danger",
          solid: true,
        });
      } finally {
        me.isBusy = false;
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
