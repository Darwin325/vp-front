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
          <div class="col-md-12"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";
  export default {
    components: {
      HeaderV2: () => import("@/components/common/header/HeaderV2.vue"),
      MainBarMenuV2,
      HeadingUser,
    },
  }
</script>

<style lang="scss" scoped>

</style>