<template>
<div id="changeVersion">
    <b-dropdown id="dropdown" :text="moduleSelect" class="dropdownModule mt-2 mb-5">
        <b-dropdown-item class="d-flex col-12 p-0 align-items-center m-1" @click="changeModule(1)">
                <img src="@/assets/images/icons/flight.svg" width="10%" class="mr-2"/>
                <h3 class="p-0">Virtual Partner 1.0</h3>
        </b-dropdown-item>
        <b-dropdown-item class="d-flex col-12 p-0 align-items-center m-1" @click="changeModule(2)">
                <img src="@/assets/images/icons/stethoscope.svg" width="10%" class="mr-2"/>
                <h3 class="p-0">Health Tracker</h3>
        </b-dropdown-item>
  </b-dropdown>
</div>
</template>

<script>
import { mapActions, mapState } from "vuex";
export default {
    data() {
        return {
            link:'',
            moduleSelectName:''
        }
    },
    beforeMount(){

    },
    computed: {    
    ...mapState("modCore", [
      "moduleSelect"
    ]),
  },
    methods: {
        ...mapActions("modCore", [
       "actModule"
        ]),
        changeModule(x){
            let linkModule = ''
            if(x == 1){
                this.actModule('Virtual Partner 1.0')
                linkModule = '/solicitudes'
            }else{
                this.actModule('Health Tracker')
                linkModule = '/employee'
            }
            this.$router.push({ path: linkModule }); 
        }
    },
}
</script>

<style lang="scss">
/** Carousel */
#changeVersion {
    .dropdownModule{
        font-family: Poppins;
        border-radius: 15px;
        font-size: 14px;
        box-shadow: 0px 0px 10px rgba(110, 116, 134, 0.12);
        border: 1px solid #F5F5F5;
        .dropdown-menu{
            width: 200%;
            border-radius: 15px;
        }
        .btn{
            background-color: white !important;
            border:none;
            color:black;
            padding: 10px;
        }
        h3{
        font-size: 14px;
        font-weight: 500;
        }
        p{
        font-size: 10px;
        }
        .dropdown-item{
            display: flex;
            padding: 0 5px;
            margin: 5px 0;
        }
    }
}


</style>