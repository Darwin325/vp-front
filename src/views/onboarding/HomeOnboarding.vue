<template>
  <div id="page-onboarding" class="d-flex">
    <MainBarMenuV2 v-if="user.core_role_id > 10 && user.core_role_id < 21" />
    <MainBarMenu v-if="user.core_role_id < 11 && user.core_role_id > 0" />
    <div class="layout-content container-fluid">
     <HeadingUser />
    <div   v-if="user.core_role_id > 10 && user.core_role_id < 21" >
      <OnboardinVP2 />
     </div>
    <div  v-if="user.core_role_id < 11 && user.core_role_id > 0" >
      <!--OnboardingVP1 /-->
     </div>
 
  </div>
  </div>
    <!-- .layout-content -->
</template>
 
<script>
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";


import { mapActions, mapState, mapGetters } from "vuex";

import serverConfig from "@/services/config";
import OnboardinVP2 from "@/components/onboarding/onboardinVP2.vue";
//import OnboardingVP1 from "@/components/onboarding/onboardingVP1.vue";

export default {
  name: "HomeOnBoarding",
  components: {
    MainBarMenu,
    MainBarMenuV2,
    HeadingUser,

    OnboardinVP2,
    //OnboardingVP1
},
  data() {
    return {
      serverPath: serverConfig.permisosURL,
      error: {
        flag: false,
        class: "", //is-valid
        message: "",
      },
      success: {
        flag: false,
        class: "", //is-invalid
        message: "",
      },
      slide: 0,
      sliding: null,
      onboardingData: [],
    };
  },
  created() {
    this.actUser();
  },
  async beforeMount() {
    await this.getCount();
    await this.actGetOnboarding(this.user.core_role_id)
      .then(() => {
        this.onboardingData = this.onboarding.data;
      })
      .catch((response) => {
        this.error.flag = true;
        this.error.class = "is-invalid";
        this.error.message =
          "No se pudo conectar al servicio: error: " + response;
      });
    this.actUserLocalStorage();
    this.modalNPS();
  },

  computed: {
    ...mapState("modCore", ["user", "onboarding", "loadingOn"]),
    ...mapState("modCore", ["userData"]),
    ...mapGetters("modLicenseTickets", ["getterTicket"]),
  },

  methods: {
    ...mapActions("modCore", [
      "actGetOnboarding",
      "actUser",
      "actUserLocalStorage",
    ]),
    ...mapActions("modLicenseTickets", ["getCount"]),

    onSlideStart() {
      this.sliding = true;
    },
    onSlideEnd() {
      this.sliding = false;
    },
    modalNPS(){
      if(this.validateNPS(this.user)){
        window.test(this.user.sharp_id);
      }
    },

    validateNPS(user){
      if(
        typeof user === 'object' &&
        user.sharp_id !== null &&
        user.sharp_id.length < 9
      )
        return true;

      return false;
    }
  },
};

</script>