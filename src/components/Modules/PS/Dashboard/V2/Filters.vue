<template>
    <div class="main-filters">
        <div class="title-primary">
          Filtros
        </div>
      <div class="row">
        <div class="col-md-3">
          <div class="title-filters">
            Sindicato
          </div>
            <div class="baseline_box mb-2" tabindex="0">
              <b-form-select
                  id="SelectSyndicate"
                  class="ml-1 mt-2 mb-1 SelectCategoria"
                  value-field="id"
                  text-field="name"
                  @change="testHelloWord"
                  :disabled="processingLaborUnions"
                  v-model="selected_Syndicate"
                  :options="getLaborUnions" />
            </div>
        </div>
        <div class="col-md-3">
          <div class="title-filters">
            Perido convencional
          </div>
            <div class="baseline_box mb-2" tabindex="0">
              <b-form-select id="SelectSyndicate" class="ml-1 mt-2 mb-1 SelectCategoria" v-model="selected_A" :options="options_A" />
            </div>
        </div>
        <div class="col-md-3">
          <div class="title-filters">
            Permisos con tiquetes
          </div>
            <div class="baseline_box mb-2" tabindex="0">
              <b-form-select
                  id="SelectSyndicate"
                  class="ml-1 mt-2 mb-1 SelectCategoria"
                  @change="testUser"
                  text-field="name"
                  :disabled="processing"
                  v-model="selected_T"
                  :options="getEmployees" />
            </div>
        </div>
        <div class="col-md-3">
            <button class="button-danger">
              Quitar todos los filtros
            </button>
        </div>
      </div>
    </div>
</template>

<script>
import {
    mapActions,
    mapGetters
} from "vuex"

export default {
  name: "Filters",
  data: () => ({
    selected_Syndicate: null,
    options_Syndicate: [
      { value: null, text: "Selecciona sindicato", disabled: true },
      { value: "", text: "sindicato 1" },
      { value: "sindicato 2", text: "sindicato 2" },
    ],
    selected_A: null,
    options_A: [
      { value: null, text: "Selecciona Año", disabled: true },
      { value: "", text: "2021" },
      { value: "2022", text: "2022" },
    ],
    selected_T: {},
    options_T: [
      { value: null, text: "Selecciona", disabled: true },
      { value: "", text: "Tiquete 1" },
      { value: "Tiquete 2", text: "Tiquete 2" },
    ],
    errosx: [],
    processingLaborUnions: true,
    processing: true
  }),
  computed: {
    ...mapGetters('permisosSindicalesStatisticsLaborsUnions', [
        'getLaborUnions',
        'getEmployees'
    ])
  },
  async beforeMount() {
    this.processingLaborUnions = true
    this.selected_T = null
    await this.getTest().catch(()=> {

    }).finally(() => {
      this.processingLaborUnions = false
    })
  },
  methods: {
    ...mapActions('permisosSindicalesStatisticsLaborsUnions', [
      'getTest',
        'getTestEmployee'
    ]),
    async testHelloWord(id) {
      this.processing = true
      await this.getTestEmployee(id).catch(() => {

      }).finally(() => {
        this.processing = false
      })
    },
    testUser({name, sharp_id, identification_number, count_of_unions, list_of_unions}) {
      console.log(name)
      console.log(sharp_id)
      console.log(identification_number)
      console.log(count_of_unions)
      console.log(list_of_unions)
    }
    // async loadSyndicates() {
    //   try {
    //     this.loading = true;
    //     let response = await AxiosPermisos.get(
    //       `/permisos-sindicales/statistics/unions`,
    //       true,'v2'
    //     );
    //     if (response.result.length === 0) {
    //       alert("No podemos traer los nombres de los sindicatos");
    //       return;
    //     }
    //     // var change_data = [];
    //     Object.keys(response.result).map((key) => {this.options_Syndicate.push({"value" : response.result[key].id, "text" : response.result[key].name}) });
    //   } catch (error) {
    //     alert("Hay un error, no se pudo consultar los permisos");
    //   }
    // },
  },
  created: function(){
    this.getTest()
  } 
}

</script>

<style scoped>
.main-filters{
/*  box-shadow: 0px 0px 4px 2px rgb(0 0 0 / 15%);
  border-radius: 5px;*/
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
  font-weight: 600;
}
.baseline_box{
  margin-top: 0;
}
.button-danger{
  border-radius: 20px;
  padding: 4px 8px;
}
</style>