<template>
  <div id="diagnosticsForm">
    <worker-data @change:employee="changedEmployee"/>

    <template v-if="showInformation">
      <worker-information :id="id_selected_employee"/>

      <b-row class="mt-5">
        <b-col cols="auto" class="mr-auto">
          <strong>Diagnosticos registrados</strong>
        </b-col>
        <b-col cols="auto">
          <button v-if="canWithCode('oh-analyst')"
                  class="button-v2 primary new-responsive"
                  @click.prevent="$router.push({
                    name: 'sveDiagnosticsRegisterCreate'
                    , params: { employee_id: id_selected_employee}
                  })">
            <strong>
              Agregar nuevo diagnóstico
            </strong>
            <span>
              <img class="centerImg1 ml-2"
                   src="@/assets/modules/health-tracker/icon/more.svg"
                   width="21px"
                   alt="icon-more"/>
            </span>
          </button>
        </b-col>
      </b-row>

      <data-table class="mt-3"
                  :id="id_selected_employee"/>
    </template>

    <template v-else>
      <b-col cols="12" sm="6" class="mt-5 text-center">
        <img class="centerImg1"
             src="@/assets/modules/health-tracker/img/pill.svg"
             width="50%"
             alt="logo">
      </b-col>
    </template>
</div>
</template>

<script>

export default {
    name: "diagnosticsForm"
    , components: {
        WorkerData: () => import('@/components/Modules/HealthTracker/V2/Common/WorkerData/WorkerData.vue')
        , WorkerInformation: () => import('@/components/Modules/HealthTracker/V2/Common/WorkerInformation/WorkerInformation.vue')
        , DataTable: () => import('@/components/Modules/HealthTracker/V2/DiagnosticLog/DataTable/DataTable.vue')
    }
    , data: () => ({
      id_selected_employee: 0
    })
    , computed: {
       showInformation () {
          return (this.id_selected_employee > 0)
      }
    }
   , methods: {
      changedEmployee ({ id }) {
         this.id_selected_employee = id
      }
    }
}
</script>

<style lang="scss" />