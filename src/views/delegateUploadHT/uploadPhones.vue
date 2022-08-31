<template>
  <div id="pageUploadPhones" class="d-flex">
    <MainBarMenuV2 v-if="user.core_role_id > 11 && user.core_role_id < 20"/>
    <MainBarMenu v-if="user.core_role_id < 12 && user.core_role_id > 0"/>
    <div class="layout-content container-fluid">
      <HeadingUser />
      <div class="col-10 mx-auto my-5" id="uploadPhones">
        <h4>Carga de teléfonos</h4>
        <p>Selecciona un archivo Excel para poder hacer la carga masiva de números de contacto de empleados. No olvides cumplir los requerimientos necesarios para evitar posibles inconvenientes.</p>
        <div class="d-flex p-0 mt-5">
            <div class="col-6 ">
                <div class="alert alert-success d-flex align-items-center">
                        <span class="icon icon-info text-success mr-4"></span>
                        <h3 class="p-0 m-0"><b>Carga de archivo teléfonos de empleados</b></h3>
                </div>
                <div class="file-upload-img col-12">
                        <input
                        type="file"
                        id="phones"
                        @change="filesSelected"
                        accept=".csv"
                        />
                        <span>
                        <img class="col-md-12 col-lg-9" src="@/assets/images/settler/uploadFile.jpg" />
                        </span>
                </div>
            </div>
            <div class="col-6">
                <div class="alert alert-primary d-flex align-items-center">
                        <span class="icon icon-info text-primary mr-4"></span>
                        <p class="p-0 m-0">El sistema permite ingresar la información por medio de la carga de un <b>archivo Excel.</b>
Este debe contener tan solo dos columnas,<b> el numero de identificación del empleado y su numero de contacto.</b></p>
                </div>
                <a :href="serverPath + '/storage/docs_vp2/health_tracker/phones-health-tracker.csv'">
                 <span style="font-size:15px" class="icon icon icon-download3 mt-1 mr-1"> </span>
                 Descargar Plantilla
                </a>
            </div>
        </div>
        <TablePhone ref="table"/>
      </div>
      <!-- .row -->
    </div>
    <!-- .layout-content -->
        <b-modal id="modal-upload" hide-footer centered>
            <div v-if="loading2" class="col-12 text-center">
                    <h1>Cargando..</h1>
                    <div v-if="loading2" id="loader2"></div>
             </div>
            <div v-else class="col-12 d-flex flex-column align-items-center modal-vp2 text-center">
                <img class="col-4 my-3" src="@/assets/images/icons/cloud_upload.svg" />
                <h1>Se cargarán un archivo de Teléfonos</h1>
                <h3>{{fileName}}</h3>
                <p class="my-3">Recuerda que este debe contener tan solo dos columnas,<b> el numero de identificación del empleado y su numero de contacto.</b></p>
                <button class="my-4 col-6 btn btn-success" @click="saveFilesSelected" >Entendido</button>
            </div>
        </b-modal>

        <!-- 3 MODAL CREACIÓN LINEA DE NEGOCIO -- EXITOSO  -->

         <b-modal v-if="message.message" id="modal-success" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/check_circle_green.svg" width="20%">
                <h3 class="pt-5 font-weight-bold">¡Proceso exitoso!</h3>
                <p class="pt-5">{{message.message}}</p>
                <button class="mt-5 mb-5 col-6 btn btn-success" @click="$bvModal.hide('modal-success')">Entendido</button>
            </div>
        </b-modal>

        <!-- 3 MODAL FALLO DE OPERACIÓN -- FALLIDO -->

        <b-modal v-if="error.message" id="modal-fail" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/close.svg" width="20%">
                <h3 class="pt-5 font-weight-bold">¡Proceso fallido!</h3>
                <p class="pt-5">{{error.message}}</p>
                <button class="mt-5 mb-5 col-6 btn btn-danger" @click="$bvModal.hide('modal-fail')">Entendido</button>
            </div>
        </b-modal>
  </div>
  <!-- #page-onboarding -->
</template>

<script>
import { mapActions, mapState } from "vuex";
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";
import TablePhone from "./tables/tablePhone.vue";
import serverConfig from "../../services/config";

export default {
  name: "HomeOnBoarding",
  components: {
    MainBarMenu,
    MainBarMenuV2,
    HeadingUser,
    TablePhone
  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
      fileName: ''
    };
  },
  created() {
    this.actUser();
  },
  beforeMount() {
  },

  computed: {
    ...mapState("modCore", [
      "user",
      ]),
      ...mapState("modOhAnalyst", [
        "loading",
        "loading2",
        "error",
        "message",
        "tablePhoto",
        "tablePhone",
        "responsiblePhoto",
        "responsiblePhone",
        "employeeInfo",
        "employeesBySearch"
      ]),
  },

  methods: {
    ...mapActions("modCore", ["actGetOnboarding", "actUser"]),
    ...mapActions("modOhAnalyst",["actUploadPhonesEmployees"]),

     filesSelected() {
            const dato = document.querySelector("#phones");
            this.fileName = dato.files[0].name;
            this.$root.$emit('bv::show::modal','modal-upload')
    },
    saveFilesSelected(){
        var formData = new FormData();
        const fileSelected = document.querySelector("#phones");
        formData.append("file", fileSelected.files[0]);
        this.actUploadPhonesEmployees(formData).then(() => {
                if(this.error.message){
                    this.$root.$emit('bv::hide::modal','modal-upload')
                    this.$root.$emit('bv::show::modal','modal-fail')
                    this.nameFile = ''
                }else{
                    this.$root.$emit('bv::hide::modal','modal-upload')
                    this.$root.$emit('bv::show::modal','modal-success')
                    this.nameFile = ''
                }
            let data = {
                    page: ''
            } 
            this.$refs.table.loadRowsPhone(data)
        })
    }
  },
};
</script>

<style lang="scss">
/** Carousel */
#uploadPhones {

  .p2 {
    font-family: "Open Sans";
    font-style: normal;
    font-weight: normal;
    font-size: 14px;
    line-height: 16px;
    color: #1C3A4E;
    padding-left: 5%;
    text-align: justify;
  }

  #loader {
    position: absolute;
    left: 50%;
    top: 50%;
    z-index: 1;
    width: 150px;
    height: 150px;
    margin: 150px 0 0 -75px;
    border: 16px solid #f3f3f3;
    border-radius: 50%;
    border-top: 16px solid #3498db;
    width: 120px;
    height: 120px;
    -webkit-animation: spin 2s linear infinite;
    animation: spin 2s linear infinite;
  }

  @-webkit-keyframes spin {
    0% { -webkit-transform: rotate(0deg); }
    100% { -webkit-transform: rotate(360deg); }
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  /* Add animation to "page content" */
  .animate-bottom {
    position: relative;
    -webkit-animation-name: animatebottom;
    -webkit-animation-duration: 1s;
    animation-name: animatebottom;
    animation-duration: 1s
  }

  @-webkit-keyframes animatebottom {
    from { bottom:-100px; opacity:0 }
    to { bottom:0px; opacity:1 }
  }

  @keyframes animatebottom {
    from{ bottom:-100px; opacity:0 }
    to{ bottom:0; opacity:1 }
  }

  #myDiv {
    display: none;
    text-align: center;
  }
  font-family: Open Sans;
    .responsible{
        background-color: #EEF2FA;
    }
    h4{
        font-weight: 600;
        font-size: 16px;
    }
    .alert{
        color:black;
    }
    .icon{
        font-size: 20px;
    }
    .regular{
        padding: 5px 15px;
        font-size: 16px;
        border-radius: 100px;
        background-color: white;
        border: 2px solid #269887;
        color: #269887;
    }
    .btn-create{
        padding: 12px;
        border-radius: 20px;
        background-color: #269887;
        border: none;
        color: white;
        display: flex;
        align-items: center;
        transition: 0.5s;

        span {
            font-size: 30px;
            line-height: 0;
            margin: 0 5px;
            font-weight: 500;
        }
    }
    .btn-create:hover{
        background-color: #27a391;
        box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.4);
    }
    .check-status{
        .status{
        padding: 5px 10px;
        border-radius: 20px;
        font-size: 14px;
        }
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
</style>