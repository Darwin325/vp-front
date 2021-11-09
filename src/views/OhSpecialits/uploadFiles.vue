<template>
   <div id="uploadFiles" class="d-flex">
    <MainBarMenuV2 />
    <div class="layout-content container-fluid">
      <HeadingUser />
      <div class="row-center">
          <div class="col-xs-12 col-md-8 mx-auto mt-5 drop-container">
            <div class="d-flex align-items-md-center flex-md-row flex-sm-column">
                <div class="col-sm-12 col-md-6">
                    <div class="d-flex align-items-center mb-4">
                        <img class="mr-3"  src="@/assets/images/icons/list_alt.svg" width="20px"> <h3 class="m-0">Base de datos general</h3>
                    </div>
                    <p>Archivo plano que contiene toda la base de datos de los empleados pertenecientes a la compañía y sus diferentes razones sociales</p>
                </div>
                <div class="col-sm-12 col-md-6 mt-sm-3">
                    <div v-if="loading2" class="col-12">
                        <div v-if="loading2" id="loader2"></div>
                    </div>
                    <div v-else class="file-upload-img col-12">
                        <input
                        type="file"
                        id="fileDocuEmployees"
                        @change="fileSelected"
                        accept=".xlsx"
                        required
                        />
                        <span v-if="!nameFile">
                        <img class="col-12" src="@/assets/images/settler/uploadFile.jpg" />
                        </span>
                        <span v-else class="col-12" style="display: table; margin: 0 auto">
                        <p class="p3">
                            <b>{{ nameFile }}</b>
                        </p>
                        </span>
                    </div>
                </div>
            </div>
          </div>
          <div class="col-xs-12 col-md-8 mx-auto mt-5 drop-container">
            <div class="d-flex align-items-md-center flex-md-row flex-sm-column">
                <div class="col-sm-12 col-md-6">
                    <div class="d-flex align-items-center mb-4">
                        <img class="mr-3"  src="@/assets/images/icons/event_seat.svg" width="20px"> <h3 class="m-0">Reporte de Ausentismos general</h3>
                    </div>
                    <p>Archivo plano que contiene el reporte total de Ausentismos en la compañia</p>
                </div>
                <div class="col-sm-12 col-md-6">
                    <div v-if="loading2" class="col-12">
                        <div v-if="loading2" id="loader2"></div>
                    </div>
                    <div v-else class="file-upload-img col-12">
                        <input
                        type="file"
                        id="fileDocuAbsenteeism"
                        @change="fileSelected"
                        accept=".xlsx"
                        required
                        />
                        <span v-if="!nameFile">
                        <img class="col-12" src="@/assets/images/settler/uploadFile.jpg" />
                        </span>
                        <span v-else class="col-12" style="display: table; margin: 0 auto">
                        <p class="p3">
                            <b>{{ nameFile }}</b>
                        </p>
                        </span>
                    </div>
                </div>
            </div>
          </div>
      </div>
    </div>
  </div>
  <!-- #page-onboarding -->
</template>

<script>
import { mapState } from "vuex";
import MainBarMenuV2 from "../../components/layouts/MainBarMenuV2.vue";
import HeadingUser from "../../components/user/HeadingUser.vue";
export default {
    name: "novelties",
    components: {
    MainBarMenuV2,
    HeadingUser,
  },
  data() {
        return {
            nameFile: "",
        }
    },
  computed: {
    ...mapState("modPlatformSettings", [
        "loading",
        "loading2",
        "error",
        "message"
      ]),
    
    checkEdit: function () {
        return this.nameLN === ''
    }
  },
}
</script>

<style lang="scss">
#uploadFiles{
    .drop-container{
        padding: 30px 15px;
        border: #E9ECEE solid 1px;
        border-radius: 15px;
        h3{
        color: #1C3A4E;
        font-size: 20px;
        font-weight: 600;
        }
    }
    #loader2 {
            margin: 40px auto;
            z-index: 1;
            width: 100px;
            height: 100px;
            border: 15px solid #f3f3f3;
            border-radius: 50%;
            border-top: 15px solid #8f8f8f;
            -webkit-animation: spin 2s linear infinite;
            animation: spin 2s linear infinite;
        }
    .file-upload-img {
        height: 200px;
        border-radius: 15px;
        text-align: center;
        display: flex;
        align-items: center;
        border: 2px #0C9E42 dashed;
        margin-bottom: 15px;
        box-shadow: 0px 6px 24px rgba(110, 116, 134, 0.2);
        
            input[type="file"] {
            opacity: 0;
            filter: alpha(opacity=0);
            display: block;
            position: absolute;
            cursor: pointer;
            z-index: 1;
            height: 150px;
            }

            span p{
                height: 150px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
    }
}
.modal-content .modal-vp2{
        color: dimgrey;
    }

</style>