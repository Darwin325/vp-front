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
                        <img class="mr-3"  src="@/assets/images/icons/list_alt.svg" width="20px"> <h3 class="m-0">Base de datos maestros</h3>
                    </div>
                    <p>Archivo plano que contiene toda la base de datos de los empleados pertenecientes a la compañía y sus diferentes razones sociales</p>
                </div>
                <div class="col-sm-12 col-md-6 mt-sm-3">
                    <div class="file-upload-img col-12">
                        <input
                        type="file"
                        id="fileDocuEmployees"
                        @change="fileSelected('employees')"
                        accept=".xlsx"
                        required
                        />
                        <span>
                        <img class="col-12" src="@/assets/images/settler/uploadFile.jpg" />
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
                    <div class="file-upload-img col-12">
                        <input
                        type="file"
                        id="fileDocuAbs"
                        @change="fileSelected('abs')"
                        accept=".xlsx"
                        required
                        />
                        <span>
                        <img class="col-12" src="@/assets/images/settler/uploadFile.jpg" />
                        </span>
                    </div>
                </div>
            </div>
          </div>
      </div>
    </div>
    <b-modal id="modal-upload" hide-footer centered>
            <div v-if="loading2" class="col-12 text-center">
                    <h1>Cargando..</h1>
                    <div v-if="loading2" id="loader2"></div>
             </div>
            <div v-else class="col-12 d-flex flex-column align-items-center modal-vp2 text-center">
                <img class="col-4 my-3" src="@/assets/images/icons/cloud_upload.svg" />
                <h1>Los archivos de {{typeOfFile}} se cargarán en segundo plano</h1>
                <h3 class="my-3">{{nameFile}}</h3>
                <p class="my-3">Si hay alguna novedad en el proceso, te estaremos informando vía email.
                Si deseas, puedes seguir cargando archivos de imagen.</p>
                <button class="my-4 col-6 btn btn-success" @click="saveFileSelected" >Entendido</button>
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
            typeOfFile:""
        }
    },
  computed: {
    ...mapState("modOhAnalyst", [
        "loading",
        "loading2",
        "error",
        "message"
      ]),
    
    checkEdit: function () {
        return this.nameLN === ''
    }
  },

  methods: {
      ...mapActions("modOhAnalyst",["actSaveFileEmployeeHT","actSaveFileAbs"]),

      fileSelected(x) {
          if(x=='employees') {
            const dato = document.querySelector("#fileDocuEmployees");
            this.nameFile = dato.files[0].name;
            this.typeOfFile = 'Empleados'
          }else{
            const dato = document.querySelector("#fileDocuAbs");
            this.nameFile = dato.files[0].name;
            this.typeOfFile = 'Ausentismos'
          }
          this.$root.$emit('bv::show::modal','modal-upload')
    },

    saveFileSelected() {
        var formData = new FormData();
        if(this.typeOfFile == 'Empleados'){
            const fileSelected = document.querySelector("#fileDocuEmployees");
            formData.append("file", fileSelected.files[0]);
            this.actSaveFileEmployeeHT(formData).then(() => {
                    if(this.error.message){
                        this.$root.$emit('bv::hide::modal','modal-upload')
                        this.$root.$emit('bv::show::modal','modal-fail')
                        this.nameFile = ''
                    }else{
                        this.$root.$emit('bv::hide::modal','modal-upload')
                        this.$root.$emit('bv::show::modal','modal-success')
                        this.nameFile = ''
                    }
            })
        }else{
            const fileSelected = document.querySelector("#fileDocuAbs");
            formData.append("file", fileSelected.files[0]);
            this.actSaveFileAbs(formData).then(() => {
                    if(this.error.message){
                        this.$root.$emit('bv::hide::modal','modal-upload')
                        this.$root.$emit('bv::show::modal','modal-fail')
                        this.nameFile = ''
                    }else{
                        this.$root.$emit('bv::hide::modal','modal-upload')
                        this.$root.$emit('bv::show::modal','modal-success')
                        this.nameFile = ''
                    }
            })
        }
      
    },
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
#modal-upload {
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
}
.modal-content .modal-vp2{
        color: dimgrey;
    }

</style>