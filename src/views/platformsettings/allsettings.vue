<template>
  <div id="allsettings" class="d-flex">
    <MainBarMenuV2 />
    <div class="layout-content container-fluid">
      <HeadingUser />
      <div class="row-center">
          <div class="col-xs-12 col-md-8 col-lg-8 mx-auto">
            <b-tabs content-class="mt-3">
                <b-tab title="Cómo Funciona" active><p>Cómo Funciona</p></b-tab>
                <b-tab title="Ajuste de puntajes"><p><UpdatePoints/></p></b-tab>
                <b-tab title="Actualización de la información"><UpdateInfo/></b-tab>
            </b-tabs>
          </div>
      </div>
    </div>
  </div>
  <!-- #page-onboarding -->
</template>

<script>
import MainBarMenuV2 from "../../components/layouts/MainBarMenuV2.vue";
import HeadingUser from "../../components/user/HeadingUser.vue";
import UpdateInfo from "../platformsettings/updateInfo.vue"
import UpdatePoints from "../platformsettings/updatePoints.vue"

export default {
    name: "AllSettings",
    components: {
    MainBarMenuV2,
    HeadingUser,
    UpdateInfo,
    UpdatePoints,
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