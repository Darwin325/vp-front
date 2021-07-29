<template>
  <div id="allsettings" class="d-flex">
    <MainBarMenu />
    <div class="layout-content container-fluid">
      <HeadingUser />
      <div class="row">
          <div class="col-xs-12 col-md-8 col-lg-8 mx-auto">
            <b-tabs content-class="mt-3">
                <b-tab title="Acerca de los ajustes" active><p>Acerca de los ajustes</p></b-tab>
                <b-tab title="Ajuste de puntajes"><p>Ajuste de puntajes</p></b-tab>
                <b-tab title="Actualización de la información"><UpdateInfo/></b-tab>
            </b-tabs>
          </div>
      </div>
    </div>
  </div>
  <!-- #page-onboarding -->
</template>

<script>
import MainBarMenu from "../../components/layouts/MainBarMenu.vue";
import HeadingUser from "../../components/user/HeadingUser.vue";
import UpdateInfo from "../platformsettings/updateInfo.vue"

export default {
    name: "AllSettings",
    components: {
    MainBarMenu,
    HeadingUser,
    UpdateInfo
  },
}
</script>

<style lang="scss">
#allsettings{
    .nav-tabs{
        a{
            color:black;
            padding: 5px 15px;
        }
        a.active {
            background: rgba(38, 152, 135, 0.06);
            border-radius: 4px;
            border: 0;
            border-bottom: solid 3px;
            border-color: #269887;
    }
    }
}

</style>