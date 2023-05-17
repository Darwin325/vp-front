<template>
  <div class="main-filters">
      <div class="title-primary">
        Filtros
      </div>
    <div class="row">
      <div class="col-md-5">
        <div class="title-filters">
          Fecha
        </div>
        <div class="row">
          <div class="col-md-6">
            <div class="baseline_box mb-2">
              <input type="date"
                     v-model="startDate"
                     :max="endDate"
                     :class="`form-control ${errors.start_date ? 'is-invalid' : null}`"
                     @input="changeStartDate"/>
              <div class="invalid-feedback">
                {{  errors.start_date ? errors.start_date[0] : null }}
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="baseline_box mb-2">
              <input type="date"
                     v-model="endDate"
                     :min="startDate"
                     :class="`form-control ${errors.end_date ? 'is-invalid' : null}`"
                     @input="changeStartDate"/>
              <div class="invalid-feedback">
                {{  errors.end_date ? errors.end_date[0] : null }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="title-filters">
          Area
        </div>
          <div class="baseline_box mb-2" tabindex="0">
            <b-form-select
                id="input-operations"
                class="ml-1 mt-2 mb-1 SelectCategoria"
                multiple
                text-field="name"
                value-field="id"
                :state="getErrors(errors, 'operation').state"
                aria-describedby="input-operations-help input-operations-feedback"
                :options="getOperations"
                :disabled="processingOperations"
                v-model="selectedOperations" />
            <b-form-invalid-feedback id="input-operations-feedback">
              {{ getErrors(errors, 'operation').message }}
            </b-form-invalid-feedback>
          </div>
      </div>
      <template v-if="canWithCode('oh-specialist')">
        <div class="col-md-3">
          <div class="title-filters">
            Site
          </div>
          <div class="baseline_box mb-2" tabindex="0">
            <b-form-select
                id="input-sites"
                class="ml-1 mt-2 mb-1 SelectCategoria"
                multiple
                text-field="name"
                value-field="id"
                :state="getErrors(errors, 'site').state"
                aria-describedby="input-sites-help input-sites-feedback"
                :options="getSites"
                :disabled="processingSites"
                v-model="selectedSites" />
            <b-form-invalid-feedback id="input-sites-feedback">
              {{ getErrors(errors, 'site').message }}
            </b-form-invalid-feedback>
          </div>
        </div>
      </template>
      <div class="col-md-3" >
        <div class="title-filters">
          Empleado
        </div>
        <div class="baseline_box mb-2" tabindex="0">
          <b-form-select
              id="input-employees"
              class="ml-1 mt-2 mb-1 SelectCategoria"
              multiple
              :state="getErrors(errors, 'employee').state"
              aria-describedby="input-employees-help input-employees-feedback"
              text-field="name_cc_sharp_id"
              value-field="id"
              :options="getEmployeesBySearch"
              :disabled="processingEmployees"
              v-model="selectedEmployees"/>

          <b-form-invalid-feedback id="input-employees-feedback">
            {{ getErrors(errors, 'employee').message }}
          </b-form-invalid-feedback>
        </div>
       </div>
      <div class="col-md-3">
        <div class="title-filters">
          Tipo de ausentismo
        </div>
          <div class="baseline_box mb-2" tabindex="0">
            <b-form-select
                id="input-reason-name"
                class="ml-1 mt-2 mb-1 SelectCategoria"
                multiple
                text-field="name"
                value-field="id"
                :state="getErrors(errors, 'reason_name').state"
                aria-describedby="input-reason-name-help input-reason-name-feedback"
                :options="getReasonNames"
                :disabled="processingReasonNames"
                v-model="selectedReasonNames" />
            <b-form-invalid-feedback id="input-employees-feedback">
              {{ getErrors(errors, 'reason_name').message }}
            </b-form-invalid-feedback>
          </div>
      </div>
<!--      <div class="col-md-3">-->
<!--        <div class="title-filters">-->
<!--          Diagnóstico-->
<!--        </div>-->
<!--        <div class="baseline_box mb-2" tabindex="0">-->
<!--          <b-form-select-->
<!--              id="SelectSyndicate"-->
<!--              class="ml-1 mt-2 mb-1 SelectCategoria"-->
<!--              text-field="name" >-->
<!--            <option :value="null" disabled>&#45;&#45; Por favor seleccione una opción &#45;&#45;</option>-->
<!--          </b-form-select>-->
<!--        </div>-->
<!--      </div>-->
      <div class="col-12">
          <button
              @click.prevent="forgetFilters"
              class="button-danger">
            Quitar todos los filtros
          </button>
      </div>
    </div>
  </div>
</template>

<script>
  import {
    mapActions
    ,mapGetters
  } from 'vuex'
  export default {
    name: 'AbsFilter'
    ,props: {
      errors: []
    }
    ,data: () => ({
      processingOperations: true
      ,selectedOperations: []
      ,processingSites: true
      ,selectedSites: []
      ,processingReasonNames: true
      ,selectedReasonNames: []
      ,processingEmployees: true
      ,selectedEmployees: []
      ,startDate: null
      ,endDate: null
    })
    ,computed: {
      ...mapGetters('modOhAnalyst', [
          'getEmployeesBySearch'
      ])
      ,...mapGetters('healthTrackerAbsenteeismV2InformationManagement', [
          'getOperations'
          ,'getSites'
          ,'getReasonNames'
      ])
    }
    ,beforeMount () {
      this.run()
    }
    ,watch: {
      selectedOperations () {
          this.$emit('change:operations', this.selectedOperations)
      }
      ,selectedSites () {
          this.$emit('change:sites', this.selectedSites)
      }
      ,selectedReasonNames () {
          this.$emit('change:reasonNames', this.selectedReasonNames)
      }
      ,selectedEmployees () {
          this.$emit('change:employees', this.selectedEmployees)
      }
    }
    ,methods: {
      ...mapActions('healthTrackerAbsenteeismV2InformationManagement', [
          'getOperationsStore'
          ,'getSitesStore'
          ,'getReasonNamesStore'
      ])
      ,...mapActions('modOhAnalyst', [
          'actGetEmployeesBySearch'
      ])
      ,getErrors (errors = [], key = '' )
      {
        let result = false
         Object.keys(errors).forEach((error, index) => {
          if (
              Object.keys(errors).includes(key.concat('.', index))
          ) {
            result = key.concat('.', index)
          }
        })
        return result ? { message: errors[result][0] , state: false } : { message: [], state:true }
      }
      ,forgetFilters ()
      {
        this.selectedOperations = []
        this.selectedSites = []
        this.selectedReasonNames = []
        this.selectedEmployees = []
        this.changeStartDate()
      }
      ,changeStartDate ()
      {
        if (
            this.endDate && this.startDate
        ) {
          this.$emit('change:date', { startDate:  this.startDate, endDate: this.endDate })
        }
      }
      ,async run()
      {
        await this.getOperationsStore().finally(() => {
          this.processingOperations = false
        })

        if (
            this.canWithCode('oh-specialist')
        ) {
          await this.getSitesStore().finally(() => {
            this.processingSites = false
          })
        }

        await this.getReasonNamesStore().finally(() => {
          this.processingReasonNames = false
        })

        await this.actGetEmployeesBySearch({
          search:''
        }).finally(() => {
          this.processingEmployees = false
        })
      }
    }
  }
</script>

<style scoped>
.main-filters{
  box-shadow: 0px 0px 4px 2px rgb(0 0 0 / 15%);
  border-radius: 5px;
  padding: 25px;
  border-bottom: 1px solid #e9e9e9;
  margin-bottom: 30px;
}
.title-primary{
font-size: 24px;
font-weight: 600;
}

.title-filters{
  border-bottom: 1px solid #CCC;
  color: #1C6776;
  display: inline-block;
  padding-bottom: 10px;
  margin-bottom: 10px;
  margin-top: 20px;
  font-family: Ubuntu;
  font-size: 22px;
  font-weight: 500;
}
.baseline_box input{
  width: 95%;
}
.text-muted {
  position: relative;
  left: initial;
  top: 0;
  padding: 0;
  width: 100%;
  text-align: left;
}
@media (min-width: 992px) {
.title-primary{
  text-align: left;
}
.title-filters {
  width: 100%;
  text-align: left;
}
}



.vue-monthly-picker {
  font-family: Ubuntu;
  font-style: normal;
  font-weight: 300 !important;
  font-size: 16px;
  margin-top: 8px;
  padding-left: 10px;
}

.text-input {
  position: absolute;
  left: 16px;
  top: -6px;
  font: normal normal 300 12px/1 "Ubuntu";
  color: #78909C;
  background: #ffffff;
  flex: none;
  order: 0;
  flex-grow: 0;
  margin: 0px 4px;
  padding: 0px 4px;
  z-index: 9;
}

.button-danger{
border-radius: 20px;
padding: 4px 8px;
}
</style>