<template>
  <layout headerTitle="Sistema de vigilancia epidemiológico">
    <template #container>
      <b-row class="pt-4 pb-5">
        <b-col cols="12">
          <img alt="group"
          :src="require('@/assets/modules/health-tracker/icon/group.svg')"/>
          <strong>Nuevo diagnóstico - Detalle de la enfermedad</strong>
        </b-col>
      </b-row>

      <!-- opciones -->
      <b-tabs content-class="mt-3 mb-5" align="left" id="tabs-diagnostic-log">
        <b-tab title="Caracterización" active>
          <CreateCharacterization />
        </b-tab>
        <b-tab title="Calificación">
        </b-tab>
      </b-tabs>

    </template>
  </layout>
</template>

<script>
export default {
  name: 'create'
  , components: {
    layout: () => import('@/layouts/modules/health-tracker/v2/app.vue')
    , CreateCharacterization: () => import('@/components/Modules/HealthTracker/V2/DiagnosticLog/CreateCharacterization/CreateCharacterization.vue')
  }
  , data: () => ({
    is_active_class: 0
  })
  , computed: {
    employeeId () {
      return (parseInt(this.$route.params.employee_id || '0'))
    }
  }
  , beforeMount () {
     if (this.employeeId < 1) return this.$router.push({ name: 'errorPage', params:  { code: 400 } })
  }
}
</script>

<style lang="scss">
#tabs-diagnostic-log {
  .nav-tabs {
    border: 1px solid #5D5FEF !important;
    width: fit-content;
    padding: 2px;
    border-radius: 50px;

    a {
      color: rgb(84, 110, 122) !important;
      //padding: 5px 15px;
      margin: 0;
      padding: 8px 16px !important;;
    }

    a.active {
      background: #5D5FEF;
      border-radius: 50px;
      color: #ffffff !important;
      border-bottom: solid 3px;
      border-color: #7A7CFF;
      padding: 8px 16px !important;;
    }

    a:hover {
      text-decoration: none;
      border: none;
      padding: 8px 16px !important;;
    }
  }
}
</style>