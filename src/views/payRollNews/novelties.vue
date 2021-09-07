<template>
   <div id="novelties" class="d-flex">
    <MainBarMenu />
    <div class="layout-content container-fluid">
      <HeadingUser />
      <div class="row-center">
          <div class="col-xs-12 col-md-8 col-lg-8 mx-auto">
            <b-tabs content-class="mt-3">
                <b-tab title="Novedades"><p>aqui se pone el view Gustavo</p></b-tab>
                <b-tab title="Entrenamientos"><Training/></b-tab>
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
import Training from "../payRollNews/training.vue";
export default {
    name: "novelties",
    components: {
    MainBarMenu,
    HeadingUser,
    Training
  },
}
</script>

<style lang="scss">
#novelties{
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