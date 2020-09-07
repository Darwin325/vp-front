<template>
  <div class="d-flex" id="page-dashboard">
    <MainBarMenu />
    <div class="layout-content container-fluid">
      <HeadingUser title="Dashboard" />
    </div>
    <!-- .layout-content -->
  </div>
  <!-- #page-dashboard -->
</template>

<script>
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";

export default {
  name: "Dashboard",
  components: {
    MainBarMenu,
    HeadingUser,
  },
};
</script>

<style lang="scss">
</style>