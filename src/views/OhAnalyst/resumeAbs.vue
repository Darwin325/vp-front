<template>
  <div id="resumeAbs" class="d-flex">
    <MainBarMenuV2 />
    <div class="layout-content container-fluid">
      <HeadingUser />
      <div class="col-10 mx-auto mt-5">
      <h1>Resumen de Ausentismos</h1>
      <!-- {{userData.society_id}}
      {{userData.core_role.id}} -->
      <b-form-select class="mt-3 col-4" v-model="selectedGrafic" :options="optionsGrafic" @change="selectFilter()"></b-form-select>
      <b-form-select v-if="selectedGrafic == 'area'" class="ml-3 mt-3 col-4" v-model="selectedSociety" :options="optionsSocietys" @change="filterBySociety()"></b-form-select>
      </div>
      <div class="mt-5" v-if="loading" id="loader"></div>
      <div v-else>  
        <div v-if="menu" class="col-10 mx-auto mt-5 d-flex align-items-center" style="width:100%;">
            <div v-for="area in areas" :key="area.id" class="menu my-1" >
                <div v-if="area.children">
                    <b-dropdown @click="filterByArea(area.id)" click id="firstmMenu" :text="area.label" variant="primary" class="ml-2">
                        <div v-for="subArea in area.children" :key="subArea.id" class="childrenMenu">
                            <div v-if="subArea.children">
                                <b-dropdown @click="filterByArea(subArea.id)" id="secondmMenu" :text="subArea.label" dropright variant="secondary" class="buttonSubMenu">
                                    <div v-for="subArea2 in subArea.children" :key="subArea2.id">
                                        <div v-if="subArea2.children">
                                            <b-dropdown @click="filterByArea(subArea2.id)" id="secondmMenu" :text="subArea2.label" variant="secondary" class="buttonSubMenu">
                                                <div v-for="subArea3 in subArea2.children" :key="subArea3.id">
                                                    <div v-if="subArea3.children">
                                                        <b-dropdown @click="filterByArea(subArea3.id)" id="secondmMenu" :text="subArea3.label" variant="secondary" class="buttonSubMenu">
                                                            <div v-for="subArea4 in subArea3.children" :key="subArea4.id">
                                                                <div v-if="subArea4.children">
                                                                        <b-dropdown @click="filterByArea(subArea4.id)" id="secondmMenu" :text="subArea4.label" variant="secondary" class="buttonSubMenu">
                                                                            <div v-for="subArea5 in subArea4.children" :key="subArea5.id">
                                                                                <div v-if="subArea5.children">
                                                                                        <b-dropdown @click="filterByArea(subArea5.id)" id="secondmMenu" :text="subArea5.label" variant="secondary" class="buttonSubMenu">
                                                                                            <div v-for="subArea6 in subArea5.children" :key="subArea6.id">
                                                                                                <div v-if="subArea6.children">
                                                                                                        <b-dropdown @click="filterByArea(subArea6.id)" id="secondmMenu" :text="subArea6.label" variant="secondary" class="buttonSubMenu">
                                                                                                        </b-dropdown>
                                                                                                </div>
                                                                                                <div v-else>
                                                                                                    <b-dropdown-item @click="filterByArea(subArea6.id)">{{subArea6.label}}</b-dropdown-item>
                                                                                                </div>
                                                                                            </div>
                                                                                        </b-dropdown>
                                                                                </div>
                                                                                <div v-else>
                                                                                    <b-dropdown-item @click="filterByArea(subArea5.id)">{{subArea5.label}}</b-dropdown-item>
                                                                                </div>
                                                                            </div>
                                                                        </b-dropdown>
                                                                </div>
                                                                <div v-else>
                                                                    <b-dropdown-item @click="filterByArea(subArea4.id)">{{subArea4.label}}</b-dropdown-item>
                                                                </div>
                                                            </div>
                                                        </b-dropdown>
                                                    </div>
                                                    <div v-else>
                                                        <b-dropdown-item @click="filterByArea(subArea3.id)">{{subArea3.label}}</b-dropdown-item>
                                                    </div>
                                                </div>
                                            </b-dropdown>
                                        </div>
                                        <div v-else>
                                            <b-dropdown-item @click="filterByArea(subArea2.id)">{{subArea2.label}}</b-dropdown-item>
                                        </div>
                                    </div>
                                 </b-dropdown>
                            </div>
                            <div v-else>
                                <b-dropdown-item @click="filterByArea(subArea.id)">{{subArea.label}}</b-dropdown-item>
                            </div>
                        </div>
                    </b-dropdown>
                </div>
                <div v-else>
                    <button @click="filterByArea(area.id)" class='btn-menu'>{{area.label}}</button>
                </div>
            </div>
        </div>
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
                 {value:'area',text:'Área'}
             ],
             menu:false,
            selectedSociety:null,
            optionsSocietys:[{value:null,text:'Elige una sociedad'}],
            stadistics:false,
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
    beforeMount() {
           
    },
     methods: {
         ...mapActions("modOhAnalyst", [
        'actGetAllSocietys',
        'actGetAllAreas',
        'actFilterStadisticsBy' 
        ]),
         selectFilter(){
             switch (this.selectedGrafic) {
                 case 'society':
                     
                     break;
             
                 case 'area':
                     this.optionsSocietys = [{value:null,text:'Elige una sociedad'}]
                     this.actGetAllSocietys().then(() => {
                         this.societys.forEach(x=> {
                             this.optionsSocietys.push({
                                 value:x.id,
                                 text:x.name
                             })
                         });
                     })
                     break;
             }
         },
         filterBySociety(){
            this.actGetAllAreas(this.selectedSociety).then(() => {
                this.menu = true
            })
            let data = {
                type: 'society',
                id: this.selectedSociety
            }
            this.actFilterStadisticsBy(data).then(() => {
                if(this.summary.type_absenteeism[0]){
                    this.stadistics = true
                }else{
                    this.stadistics = false
                }
            })
        },
        filterByArea(x){
            let data = {
                type: 'area',
                id: x
            }
            this.actFilterStadisticsBy(data).then(() => {
                if(this.summary.type_absenteeism[0]){
                    this.stadistics = true
                }else{
                    this.stadistics = false
                }
            })
        }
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
    select.custom-select{
        padding: 10px 10px;
        font-size: 15px;
        height: 50px;
        border-radius: 10px;
    }
    .dropdown:hover>.dropdown-menu {
        display: block;
    }
}
</style>