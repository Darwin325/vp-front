<template>
  <div id="page-alldemands" class="d-flex">
    <MainBarMenu />
    <div class="layout-content container-fluid">
      <HeadingUser />
      <div class="row"></div>
      <!-- .row -->
    </div>
    <!-- .layout-content -->
  </div>
  <!-- #page-alldemands -->
</template>

<script>
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";

export default {
  name: "AllDemands",
  components: {
    MainBarMenu,
    HeadingUser,
  },
};
</script>

<style lang="scss" scoped>
#page-alldemands {
}
</style>