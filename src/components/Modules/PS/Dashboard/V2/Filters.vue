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
            <label>Sindicato</label>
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
            <label>Periodo Convencional</label>           
            <vue-monthly-picker id="datepicker-init" :disabled="processing" v-model="dateInit" :monthLabels="locale" placeHolder="Fecha Inicial"  @input="dateRange" dateFormat="YYYY-MM"/>
            <vue-monthly-picker id="datepicker-end" :disabled="processing"  v-model="dateEnd" :monthLabels="locale" placeHolder="Fecha final" @input="dateRange" dateFormat="YYYY-MM"/>
            <!-- <div class="col-4 mb-md-5">
              <b-form-datepicker id="datepicker-init" :disabled="processing" v-model="dateInit" :monthLabels="locale" placeHolder="Fecha Inicial"  @input="dateRange" dateFormat="YYYY-MM"></b-form-datepicker>
            </div>
            <div class="col-4 ml-0 mb-md-5">
              <b-form-datepicker id="datepicker-end" :disabled="processing"  v-model="dateEnd" :monthLabels="locale" placeHolder="Fecha final" @input="dateRange" dateFormat="YYYY-MM"></b-form-datepicker>
            </div> -->
          </div>
      </div>
      <div class="col-md-3">
        <div class="title-filters">
          Nombre trabajador
        </div>
          <div class="baseline_box mb-2" tabindex="0">
            <label>Nombre, Cedula o SharpID</label>
            <b-form-select
                id="SelectSyndicate"
                class="ml-1 mt-2 mb-1 SelectCategoria"
                @change="testUser"
                text-field="name"
                :disabled="processing"
                v-model="selected_T" >
                <option :value="null" disabled>-- Por favor seleccione una opción --</option>
                <option v-for="(option,i) in getEmployees" :value="option" :key="i">
                  {{ option.name }}
                </option>
            </b-form-select>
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
  locale: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  dateInit: '',
  dateEnd: '',
  selected_T: {},
  options_T: [
    { value: null, text: "Selecciona", disabled: true },
    { value: "", text: "Tiquete 1" },
    { value: "Tiquete 2", text: "Tiquete 2" },
  ],
  errosx: [],
  processingLaborUnions: true,
  processing: true,
  userData: {name : "Name user", document_number:  "CCuser"}
}),
computed: {
  ...mapGetters('permisosSindicalesStatisticsLaborsUnions', [
      'getLaborUnions',
      'getEmployees',
      'getGraphicDataUnion'
  ])
},
async beforeMount() {
  this.processingLaborUnions = true
  this.selected_T = null
  await this.getTest().catch(({response: { data : { errors, message }}}) => {
      alert(message)
      console.log(errors)
      console.log(message)
    }).finally(() => {
    this.processingLaborUnions = false
  })
},
methods: {
  ...mapActions('permisosSindicalesStatisticsLaborsUnions', [
    'getTest',
    'getTestEmployee',
    'getLaborGraphicData'
  ]),
  async testHelloWord(id) {
    this.$emit('change:sindicate-id', {
      id
    })
    this.processing = true
    await this.getTestEmployee(id).catch(({response: { data : { errors, message }}}) => {
        alert(message)
        console.log(errors)
        console.log(message)
      }).finally(() => {
      this.processing = false
    })
  },
  async testUser({ sharp_id, name, list_of_unions, identification_number, count_of_unions }) {
    this.$emit('change:user-selected', {
      sharp_id
      ,name
      ,list_of_unions
      ,identification_number
      ,count_of_unions
    })
    // let employees =  this.getEmployees;
    // var result =employees.filter(obj=> obj.sharp_id == sharp_id);      
    // this.userData = result[0]
    // //this.userData
    // // userData:{
    // //   name:"Andres Moyaaaa",
    // //   document_number: "1234567811",
    // //   sharp_id: "12345611"
    // // }
    // // this.state.userData.name = result[0].name;
    // console.log(result[0])
    // console.log(sharp_id)
    // console.log(name)
    
    // console.log(identification_number)
    // console.log(count_of_unions)
    // console.log(list_of_unions)
  },
  async dateRange(){
    let dateInit = this.dateInit.format('YYYY-MM');
    let dateEnd = this.dateEnd.format('YYYY-MM');
    if(dateInit != '' && dateEnd != ''){
      this.$emit('change:range-dates', {dateInit, dateEnd})
    }
    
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
  // this.getLaborGraphicData()
  // console.log(this.getGraphicDataUnion)
} 
}

</script>

<style scoped>
.main-filters{
/*  box-shadow: 0px 0px 4px 2px rgb(0 0 0 / 15%);
border-radius: 5px;*/
padding: 25px;
/* border-bottom: 1px solid #e9e9e9; */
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
@media (min-width: 992px) {
.title-primary{
  text-align: left;
}
.title-filters {
  width: 100%;
  text-align: left;
}
}
.baseline_box{
margin-top: 0;
display: grid;

}
.button-danger{
border-radius: 20px;
padding: 4px 8px;
}
</style>