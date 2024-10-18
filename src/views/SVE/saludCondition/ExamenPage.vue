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
                  @click.prevent="backGes"
                >
                  Volver
                </button></label
              >
            </div>

            <div>
              <h1>Examen Médico general de Planta </h1>
              <div class="row">
                <div class="col-12">
                  <FormExamen />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import FormExamen from "./components/forms/FormExamen.vue";
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";
  export default {
    components: {
      FormExamen,
      HeaderV2: () => import("@/components/common/header/HeaderV2.vue"),
      MainBarMenuV2,
      HeadingUser,
    },
    data() {
      return {
        type: this.$route.params.type,
        category: this.$route.params.category,
      }
    },
    methods: {
      backGes() {
      const me = this;
        me.$router.push({
          name: "sve",
          params: {
            category: me.category,
            type: me.type,
          },
        });
      },
    }
  }
</script>

<style lang="scss" scoped>

</style>
