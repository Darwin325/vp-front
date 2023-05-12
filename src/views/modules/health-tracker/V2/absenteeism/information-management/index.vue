<template>
  <div id="absenteeismIndex" class="d-flex">
    <MainBarMenuV2 />
    <div class="header-top">
      <div class="container-fluid">
        <HeadingUser />
      </div>
    </div>
    <div class="layout-content container-fluid mt-5">

      <header-v2 title="Gestión de la Información ausentismos" />
      <div class="row">
        <div class="col-12 mt-4">
          <AbsFilters
              @change:operations="changedOperations"
              @change:sites="changedSites"
              @change:reasonNames="changedReasonNames"
              @change:date="changedDate"
              @change:employees="changedEmployees"
              :errors="errors"/>
        </div>
        <div class="col-12">
          <div>
            <b-tabs
                content-class="mt-3">
              <b-tab title="Diagnósticos" active>
                <b-card-text>
                  <div class="content-total">
                    Total de ausentimos registrados: 80
                  </div>
                  <div class="content-generic pb-4">
                    Ausentismos por diagnóstico
                    <span>
                      Selecciona algún diagnóstico
                    </span>
<!--                    <DiagnosticGraph />-->
                    <div class="content-generic">
<!--                      <TableInformationAbs />-->
                    </div>
                  </div>
                </b-card-text>
              </b-tab>
              <b-tab title="Tipo de ausentismos">
                <b-card-text>
                <div class="content-generic">
                  <TypeAbsenteeism
                      :totalAbsenteeism="getTypesAbsenteeism"
                      :loading="processingTypeAbsenteeism"
                      @clicked:absenteeism="clickInAbsenteeism"
                  />
                </div>
                <div class="content-generic">
                  <TableInformationAbs
                      :dataOfTable="getTypesAbsenteeismEmployees"
                      :processing="processingTypeAbsenteeismTable"
                      @change:page="changedPageTypeAbsenteeismTable"/>
                </div>
              </b-card-text>
              </b-tab>
              <b-tab title="Emisor de ausencia">
                <b-card-text>
                  <div class="content-generic">
                    <TypeAbsenteeism
                        :totalAbsenteeism="getAbsenceSenders"
                        :loading="processingAbsenceSender" />
                  </div>
<!--                  <div class="content-generic">-->
<!--                   <TableInformationAbs />-->
<!--                  </div>-->
                </b-card-text>
              </b-tab>
              <b-tab title="Tiempo de ausencia">
                <b-card-text>Tab contents 10</b-card-text>
              </b-tab>
            </b-tabs>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import {
  mapActions
  ,mapGetters
} from 'vuex'


import AbsFilters from "@/components/Modules/HealthTracker/V2/Absenteeism/InformationManagement/AbsFilters";
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2";
import HeadingUser from "@/components/user/HeadingUser";
import TypeAbsenteeism from "@/components/Modules/HealthTracker/V2/Absenteeism/InformationManagement/TypeAbsenteeism";
import TableInformationAbs from "@/components/Modules/HealthTracker/V2/Absenteeism/InformationManagement/TableInformationAbs";
// import DiagnosticGraph from "@/components/Modules/HealthTracker/V2/Absenteeism/InformationManagement/DiagnosticGraph";
export default {
  name: "absenteeismIndex",
  components: {
    TypeAbsenteeism,
    MainBarMenuV2,
    HeadingUser,
    AbsFilters
    ,TableInformationAbs
    // DiagnosticGraph
    ,HeaderV2: () => import('@/components/common/header/HeaderV2.vue')
  },
  data: () => ({
    operations: []
    ,sites: []
    ,reasonNames: []
    ,employees: []
    ,date: {
      start: null,
      end: null
    }
    ,processingTypeAbsenteeism: true
    ,reasonNamesTypeAbsenteeism: []
    ,processingAbsenceSender: true
    ,errors: []
    ,processingTypeAbsenteeismTable: false
  })
  ,computed: {
    ...mapGetters('healthTrackerAbsenteeismV2InformationManagementGraphic', [
        'getTypesAbsenteeism'
        ,'getAbsenceSenders'
        ,'getTypesAbsenteeismEmployees'
    ])
    ,parametersForFilters ()
    {
      let values = {
        start_date: '2022-01-01'
        ,end_date: '2023-01-01'
      }
      this.listFilters().filter((element) => {
        if (element.values.length) { values[element.name] = element.values }
      })
      return values
    }
  }
  ,watch: {
    date : {
      handler(){
        this.getDateServer()
      }
      ,deep: true
    }
    ,sites: {
      handler() {
        if (
            this.sites.length
        ) {
          this.getDateServer()
        }
      }
      ,deep: true
    }
    ,operations:  {
      handler() {
        if (
            this.operations.length
        ) {
          this.getDateServer()
        }
      }
      ,deep: true
    }
    ,reasonNames: {
      handler() {
        if (
            this.reasonNames.length
        ) {
          this.getDateServer()
        }
      }
      ,deep: true
    }
    ,employees: {
      handler() {
        if (
            this.employees.length
        ) {
          this.getDateServer()
        }
      }
      ,deep: true
    }
  }
  ,methods: {
    ...mapActions('healthTrackerAbsenteeismV2InformationManagementGraphic', [
         'getTypeAbsenteeismStore'
        ,'getAbsenceSenderStore'
        ,'getEmployeesStore'
    ])
    ,async changedPageTypeAbsenteeismTable (page = 1)
    {
      let values = this.parametersForFilters
      values.reason_name = this.reasonNamesTypeAbsenteeism
      values.page = page
      this.processingTypeAbsenteeismTable = true
      await this.getEmployeesStore({ data: values, type: 'type-of-absenteeism' })
          .finally(() => {
            this.processingTypeAbsenteeismTable = false
          })
    }
    ,clickInAbsenteeism (id)
    {
      this.reasonNamesTypeAbsenteeism = [id]
      this.changedPageTypeAbsenteeismTable()
    }
    ,listFilters ()
    {
      return [
        {
          name: 'sites'
          , values: this.sites
        }
        ,{
          name: 'operation'
          , values: this.operations
        }
        ,{
          name: 'reason_name'
          , values: this.reasonNames
        }
        ,{
          name: 'employee'
          , values: this.employees
        }
      ]
    }
    ,async getDateServer ()
    {
      const values = this.parametersForFilters
      this.errors = []
      await this.getTypeAbsenteeismStore(values)
          .catch(({response: { data : { message }}}) => {
             this.errors = message
          })
          .finally(() => {
            this.processingTypeAbsenteeism = false
          })

      await this.getAbsenceSenderStore(values).finally(() => {
        this.processingAbsenceSender = false
      })
    }
    ,changedEmployees (values)
    {
      this.employees = values
    }
    ,changedOperations (values)
    {
      this.operations = values
    }
    ,changedSites (values)
    {
      this.sites = values
    }
    ,changedReasonNames (values)
    {
      this.reasonNames = values
    }
    ,changedDate ({ startDate, endDate })
    {
      this.date.start = startDate
      this.date.end = endDate
    }
  }
}
</script>
<style lang="scss">
h1{
  width: auto;
  height: auto;
}

.content-generic {
  box-shadow: 0px 0px 4px 2px rgba(0, 0, 0, 0.15);
  border-radius: 5px;
  padding: 30px 30px 0 30px;
  margin: 30px 0;
  display: block;
}
.content-total{
  box-shadow: 0px 0px 4px 2px rgba(0, 0, 0, 0.15);
  border-radius: 5px;
  display: inline-block;
  margin-top: 2.5rem;
  padding: 10px 15px;
}
.card-body {
  padding: 0;
}
.card_scroll {
  border: 0 !important;
  border-radius: 0;
  box-shadow: none !important;
}
.card_scroll .card-header {
  padding: 0;
  margin-bottom: 0;
  background-color: transparent !important;
  border-bottom: 0;
  display: block;
  text-align: center;
// border-radius: 48px;
}
.toggle-tab {
    ul {
      padding: 4px;
      background: #FFFFFF;
      border: 1px solid #C9CAFF;
      box-sizing: border-box;
      border-radius: 48px;
      flex: none;
      order: 0;
      flex-grow: 0;
      margin: 0.5px 0.5px;
      width: max-content;
    }
    li {
      padding: 3px 12px;
      a {
        font: normal normal 300 14px/22px 'Ubuntu';
        color: #000000;
        transition: all 0.3s ease;
      }
      a:hover, a.active {
        bottom: 0%;
        border-radius: 100px;
        flex-grow: 0;
        color: #FFFFFF !important;
        background-color: #5D5FEF;
      }
    }
}
</style>