<template>
  <div id="novelties" class="d-flex">
    <MainBarMenuV2 />
    <div class="layout-content container-fluid">
      <HeadingUser />
      <div class="row-center">
        <div class="col-xs-12 col-md-8 col-lg-8 mx-auto">
          <b-tabs content-class="mt-3">
            <b-tab title="Novedades"
              ><p><Tipspayrollnews /></p
            ></b-tab>
            <b-tab title="Entrenamientos"><Training /></b-tab>
            <b-tab title="Reemplazo extendido"
              ><Trainingextended
            /></b-tab>
          </b-tabs>
        </div>
        <div class="col-xs-12 col-md-8 col-lg-8 mx-auto">
          <b-form-checkbox
            v-model="checkedExtended"
            name="check-button"
            switch
            size="lg"
          >
            ¿Requieres agregar un reemplazo extendido?
          </b-form-checkbox>
          <div class="row" v-if="checkedExtended">
            <TrainingextendedForm />
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- #page-onboarding -->
</template>

<script>
import MainBarMenuV2 from "../../components/layouts/MainBarMenuV2.vue";
import HeadingUser from "../../components/user/HeadingUser.vue";
import Tipspayrollnews from "../novelties/tipspayrollnews.vue";
import Training from "../payRollNews/training.vue";
import Trainingextended from "../payRollNews/trainingextended.vue";
import TrainingextendedForm from "../payRollNews/trainingextendedform.vue";
//import DeleteRow from "@/components/datatables/DeleteRow.vue";

export default {
  name: "novelties",
  components: {
    MainBarMenuV2,
    HeadingUser,
    Training,
    Trainingextended,
    Tipspayrollnews,
    TrainingextendedForm
  },
  data() {
    return {
      checkedExtended: true
    };
  },
};
</script>

<style lang="scss">
#novelties {
  .nav-tabs {
    a {
      color: black;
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