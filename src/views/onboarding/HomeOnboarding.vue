<template>
  <div id="page-onboarding" class="d-flex">
    <MainBarMenuV2 v-if="user.core_role_id > 10 && user.core_role_id < 21"/>
    <MainBarMenu v-if="user.core_role_id < 11 && user.core_role_id > 0"/>
  
    <OnboardinVP2 v-if="user.core_role_id > 10 && user.core_role_id < 21"/>
    <OnboardingVP1 v-if="user.core_role_id < 11 && user.core_role_id > 0"/>
  
    <!-- end -->
  <!-- #page-onboarding -->
  </div>
</template>

<script>
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import OnboardingVP1 from "../../components/onboarding/onboardingVP1.vue";
import OnboardinVP2 from "../../components/onboarding/onboardinVP2.vue";
export default {
    name: 'HomeOnboatding',
    components: {
     MainBarMenu,
     MainBarMenuV2,
     OnboardingVP1,
     OnboardinVP2,
     
    }
}
</script>

<style lang="scss">
</style>
