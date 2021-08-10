<template>
<div id="lineBusiness" class="col-12 p-0">
    <div class="row">
        <div>
            <!-- CREAR -->

            <!-- 1 MODAL CREACIÓN LINEA DE NEGOCIO -->

        <b-modal id="modal-create-lb" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                <h2 class="text-uppercase font-weight-bold">agregar línea de negocio</h2>
                <input v-model="nameLN" type="text" class="form-control mt-5 input-vp2" placeholder="Nombre de la línea de negocio">
                <button :disabled="nameLN === ''" class="mt-5 col-6 btn btn-outline-success" @click="nextStep1LN('next')">Guardar Cambios</button>
                <button class="regular" @click="$bvModal.hide('modal-create')">Cancelar</button>
            </div>
        </b-modal>

            <!-- 2 MODAL CREACIÓN LINEA DE NEGOCIO -->

        <b-modal id="modal-create2" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/warning.svg" width="15%">
                <h3 class="pt-5 font-weight-bold">¿Estás seguro de guardar está línea de negocio?</h3>
                <p class="pt-5">Línea de negocio <span class="text-uppercase">{{nameLN}}</span></p>
                <button class="regular mt-3" @click="nextStep1LN('previous')">Seguir Editando</button>
                <button class="mt-2 mb-5 col-6 btn btn-success" @click="nextStep1LN('save')">Guardar Cambios</button>
            </div>
        </b-modal>

            <!-- 3 MODAL PROCESO EXITOSO -->

        <b-modal id="modal-success" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/check_circle_green.svg" width="20%">
                <h3 class="pt-5 font-weight-bold">¡Proceso exitoso!</h3>
                <p class="pt-5">{{message.message}}</p>
                <button class="mt-5 mb-5 col-6 btn btn-success" @click="$bvModal.hide('modal-success')">Entendido</button>
            </div>
        </b-modal>

            <!-- 3 MODAL PROCESO FALLIDO -->

        <b-modal v-if="error.trace" id="modal-fail" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/close.svg" width="20%">
                <h3 class="pt-5 font-weight-bold">¡Proceso fallido!</h3>
                <p class="pt-5">{{error.trace.message[0]}}</p>
                <button class="mt-2 mb-5 col-6 btn btn-danger" @click="$bvModal.hide('modal-fail')">Entendido</button>
            </div>
        </b-modal>

        <!-- EDITAR/ELIMINAR -->

        <!-- 1 MODAL EDICIÓN LINEA DE NEGOCIO -->

        <b-modal id="modal-edit" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                <h2 class="text-uppercase font-weight-bold">Editar LÍNEA DE NEGOCIO</h2>
                <input v-model="nameLN" type="text" class="form-control mt-5 input-vp2" placeholder="Nombre de la línea de negocio">
                <button :disabled="checkEdit" class="mt-5 col-6 btn btn-outline-success" @click="nextStep2LN('next')">Guardar Cambios</button>
                <button class="delete" @click="nextStep2LN('nextD')">Borrar línea de negocio <img src="@/assets/images/icons/delete_trash.svg" alt=""></button>
            </div>
        </b-modal>

        <!-- 2 MODAL EDICIÓN LINEA DE NEGOCIO -->

        <b-modal id="modal-edit2" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/warning.svg" width="15%">
                <h3 class="pt-5 font-weight-bold">¿Estás seguro de modificar la línea de negocio?</h3>
                <p class="pt-5"><span class="text-uppercase">{{nameLN}}</span></p>
                <button class="regular mt-3" @click="nextStep2LN('previous')">Seguir Editando</button>
                <button class="mt-2 mb-5 col-6 btn btn-success" @click="nextStep2LN('edit')">Guardar Cambios</button>
            </div>
        </b-modal>


        <!-- 4 MODAL ELIMINAR LINEA DE NEGOCIO -->

        <b-modal id="modal-delete" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/warning.svg" width="15%">
                <h3 class="pt-5 font-weight-bold">¿Estás seguro de eliminar la Línea de Negocio?</h3>
                <p class="pt-5 text-danger">Al confirmar no podrás recuperar los cambios.</p>
                <p class="pt-5"><span class="text-uppercase">{{nameLN}}</span></p>
                <button class="regular mt-3" @click="nextStep2LN('previous')">Seguir Editando</button>
                <button class="mt-2 mb-5 col-6 btn btn-danger" @click="nextStep2LN('delete')">Borrar línea de negocio</button>
            </div>
        </b-modal>

</div>
    </div>
    <div class="row">
        <SelectSettings/>
        <!-- Boton Crear Linea de Negocio -->
        <div class="col-lg-4 col-sm-12 mt-4">
            <button class="btn-create" @click="create">Agregar Línea de Negocio <span>+</span></button>
    </div>
    </div>
    <div class="row">
        <div class="mt-5" v-if="loading" id="loader"></div>
        <div v-else class="col-8 table-views">
          <div class="table-responsive">
              <div class="t-head">
                  <p>Lista de Líneas de Negocio</p>
              </div>
              <div class="px-3">
              <input v-model="datatable.filter" type="text" class="form-control mt-5 input-vp2" placeholder="Buscar línea de negocio">
              </div>
              <div class="mx-3">
                <datatable
                :columns="datatable.columns"
                :data="datatable.rows"
                :filter="datatable.filter"
                :per-page="datatable.perPage"
                :page="datatable.page"
                class="col-12 mt-5"
                >
                <template slot-scope="{ row, columns }">
                    <tr @click="editLineOfBussiness(row)">
                    <template>
                        <datatable-cell v-for="(column, j) in columns"
                        :key="j"
                        :column="column"
                        :row="row">
                        </datatable-cell>
                    </template>
                    </tr>
                </template>
                </datatable>
            </div>
          </div>
        </div>
    </div>
</div>
</template>

<script>
import { mapActions, mapState } from "vuex";
import SelectSettings from "@/components/platformSettings/selectSettings.vue"
export default {
    name: "LineBusiness",
    components:{
        SelectSettings
    },
    data() {
        return {
            indexRow:0,
            nameLN:'',
            modalCreateNew:'',
            datatable: {
                total: 18,
                filter: "",
                perPage: 9,
                last_page: 2,
                page: 1,
                columns: [],
                rows: [],
            },
        }
    },
    beforeMount() {
        this.loadRows()
    },
    computed: {
    ...mapState("modPlatformSettings", [
      "lineDeals",
      "loading",
      "error",
      "message"
      ]),
    
    checkEdit: function () {
        return this.nameLN === ''
    }
  },
    methods: {

    ...mapActions("modPlatformSettings", [
      'actLineDeal',
      'actSaveLineDeal',
      'actUpdateLineDeal',
      'actDeleteLineDeal',
      'actSetMessage',
      'actSetError'
      ]),

      create(){
          this.nameLN = ''
          this.$root.$emit('bv::show::modal','modal-create-lb')
      },

        nextStep1LN(x){
            let data = {
                        "name" : this.nameLN,
                    }
            switch (x) {
                case 'next':
                    this.$root.$emit('bv::hide::modal','modal-create-lb')
                    this.$root.$emit('bv::show::modal','modal-create2')
                    break;
                case 'previous':
                    this.$root.$emit('bv::hide::modal','modal-create2')
                    this.$root.$emit('bv::show::modal','modal-create')
                    break;
                case 'save':
                    this.actSaveLineDeal(data).then(()=>{
                       if(this.error.data){
                          this.nameLN = ''
                            this.$root.$emit('bv::hide::modal','modal-create2')
                            this.$root.$emit('bv::show::modal','modal-fail')
                            this.loadRows()
                       }else{
                           this.nameLN = ''
                            this.$root.$emit('bv::hide::modal','modal-create2')
                            this.$root.$emit('bv::show::modal','modal-success')
                            this.loadRows()
                       }
                    })
                    
                    break;
                default:
            }
        },
        loadRows(){
            this.datatable = {
                total: 18,
                filter: "",
                perPage: 9,
                last_page: 2,
                page: 1,
                columns: [],
                rows: [],
            }
            this.datatable.columns =  [
                    {
                        label: "Líneas de Negocio",
                        field: "name",
                        align: "left",
                        headerClass: "theading",
                    }
                ],
            this.actLineDeal().then(() => {
                this.lineDeals.data.data.forEach(x => {
                this.datatable.rows.push({
                        id: x.id,
                        name: x.name
                })
            })
            })
        },
        newLineDeal(){
            this.nameLN = ''
            this.$root.$emit('bv::show::modal','modal-create-lb')
        },

        editLineOfBussiness(row){
            this.nameLN = row.name
            this.indexRow = row.id - 1
            this.$root.$emit('bv::show::modal','modal-edit')
            console.log('primero')
        },
        nextStep2LN(x){
            let id = (this.indexRow + 1)
            let data = {
                        "id" : id,
                        "name" : this.nameLN,
                    }

          switch (x) {
                case 'next':
                    this.$root.$emit('bv::hide::modal','modal-edit')
                    this.$root.$emit('bv::show::modal','modal-edit2')
                    break;
                case 'previous':
                    this.$root.$emit('bv::hide::modal','modal-edit2')
                    this.$root.$emit('bv::hide::modal','modal-delete')
                    this.$root.$emit('bv::show::modal','modal-edit')
                    break;
                case 'edit':
                     this.actUpdateLineDeal(data).then(() =>{
                            this.nameLN = ''
                            this.$root.$emit('bv::hide::modal','modal-edit2')
                            this.$root.$emit('bv::show::modal','modal-success')
                            this.loadRows()
                     }).catch((response) =>{
                            this.nameLN = ''
                            this.actSetMessage(response).then(()=>{
                                this.$root.$emit('bv::hide::modal','modal-edit2')
                                this.$root.$emit('bv::show::modal','modal-fail')
                                this.loadRows()
                            })
                     })
                    break;
                case 'nextD':
                    this.$root.$emit('bv::hide::modal','modal-edit')
                    this.$root.$emit('bv::show::modal','modal-delete')
                    break;
                case 'delete':
                    this.actDeleteLineDeal(id).then(() =>{
                        console.log('mensaje' +this.message)
                        this.nameLN = ''
                        this.$root.$emit('bv::hide::modal','modal-delete')
                        this.$root.$emit('bv::show::modal','modal-success')
                        this.loadRows()
                    }).catch((error2) =>{
                            let error = {
                                trace:{                               
                                        message:[error2.response.data.message]
                                }
                            }
                            this.nameLN = ''
                            this.actSetError(error).then(()=>{
                                this.$root.$emit('bv::hide::modal','modal-delete')
                                this.$root.$emit('bv::show::modal','modal-fail')
                                this.loadRows()
                            })
                     })
                    break;
                default:
            }  
        }


    },
}

</script>

<style lang="scss">
#lineBusiness{
    .custom-select{
        padding: 10px 10px;
        font-size: 15px;
        height: 50px;
        border-radius: 10px;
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
    .table-views{
        box-shadow: 0px 6px 24px rgba(110, 116, 134, 0.2);
        border-radius: 8px;
        padding: 0;
        margin: 30px 5px;
        .t-head{
            background-color: #F5F5F5;
            padding: 5px 15px;
            text-align: left;
        }
        input{
            padding: 10px 10px;
            font-size: 15px;
            height: 50px;
            border-radius: 10px;
        }
        .theading{
            padding: 15px 15px;
            background-color: #EEF2FA;
            border-radius: 10px;
            text-align: left;
        }
        tbody tr td{
            padding: 15px 15px;
            border-radius: 10px;
            cursor: pointer;
        }
        tbody tr td:hover{
            background-color: #F5F5F5;
        }
    }
}
.modal-content{
    .modal-header{
        border: none;
    }
    .input-vp2, button{
        padding: 10px 10px;
        font-size: 15px;
        height: 50px;
        border-radius: 10px;

    }
    .btn-outline-success{
        border-radius: 20px;
        color: #269887;
        border-color: #269887;
    }
    .btn-outline-success:hover, .btn-success{
        color: white;
        background-color: #269887;
        border-color: #269887;
    }
    .btn-success:hover{
        background-color: #27a391;
    }
    .regular{
        background-color: white;
        border: none;
        color: #269887;
    }
    .delete{
        background-color: white;
        border: none;
        color: #DA1414;
    }
    h3{
        font-weight: 500;
        font-size: 20px;
        line-height: 30px;
        text-align: center;
    }
}

</style>