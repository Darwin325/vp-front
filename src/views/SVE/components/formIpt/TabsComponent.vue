<template>
  <div>
    <b-tabs v-model="tabIndex" class="tabs-section-form-ipt">
      <b-tab title="Aspecto a evaluar">
        <FormSection />
      </b-tab>
      <b-tab title="Aspecto a evaluar del ambiente">Tab contents 2</b-tab>
      <b-tab title="Carga física del trabajo">Tab contents 3</b-tab>
    </b-tabs>
  </div>
</template>

<script>
import FormSection from "./FormSection.vue";
export default {
  components: {
    FormSection,
  },
  data() {
    return {
      tabIndex: 0,
    };
  },
};
</script>

<style lang="scss">
.tabs-section-form-ipt .nav-tabs {
  background: white !important;
  padding: 4px !important;
  border-radius: 30px !important;
  align-items: center !important;
  border: 1px solid #c9caff !important;
}

.tabs-section-form-ipt .nav-tabs .nav-item a {
  color: #546e7a !important;
  font-weight: 700 !important;
  margin-bottom: 0 !important;
}

.tabs-section-form-ipt .nav-tabs .nav-item a {
  border: none !important;
}

.tabs-section-form-ipt .nav-tabs .nav-item a.active {
  background-color: #5d5fef !important;
  color: white !important;
  padding: 8px 16px 8px 16px !important;
  border-radius: 30px !important;
  border-bottom: 0 !important;
}
</style>
