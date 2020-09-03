<template>
  <div id="main-menu-bar" class="h-100vh d-none d-lg-block text-center position-relative">
    <div class="cont-frist-icon mt-3 mb-4">
      <span class="icon-happy-message"></span>
    </div>
    <div class="cont-buttons">
      <div class="separator mb-3"></div>
      <router-link to="#" class="menu-button">
        <span class="icon icon-table-edit"></span>
        <p class="mb-0">Nueva solicitud</p>
      </router-link>
      <router-link to="#" class="menu-button">
        <span class="icon icon-table"></span>
        <p class="mb-0">Solicitudes</p>
      </router-link>
      <router-link to="#" class="menu-button">
        <span class="icon icon-dashboard"></span>
        <p class="mb-0">Dashboard</p>
      </router-link>
      <router-link to="#" class="menu-button">
        <span class="icon icon-circle-help"></span>
        <p class="mb-0">Ayuda</p>
      </router-link>
      <router-link to="#" class="menu-button">
        <span class="icon icon-table-edit"></span>
        <p class="mb-0">Editar plantilla</p>
      </router-link>
      <footer class="w-100 position-absolute">
        <img src="@/assets/images/icons/logo-dp.svg" alt="logo dp" />
      </footer>
    </div>
  </div>
  <!-- #main-menu-bar -->
</template>

<script>
export default {
  name: "MainBarMenu",
};
</script>

<style lang="scss" scoped>
#main-menu-bar {
  width: 86px;
  background-color: #1c6776;
  border-radius: 5px;
  color: #ffffff;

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
      padding: 15px 5px;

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
    }
  }

  footer {
    background: #1c3a4e;
    border-radius: 5px;
    left: 0;
    bottom: 0;
    padding: 15px 5px;
  }
}
</style>