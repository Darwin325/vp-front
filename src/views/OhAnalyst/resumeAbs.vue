<template>
  <div id="resumeAbs" class="d-flex">
    <MainBarMenuV2 />
    <div class="layout-content container-fluid">
      <HeadingUser />
      <div class="col-10 mx-auto mt-5">
      <h1>Resumen de Ausentismos</h1>
      <!-- {{userData.society_id}}
      {{userData.core_role.id}} -->
      <div class="d-flex">
          <b-form-select class="mt-3 col-4" v-model="selectedGrafic" :options="optionsGrafic" @change="selectFilter()"></b-form-select>
            <v-select v-if="selectedGrafic == 'area' && userData.core_role.id == 19" class="mt-3 col-5" label="name" :options="optionsSocietys" v-model="selectedSociety" @input="filterBySociety()">
                <template slot="no-options">
                No se encontro ningun trabajador
                </template>
            </v-select>
      </div>
      </div>
      <div class="col-10 mx-auto mt-5 d-flex align-items-center" style="width:100%;">
            <div class="filter-areas col-12 p-0">
                <div v-if="areaTree[0]">
                    <div class="col-12 p-0 m-0">
                        <div class=""><p>Filtros por áreas</p></div><div class=""><hr></div>
                    </div>
                    <div class="d-flex">
                        <div v-for="(area,index) in areaTree" :key="index" class="col-2 p-0 ml-1">
                        <!-- <div v-if="(areaTree[index] ? areaTree[index].optSelect[0]: false)"> -->
                            <v-select class="p-0 ml-1" label="name" :options="areaTree[index].optSelect" v-model="areaSelected[index]" @input="incrementFilter(index + 1)"></v-select>
                        <!-- </div> -->
                    </div>
                    </div>
                </div>
            </div>
      </div>
      <div class="mt-5" v-if="loading" id="loader"></div>
      <div v-else class="p-0">
        <div v-if="!stadistics" class="col-10 mx-auto mt-5 text-center">
            <img class="centerImg1" src="@/assets/images/icons/select-category-stadistics.svg" width="20%">
            <p>Selecciona una <b>categoría</b> para visualizar el informe</p>
        </div>
        <Stadistics v-if="stadistics" :totalAbsenteeism="summary" justStadistics="true" />
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions, mapState } from "vuex";
import MainBarMenuV2 from "../../components/layouts/MainBarMenuV2.vue";
import HeadingUser from "../../components/user/HeadingUser.vue";
import Stadistics from "../../components/healthTracker/stadistics.vue"
export default {
    name: "novelties",
    components: {
    MainBarMenuV2,
    HeadingUser,
    Stadistics
     },
     data() {
         return {
             selectedGrafic:null,
             optionsGrafic:[
                 {value:null,text:'Elige una categoria'},
                 {value:'society',text:'Sociedad'},
                 {value:'area',text:'Sitio'},
                 {value:'charges',text:'Cargos'}
             ],
             menu:false,
            selectedSociety:null,
            optionsSocietys:[{value:null,text:'Elige una sociedad'}],
            stadistics:false,
            areaTree:[],
            areaSelected:[]
         }
     },
     computed: {
    ...mapState("modOhAnalyst", [
        "loading",
        "loading2",
        "error",
        "message",
        "areas",
        "societys",
        "summary"
      ]),
    ...mapState("modCore", ["userData"]),
  },
     methods: {
         ...mapActions("modOhAnalyst", [
        'actGetAllSocietys',
        'actGetAllAreas',
        'actFilterStadisticsBy'
        ]),
        incrementFilter(level){
            let data = {}
            this.areaTree[level] = {}
            if(this.areaTree[0]){
                // pregunta si el elpadre.tree es un array o un objeto
                if(this.areaTree[level - 1].tree[0]){
                    // como si es un array, lo recorre
                    this.areaTree[level - 1].tree.forEach(x => {
                    // en busqueda del padre correcto
                    if(x.id == this.areaSelected[level - 1].id){
                        // pregunta si el padre tiene más hijos
                        if(x.children){
                            this.areaTree[level] = {
                                tree:x.children,
                                optSelect:[]
                            }
                            this.areaTree[level].tree.forEach(x => {
                                this.areaTree[level].optSelect.push({
                                    id:x.id,
                                    macro: x.ht_macro_ent_name_id,
                                    name:x.label
                                })
                            })
                        }else{
                            console.log('muere el array -- array')
                            this.areaTree.splice(level, 1);
                        }
                    }
                })
                }else{
                    // como si es un objeto, ahora pregunta si tiene más hijos
                    if(this.areaTree[level - 1].tree.children){
                        this.areaTree[level] = {
                            tree:this.areaTree[level - 1].tree.children,
                            optSelect:[]
                        }
                    }
                    else{
                        console.log('muere el array -- objeto')
                        this.areaTree.splice(level, 1);
                    }
                }
                data = {
                    macro: 'area',
                    area: this.areaSelected[level - 1].id,
                }
                 this.actFilterStadisticsBy(data).then(() => {
                if(this.summary.type_absenteeism[0]){
                        this.stadistics = true
                    }else{
                        this.stadistics = false
                    }
                })
                console.log(this.areaTree)
            }else{
                this.areaSelected = []
                this.areaTree = []
                this.areaTree[0] = {
                    tree:this.areas,
                    optSelect:[]
                }
                this.areas.forEach(x => {
                    this.areaTree[0].optSelect.push({
                        id:x.id,
                        macro: x.ht_macro_ent_name_id,
                        name:x.label
                    })
                })
                console.log(this.areaTree)
            }
        },
         selectFilter(){
             switch (this.selectedGrafic) {
                 case 'society':

                     break;

                 case 'area':
                     if(this.userData.core_role.id == 18){
                        this.selectedSociety = {
                            macro: this.userData.ht_macro_ent_name_id
                        }
                        this.filterBySociety()
                    }else{
                        this.optionsSocietys = [{value:null,text:'Elige una sociedad'}]
                        this.actGetAllSocietys().then(() => {
                            this.societys.forEach(x=> {
                                this.optionsSocietys.push({
                                    id:x.id,
                                    name:x.name
                                })
                            });
                        })
                    }
                     break;
             }
         },
         filterBySociety(){
            let data = {
                macro: this.selectedSociety.id
            }
            this.actFilterStadisticsBy(data).then(() => {
                if(this.summary.type_absenteeism[0]){
                    this.stadistics = true
                }else{
                    this.stadistics = false
                }
            })
            this.actGetAllAreas(this.selectedSociety.id).then(() => {
                this.areaTree = []
                this.incrementFilter()
            })
        },
     },
}
</script>

<style lang="scss">
#resumeAbs {
    .menu{
        .dropdown-toggle, .btn-menu{
            background-color: #FFFFFF !important;
            color: black;
            border: none;
            font-size: 14px;
            font-weight: 600;
            border-left:2px solid rgb(187, 187, 187);
        }
        .dropdown-menu{
            z-index: 10;
            min-width: 150px;
            min-height: 100%;
            border-radius: 15px;
                .dropdown-toggle{
                border: none;
                }
        }
        .childrenMenu {
            .dropdown-item, .dropdown-toggle{
                text-align: left;
                margin: 0;
                padding: 15px;
                min-width: 150px;
                min-height: 100%;
                font-size: 12px;
                font-weight: 100;
                border-radius: 15px;
            }
            .dropdown-toggle{
                display: flex;
                align-items: center;
                justify-content: space-between;
            }
            .dropdown{
                margin: 0;
                padding: 0;
            }
        }
    }
    select.custom-select, .vs__dropdown-toggle {
        padding: 10px 10px;
        font-size: 15px;
        height: 50px;
        border-radius: 10px;
    }
    .filter-areas{
        .vs__dropdown-toggle {
        padding: 5px 5px;
        font-size: 10px;
        height: 30px;
        border-radius: 5px;
        }
        .vs__dropdown-menu{
            font-size: 10px;
            border-radius: 5px;
            li {
                padding: 3px;
            }
        }
    }
    .dropdown:hover>.dropdown-menu {
        display: block;
    }
}
</style>