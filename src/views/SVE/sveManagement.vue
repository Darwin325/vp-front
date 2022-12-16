<template>
    <div id="sveManagement" class="d-flex">
    <MainBarMenuV2/>
      <div class="header-top">
        <div class="container-fluid">
          <HeadingUser />
        </div>
      </div>
      <OverlayGeneral v-if="loadingOn"></OverlayGeneral>
      <div class="layout-content container-fluid mt-5">
        <b-row class="p-2 mx-auto mt-5">
          <header-v2 title="Sistema de vigilancia epidemiológico"/>
          <b-col cols="12">
            <b-row class="p-2 mx-auto mt-5 align-items-end">
              <b-col md="7" class="pt-4">
                <b-row>
                  <b-col md="4">
                    <div class="title-generic">
                      Tipos de SVE
                    </div>
                  </b-col>
                  <b-col md="4">
                    <div class="subtitle-graphic">
                      <span class="blue"></span>
                      Operativos
                    </div>
  
                  </b-col>
                  <b-col md="4">
                    <div class="subtitle-graphic">
                      <span class="orange"></span>
                      Administrativos
                    </div>
                  </b-col>
                </b-row>
              </b-col>
              <b-col md="5">
                <div class="title-generic">
                  Área Ges
                </div>
              </b-col>
            </b-row>
          </b-col>
          <b-col md="7" class="pt-4"  v-if="!loadingOn">
            <div class="main-types-ges" v-for="(SVE, keySVE) in  SveDash.data" :key="keySVE">
              <ul  >
                <li>
                  <div class="title-graphics">
                    <span>
                      {{ SVE.name }}
                    </span>
                  </div>
                  <div class="types-ges-graphics">
                    <ProgressBar
                        :value-operative="SVE.operative.percent"
                        :message-operative="SVE.operative.message"
                        :value-administrative="SVE.administrative.percent"
                        :message-administrative="SVE.administrative.message" />
                  </div>
                </li>
              </ul>
            </div>
          </b-col>
          <b-col md="5">
            <div class="box-area-ges">
              Selecciona un SVE en la lista de la izquierda
              para ver sus áreas relacionadas
            </div>
          </b-col>
          <b-col cols="12">
            <div class="py-4">
              <hr>
            </div>
          </b-col>
          <b-col cols="12">
            <div class="title-generic mb-4">
              Manejo de casos por proceso y áreas
            </div>
            <template>
              <div>
                <b-table striped :items="items"></b-table>
              </div>
            </template>
          </b-col>
          <b-col cols="12">
            <div class="py-4">
              <hr>
            </div>
          </b-col>
          <b-col cols="12">
            <b-row>
              <b-col cols="12">
                <div class="title-generic mb-4">
                  Calificación de GES
                </div>
              </b-col>
              <b-col md="5">
                <div class="doughnut-main-ges" v-if="!loadingOn">
                  <div class="doughnut-chart-ges py-4" >
                    <DoughnutChart :chart-data="this.ratingGes" :options="this.ChartOptions"  />
                    <div class="percentage-chart-ges">
                         {{this.TotalratingGes}} 
                        <span>
                          Total
                        </span>
                    </div>
                  </div>
                  <div class="doughnut-legend-ges">
                    <ul>
                      <li>
                        <div class="subtitle-graphic">
                          <span class="blue"></span>
                          Operativos
                        </div>
                        <div class="text-graphic">
                          {{SveDash_cl.data.ges.operative.message}} 
                        </div>
                      </li>
                      <li>
                        <div class="subtitle-graphic">
                          <span class="orange"></span>
                          Administrativos
                        </div>
                        <div class="text-graphic">
                          {{SveDash_cl.data.ges.administrative.message}} 
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
                <div class="title-generic mb-4 mt-5">
                  Calificación de GES
                </div>
                <div class="bar-main-ges">
                    <BarChart :chart-data="barchart" :options="BarChartOptions" />
                </div>
              </b-col>
              <b-col md="7">
  
                <template>
                <div>
                  <div class="d-flex">
                    <div class=" align-items-center ChangeTypeGES">
          <button class="mt-0 mr-1 p-0 d-flex align-items-center " :disabled="isDisabledO" @click="changeTable('opt')"
            :class="{ ges_active: activeBtn === 'opt', ges_inactive: activeBtn === 'adm' }">
            <p class="mb-0 d-none d-lg-block cta ">Operativos</p>
          </button>
          <button class="ml-0 mt-0 p-0 d-flex align-items-center " :disabled="isDisabledA" @click="changeTable('adm')"
            :class="{ ges_active: activeBtn === 'adm', ges_inactive: activeBtn === 'opt' }">
            <p class="mb-0 d-none d-lg-block cta ">Administrativos</p>
          </button>
          </div>
          <div style="width: 100%;display: flex;justify-content: end; top: 12px; position: relative;">
           <router-link to="/sve" class="small-flat" style="font-weight:bold;">
             Ver más
          </router-link>
          </div>
          
        </div>
                      <b-table :items="dataTable.rows" :fields="dataTable.fields" :busy="loading" select-mode="single" selectable
          hover class="col-12 mt-2 table-views text-center">
           <template #cell(type)="row">
            <span class="status"
              :style="'color:' + row.item.type.textcolor + ';padding: 10px;border-radius: 8px;border: 1px solid ' + row.item.type.color">
              <img v-if="row.item.type.icon" class="centerImg1 mr-1"
                :src="require('@/assets/images/icons/' + row.item.type.icon)" width="20px" />
              {{ row.item.type.text }}
            </span>
          </template>
          <!-- VerRegistro -->
          <template #cell(view)="row">
            <span style="cursor: pointer;" class="p-1 ">
              <img class="centerImg1 mr-1 resaltar" :src="require('@/assets/images/icons/eye-line.svg')"
                @click="getGes_Ant(row.item.type.id)" />
            </span>

            <span style="cursor: pointer;" class="p-1 ">
              <!-- <img class="centerImg1 mr-1 resaltar icondelete"
                :src="require('@/assets/images/icons/delete-bin-2-line.svg')"
                @click.prevent="icon_Delete(row.item.type.id, row.item.name)" /> -->
            </span>

          </template>
          <template #cell(view3)>
            <span style="cursor: pointer;">
              <!-- <img class="centerImg1 mr-1" :src="require('@/assets/images/icons/ht_icon_eye.svg')"
                @click="onRowSelected(row - selected)" /> -->
            </span>

          </template>
          <template #table-busy>
            <div class="text-center my-2 mb-3">
              <OverlayButton clase="overlay-md" opacity="0.6"></OverlayButton>
            </div>
          </template>
        </b-table>

        <!-- <div class="col-12 cont-pagination my-5 d-flex justify-content-center">
          <Pagination :data="tableGES" :limit="15" @pagination-change-page="loadRowsPag"></Pagination>
        </div> -->
      </div>
                </template>
              </b-col>
            </b-row>
          </b-col>
        </b-row>
      </div>
    </div>
  </template>
  
  <script>
  import { mapState, mapActions } from "vuex";
  import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
  import HeadingUser from "@/components/user/HeadingUser.vue";
  import DoughnutChart from "@/components/charts/DoughnutChart";
  import BarChart from "@/components/charts/BarChart";
  import Pagination from "laravel-vue-pagination";
  import OverlayButton from "@/components/core/overlay/overlay-button.vue";
  import OverlayGeneral from "@/components/core/overlay/overlay-general.vue";

  export default {
    name: 'Management',
    components: {
      BarChart,
      DoughnutChart,
      MainBarMenuV2,
      HeadingUser,
      Pagination,
      OverlayButton,
      OverlayGeneral,
      HeaderV2: () => import('@/components/common/header/HeaderV2.vue'),
      ProgressBar: () => import('@/components/progress/ProgressBar'),
    },
  
    data() {
      return {
        dataTable: {
        rows: [],
        fields: [],
        page:1,
        activeBtn:"opt",
        isDisabledA:false,
        isDisabledO:true,
        TotalratingGes:0,

      },
      dataSvePercent:[],
      typeGes: "",
        items: [
          { age: 40, first_name: 'Dickerson', last_name: 'Macdonald' },
          { age: 21, first_name: 'Larsen', last_name: 'Shaw' },
          { age: 40, first_name: 'Dickerson', last_name: 'Macdonald' },
          { age: 21, first_name: 'Larsen', last_name: 'Shaw' },
          { age: 40, first_name: 'Dickerson', last_name: 'Macdonald' },
          { age: 21, first_name: 'Larsen', last_name: 'Shaw' },
          { age: 40, first_name: 'Dickerson', last_name: 'Macdonald' },
          { age: 21, first_name: 'Larsen', last_name: 'Shaw' },
        ],
        ratingGes: {
          labels: ['Administrativos', 'Operativos'],
          datasets: [
            {
              backgroundColor: ['#FF9900', '#5D5FEF'],
              data: [0, 100]
            }
          ],
        },
        ChartOptions: {
          responsive: true,
          cutoutPercentage: 70,
          legend: {
            display: false,
          }
        },
        barchart: {
          labels: [
              'Alto',
              'Medio',
              'Bajo',
          ],
          datasets: [
            {
              label: "A favor",
              data:[20, 5, 15 ],
              backgroundColor: "#5D5FEF",
              borderRadius: 40,
              maxBarThickness: 30,
            },
            {
              label: "En Contra",
              borderRadius: 40,
              maxBarThickness: 30,
              data: [15, 10, 5 ],
              backgroundColor: "#FF9900",
  
            },
          ],
        },
        BarChartOptions: {
            responsive: true,
            maintainAspectRatio: false,
          scales: {
            xAxes: [{
              ticks: {
                fontSize: 18,
                fontStyle: 'bold',
                fontColor: '#263238',
                suggestedMax: 50,
                padding: 10,
              },
              gridLines: {
                drawOnChartArea: false,
                color: 'rgba(0,0,0,1)',
                drawTicks: false,
              }
            }],
            yAxes: [{
              ticks: {
                suggestedMax: 30,
                padding: 10,
              },
              gridLines: {
                drawOnChartArea: false,
                color: 'rgba(0,0,0,1)',
                drawTicks: false,
              }
            }]
          }
        },
      }
    },
    computed: {
    ...mapState("modSVE", [
      "loading",   
      "error",
      "message",      
      "tableGES",     
      "ges",      
      "sveList"
    ]),
    ...mapState("modSVEMnet", [
      "loadingOn",   
      "error",
      "message",      
      "SveDash",  
      "SveDash_id",  
      "SveDash_cl",  
      "SveDash_percent",
      "SveDash_char",
    ]),
    },
    beforeMount() {
    this.typeGes = "operative";
    this.isDisabledA=false;
    this.isDisabledO=true;     
    this.activeBtn="opt";
    let data = {
      type: this.typeGes,
    };
   this.LoadInit();
    this.loadRows(data);
      

  },
    methods: {
    ...mapActions("modSVE", ["actGetGESTable", ]),
    ...mapActions("modSVEMnet", ["actGetSveDash","actGetSveGesDash","actGetSveGesClDash","actGetSvePercDash","actGetSveDash_Char"  ]),
    loadRowsPag(page = 1) {
      let data = {
        type: this.typeGes,
        page: page,
      };
      this.loadRows(data);
    },
    changeTable(x) {
      this.page = 1;
      this.activeBtn = x;
      if (x == "adm") {
        this.typeGes = "administrative";   
        this.isDisabledA=true;
        this.isDisabledO=false;            
      } else {
        this.typeGes = "operative";   
        this.isDisabledA=false;
        this.isDisabledO=true;     
      }
      let data = {
        type: this.typeGes,
        page: this.page,
      };
      this.loadRows(data);
    },
    async LoadInit(){
    this.actGetSveDash();
    this.actGetSveGesClDash();
    //this.ratingGes.datasets.data=[this.SveDash_cl.data.ges.administrative.count,this.SveDash_cl.data.ges.operative.count]
    //this.TotalratingGes=this.SveDash_cl.data.ges.administrative.count + this.SveDash_cl.data.ges.operative.count;
   
    },
    async loadRows(data) {
   
     // await this.actGetSveDash();
     // this.dataSvePercent=this.SveDash;
     
      // this.actGetSveDash_Char();
      // let data2 ={
      //   ges_id:24544,
      //   code_type_ges:'operative'
      // }
      // this.actGetSvePercDash(data2);
      //
      
      //await this.actGetSveGesClDash();
      // this.ratingGes.datasets.data=[];
      // this.ratingGes.datasets.data=[this.SveDash_cl.data.ges.administrative.count,this.SveDash_cl.data.ges.operative.count]
      // console.log(this.SveDash_cl.data.ges.administrative.message);
      // console.log(this.SveDash_cl.data.ges.administrative.count,'count adm');
      // console.log(this.ratingGes,'rat');
      // let id = 24544;
      // this.actGetSveGesDash(id);
      this.actGetGESTable(data).then(() => {
        this.dataTable.fields = [
          {
            key: "name",
            label: "Nombre del GES",
          },
          {
            key: "people",
            label: "Total Personas",
          },
         
        ]

          this.dataTable.fields.push({
            key: "type",
            label: "Caracterización del GES",
          })
        

      

        this.dataTable.rows = []
        this.tableGES.data.forEach((x) => {
          let status = {};
          switch (x.characterization_code) {
            case null:
              status = {
                color: "#5D5FEF",
                textcolor: "#5D5FEF",
                text: "Realizar riesgo potencial",
                id: x.id,
              };
              break;
            case '':
              status = {
                color: "#5D5FEF",
                textcolor: "#5D5FEF",
                text: "Realizar riesgo potencial",
                id: x.id,
              };
              break;
            case 'Riesgo bajo':
              status = {
                textcolor: "#0C9E42",
                icon: "warning_yellow.svg",
                text: x.characterization_code,
                id: x.id,
              };
              break;
            case 'Riesgo medio':
              status = {
                textcolor: "#FF9900",
                icon: "warning_orange.svg",
                text: x.characterization_code,
                id: x.id,
              };
              break;
            case 'Riesgo alto':
              status = {
                textcolor: "#DA1414",
                icon: "alarm-warning-line.svg",
                text: x.characterization_code,
                id: x.id,
              };
              break;
            case 'Por Definir en IPT':
              status = {
                color: "#FEFFC8",
                icon: "warning_red.svg",
                text: x.characterization_code,
                id: x.id,
              };
              break;

            default:
              break;
          }
          this.dataTable.rows.push({
            name: x.name,
            people: x.total_employees,
            diseases: x.total_diseases,
            type: status,
            sve: x.sve,

          });
        });
      });
    },
},


  }
  </script>
  
  <style lang="scss" scoped>
  .not-active {
    pointer-events: none;
    cursor: default;
  }
  .main-types-ges{
    ul {
      padding: 0;
      margin: 0;
    }
    li{
      margin-bottom: 10px;
    }
  }
  .title-graphics{
    display:inline-block;
    width: 40%;
    vertical-align: middle;
  }
  .types-ges-graphics{
    background-color: #ECECFF;
    padding: 20px 8px;
    display:inline-block;
    width: 59%;
  }
  .box-area-ges{
    width:100%;
    border-radius: 8px !important;
    box-shadow: 0px 0px 4px 2px rgb(0 0 0 / 14%);
    min-height: 300px;
    padding-top: 25%;
    padding-left: 20px;
    padding-right: 20px;
    text-align: center;
  }
  .title-generic{
    font-size: 18px;
    font-weight: 700;
  }
  .subtitle-graphic{
    font-weight: 700;
    font-size: 16px;
    span{
      width: 10px;
      height: 10px;
      border-radius: 50%;
      display: inline-block;
    }
    .orange{
      background-color: #FF9900;
    }
    .blue {
      background-color: #5D5FEF;
    }
  }
  .doughnut-chart-ges{
    position: relative;
    display: inline-block;
    width: 80%;
    margin: 0 auto;
    .percentage-chart-ges{
      position: absolute;
      top: 50%;
      left: 0;
      right: 0;
      font-size: 44px;
      font-weight: 700;
      text-align: center;
      transform: translate(0, -50%);
      line-height: 1;
      span{
        font-size: 16px;
        font-weight: 700;
        display: block;
      }
    }
  }
  .doughnut-main-ges{
    display: inline-block;
  }
  .doughnut-legend-ges{
    display: inline-block;
    width: 80%;
    margin: 0 auto;
    vertical-align: top;
    padding-top: 20px;
    li{
      margin-bottom: 15px;
    }
    .text-graphic {
      font-size: 12px;
      font-weight: 400;
      padding-left: 15px;
    }
  }
  .chartjs-render-monitor{
    height: 150px;
  }
  .high-risk-table{
    color:#DA1414;
  }
  @media (min-width:992px) {
    .doughnut-legend-ges{
      width: 55%;
    }
    .doughnut-chart-ges{
      width: 30%;
    }
  }

  
 


.ges_inactive{
border: 1px solid #C9CAFF !important;
border-radius: 100px;
padding: 8px 16px !important;
border: 0 !important;
border-radius: 50px !important;
background: #FFFFFF;
color: black;
   
    &:hover{
      background: #c9caff ;
  border: 0 !important;
  border-radius: 50px !important;
  color: black;
  

    }

}

.ges_active{
      border: 0 !important;
      background-color: #5D5FEF !important; 
      border-radius: 50px;
      color: #FFFFFF !important;
      padding: 8px 16px !important;
    }


.ChangeTypeGES {
display: flex;
flex-direction: row;
align-items: flex-start;
padding: 4px;
gap: 4px;
width:fit-content;
background: #FFFFFF;
margin-bottom: 24px;
/* CTA/01 */

border: 1px solid #C9CAFF;
border-radius: 48px;
  
  }

  </style>