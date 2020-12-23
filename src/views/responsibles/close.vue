<template>
  <div id="page-rightpetition" class="d-flex">
    <MainBarMenu />
    <div class="layout-content container-fluid">
      <!--HeadingUser /-->      
      <div class="page-rightpetition py-0">
        <div class="container">
          <p class="title-1 mb-0 mt-0">DERECHO DE PETICIÓN - {{this.$route.params.id}} </p>
          <div class="row">
            <div class="col-12 col-md-6 col-lg-6 col-xl-6">
              <div class="cont-rightpetition-text d-flex flex-column justify-content-around mt-0 mt-md-0">
                <!-- .cont-title -->
                <form
                  action="#"
                  class="form-rightpetition mt-1 mb-1 mb-md-5 d-flex flex-column flex-md-row align-items-center">
                    <!--div v-if="loading" id="loader"></div-->
                    <div role="tablist">
                      <div class="row col-6">
                        <table class="tabla1">
                          <thead>
                            <tr>
                              <th class="td1">INFORMACIÓN:</th>                                
                              <th class="td2">Radicado {{this.infoRPl.filing_number}} </th>
                              <th class="td2">{{this.infoRPl.created_at.substring(0,10)}}</th>
                              <th class="td2">{{this.infoRPl.uploader.site.city.name}}</th>
                            </tr>
                          </thead>
                        </table>
                      </div>
                      <div class="row">
                        <div class="col-12 mt-2">
                          <p class="p1">
                            <b>Selecciona cada etapa</b> para ver su documentación
                          </p>
                        </div>
                      </div>
                      <div class="row">
                        <div class="col-12 mt-1">
                          <img v-show="stateProcess == 0" src="@/assets/images/icons/bar1.svg">
                          <img v-show="stateProcess == 1 || stateProcess == 2 || stateProcess == 3" src="@/assets/images/icons/bar1Green.svg">
                          
                          <a href="#" v-on:click="stateProcess = 0">
                            <img v-show="stateProcess == 0" src="@/assets/images/icons/circle1.svg">
                            <img v-show="stateProcess == 1 || stateProcess == 2 || stateProcess == 3" src="@/assets/images/icons/circle1Green.svg">
                          </a>
                          
                          <img v-show="stateProcess == 0" src="@/assets/images/icons/grayBar.svg">
                          <img v-show="stateProcess == 1 || stateProcess == 2"  src="@/assets/images/icons/orangeBar.svg">
                          <img v-show="stateProcess == 3" src="@/assets/images/icons/bar2Green.svg">
                          
                          <a href="#" v-on:click="stateProcess = 1">
                            <img v-show="stateProcess == 0" src="@/assets/images/icons/circle2.svg">
                            <img v-show="stateProcess == 1" src="@/assets/images/icons/circleOrange2.svg">
                            <img v-show="stateProcess == 2" src="@/assets/images/icons/circleOrange3.svg">
                            <img v-show="stateProcess == 3" src="@/assets/images/icons/circle2Green.svg">
                          </a>
                          
                          <img v-show="stateProcess == 0" src="@/assets/images/icons/grayBar.svg">                          
                          <img v-show="stateProcess == 1  || stateProcess == 2" src="@/assets/images/icons/orangeBar.svg">
                          <img v-show="stateProcess == 3" src="@/assets/images/icons/bar2Green.svg">
                          
                          <a href="#" v-on:click="stateProcess = 2">
                            <img v-show="stateProcess == 0" src="@/assets/images/icons/circle3.svg">
                            <img v-show="stateProcess == 1" src="@/assets/images/icons/circleOrange3.svg">
                            <img v-show="stateProcess == 2" src="@/assets/images/icons/circleOrange3b.svg">
                            <img v-show="stateProcess == 3" src="@/assets/images/icons/circleGreen3.svg">
                          </a>

                          <a href="#" v-on:click="stateProcess = 3">
                            <img v-show="stateProcess == 0 || stateProcess == 1 || stateProcess == 2" src="@/assets/images/icons/grayBar.svg">
                            <img v-show="stateProcess == 3" src="@/assets/images/icons/orangeBar.svg">
                            <img v-show="stateProcess == 0 || stateProcess == 1 || stateProcess == 2" src="@/assets/images/icons/circle4.svg" id="myButton">
                            <img v-show="stateProcess == 3" src="@/assets/images/icons/circleOrange4.svg" id="myButton">
                            <img v-show="stateProcess == 0 || stateProcess == 1 || stateProcess == 2" src="@/assets/images/icons/grayBarEnd.svg">
                            <img v-show="stateProcess == 3" src="@/assets/images/icons/orangeBarEnd.svg">
                          </a>
                        </div>
                      </div>
                      <div class="row">
                        <div class="col-3 mt-0 text-right">
                          <p class="p1">
                            Recepción
                          </p>
                        </div>
                        <div class="col-3 mt-0 text-center">
                          <p class="p1">
                            Solicitar información
                          </p>
                        </div>
                        <div class="col-2 mt-0 mr-0 text-center">
                          <p class="p1">
                            Respuesta
                          </p>
                        </div>
                        <div class="col-2 mt-0 ml-3">
                          <p class="p1">
                            Cierre
                          </p>
                        </div>
                      </div>
                      <div class="row">
                        <div class="col-12 mt-0">
                          <b-card no-body  class="mb-0" style="width: 470px !important;">
                            <b-card-header v-show="stateProcess == 0" header-tag="header" class="p-1" role="tab">                              
                              <p class="button1">1. Información del derecho de petición</p>                                
                            </b-card-header>
                            
                            <!--b-collapse v-show="stateProcess == 0" id="accordion-1" visible accordion="my-accordion" role="tabpanel"-->
                              <b-card-body v-show="stateProcess == 0">
                                <form 
                                  @submit="saveInfoRP"
                                  onsubmit="return false"
                                >
                                  <div class="form-group row">
                                    <label for="inputDate" class="col-sm-4 col-form-label p1 text-right mt-0">
                                      <b>Fecha recepción*</b></label>
                                    <div class="col-sm-8 mt-1">
                                      <b-form-datepicker
                                        v-model="fecha" 
                                        class="mb-2"
                                        :date-format-options="{ year: 'numeric' , month: 'numeric', day: 'numeric' }"
                                        placeholder="AAAA-DD-MM"
                                        required
                                        >
                                      </b-form-datepicker>
                                    </div>
                                    <label for="inputName" class="col-sm-4 col-form-label p1 text-right mt-0">
                                      <b>Nombre solicitante*</b></label>
                                    <div class="col-sm-8 mt-1">
                                      <input type="text" 
                                        v-model="nombreSol"
                                        required class="form-control" id="inputName" 
                                        placeholder="Escribe el nombre del solicitante">
                                    </div>
                                    <label for="inputPassword" class="col-sm-4 col-form-label p1 text-right mt-2">
                                      <b>ID solicitante*</b></label>
                                    <div class="col-sm-8 mt-3">
                                      <input type="number" 
                                        v-model="idSol"
                                        required class="form-control" id="inputPassword" 
                                        placeholder="Escribe el nit o cédula del solicitante">
                                    </div>
                                    <label for="inputBene" class="col-sm-4 col-form-label p1 text-right mt-1">
                                      <b>Beneficiario de la petición</b></label>
                                    <div class="col-sm-8 mt-3">
                                      <input type="text" 
                                        v-model="Bene"
                                        class="form-control" id="inputBene" 
                                        placeholder="Escribe el nombre del beneficiario">
                                    </div>
                                    <label for="inputIdBene" class="col-sm-4 col-form-label p1 text-right mt-1">
                                      <b>ID Beneficiario</b></label>
                                    <div class="col-sm-8 mt-3">
                                      <input type="number" 
                                        v-model="idBene"
                                        class="form-control" id="inputIdBene" 
                                        placeholder="Escribe el nombre del beneficiario">
                                    </div>
                                    <label for="inputCla" class="col-sm-4 col-form-label p1 text-right mt-2">
                                      <b>Categoría</b></label>
                                    <div class="col-sm-8 mt-3">
                                      <b-form-select 
                                        v-model="categoria"  
                                        :options="opcionCategoria" 
                                        size="lg" 
                                        class="mt-0"
                                        @change="subcategorias"
                                        >
                                      </b-form-select>
                                    </div>
                                    <label for="inputCla" class="col-sm-4 col-form-label p1 text-right mt-2">
                                      <b>Subcategoría*</b></label>
                                    <div class="col-sm-8 mt-3">
                                      <b-form-select 
                                        v-model="subcategoria"  
                                        :options="opcionSubcategoria" 
                                        size="lg" 
                                        class="mt-0"
                                        required
                                        >
                                      </b-form-select>
                                    </div>
                                    <label for="inputRes" class="col-sm-4 col-form-label p1 text-right mt-2"><b>Responsable</b></label>
                                    <div class="col-sm-8 mt-3">
                                      <b-form-select 
                                        v-model="responsable"  
                                        :options="opcionResponsable" 
                                        size="lg" 
                                        class="mt-0"
                                        >
                                      </b-form-select>
                                    </div>
                                    <label for="inputDes" class="col-sm-4 col-form-label p1 text-right mt-2">
                                      <b>Descripcion*</b></label>
                                    <div class="col-sm-8 mt-3">
                                      <textarea 
                                        v-model="descripcion"  
                                        class="form-control" 
                                        id="inputDes" rows="3" required></textarea>
                                    </div>
                                    <div class="col-sm-12 mt-4 mb-0 text-center">
                                      <button type="submit" class="btn btn-outline-light">
                                        <p class="p1" style="text-decoration: underline;">Guardar</p>
                                      </button>
                                    </div>
                                  </div>
                                </form>
                              </b-card-body>
                            <!--/b-collapse-->

                            <b-card-header v-show="stateProcess == 1" header-tag="header" class="p-1" role="tab">
                              <p class="button1">2. Información para la respuesta</p>
                            </b-card-header>
                            <!--b-collapse v-show="stateProcess == 1" visible id="accordion-2" accordion="my-accordion" role="tabpanel"-->
                              <b-card-body v-show="stateProcess == 1">                                
                                <div class="row">
                                  <div class="col-12"> <!-- @change="findFilterBar($event)" -->
                                    <table class="table table-bordered table-striped table-hover table-sm">
                                      <thead>
                                        <tr>
                                          <th><p class="p1">Colaborador</p></th>
                                          <th><p class="p1">Cargo</p></th>
                                          <th><p class="p1">Acciones</p></th>
                                        </tr>
                                      </thead>
                                      <tbody>
                                        <tr v-for="(row, index) in this.forum.participants.length" :key="index">
                                          <td>
                                            <p class="p1">{{row.name}}</p>
                                          </td>
                                          <td>
                                            <p class="p1">{{row.position}}</p>
                                          </td>
                                          <td> <!--@click="deleteItem('tipoSelected',row.id)"-->
                                            <button
                                              type="button"
                                              class="btn btn-sm btn-danger"
                                            >
                                              <i class="fas fa-trash-alt"></i>
                                            </button>
                                          </td>
                                        </tr>
                                      </tbody>
                                    </table>
                                  </div>
                                </div>                               
                                <div class="col-12 text-right">
                                  <p class="p1">{{this.forum.participants.length}} Colaboradores en el foro</p>
                                </div>                                
                                <div v-show="addUserForm==0" class="col-12 mt-0 mb-0 text-right" style="text-decoration: underline;">
                                  <button type="button" class="btn btn-outline-light" v-on:click="addUserForm = 1">
                                    <p class="p1"><b>+ Añadir participante</b></p>
                                  </button>
                                </div>
                                
                                <div v-show="addUserForm==1">
                                  <form 
                                  @submit="addUserForum"
                                  onsubmit="return false"
                                  >
                                    <div class="row">
                                      <div class="col-2 pl-0 mt-0 mb-0 text-right">
                                        <p class="p1"><b>Correo</b></p>
                                      </div>
                                      <div class="col-8 mt-0 mb-0 text-left">
                                        <input type="email" 
                                          v-model="email" class="form-control"
                                          required>
                                      </div>
                                    </div>
                                    <div class="row">
                                      <div class="col-2 pl-0 mt-0 mb-0 text-right">
                                        <p class="p1"><b>Nombre</b></p>
                                      </div>
                                      <div class="col-4 pl-0 mt-0 mb-0 text-left">
                                        <input type="text" 
                                          v-model="nameUser" class="form-control"
                                          required>
                                      </div>
                                      <div class="col-2 pl-0 mt-0 mb-0 text-right">
                                        <p class="p1"><b>Cargo</b></p>
                                      </div>
                                      <div class="col-4 pl-0 mt-0 mb-0 text-left">
                                        <input type="text" 
                                          v-model="namePosition" class="form-control" 
                                          required>
                                      </div>
                                    </div>
                                    <div class="row">
                                      <div class="col-3 mt-0 mb-0 text-left">
                                        <p class="p1"><b>Mensaje</b></p>
                                      </div>
                                    </div>
                                    <div class="row">
                                      <div class="col-8 mt-0 mb-0 text-left">
                                        <textarea v-model="msjForum" required></textarea>
                                      </div>
                                    </div>
                                    <div class="row">
                                      <div class="col-12 mt-0 mb-0 text-right"  style="text-decoration: underline;">
                                        <button type="submit" class="btn btn-outline-light">
                                          <p class="p1"><b>+Invitar al foro</b></p>
                                        </button>
                                      </div>
                                    </div>
                                  </form>
                                </div>

                                <div class="col-12 mt-0 mb-0 text-center" style="text-decoration: underline;">
                                  <button type="button" class="btn btn-outline-secondary rounded-pill">Ver foro de información</button>
                                </div>
                                
                              </b-card-body>


                            <b-card-header v-show="stateProcess == 2" header-tag="header" class="p-1" role="tab">
                              <p class="button1">3. Respuesta</p>
                            </b-card-header>
                            <!--b-collapse v-show="stateProcess == 1" visible id="accordion-2" accordion="my-accordion" role="tabpanel"-->
                              <b-card-body v-show="stateProcess == 2">
                                <form 
                                  @submit="saveResponse"
                                  onsubmit="return false"
                                >
                                  <div class="row">
                                    <div class="col-3 text-right">
                                      <p class="p1"><b>Tipo</b></p>
                                    </div>
                                    <div class="col-9 text-left">
                                      <div class="custom-control custom-radio custom-control-inline">
                                        <input type="radio" id="rta1" 
                                          v-model="type" name="type" value="final" class="custom-control-input"
                                          checked
                                          required
                                          >
                                        <label class="custom-control-label p1" value="final" for="rta1">Respuesta final</label>
                                      </div>
                                      <div class="custom-control custom-radio custom-control-inline">
                                        <input type="radio" id="rta2" 
                                        v-model="type" name="type" value="provisional" class="custom-control-input"
                                        required
                                        >
                                        <label class="custom-control-label p1" value="provisional" for="rta2">Respuesta provisional</label>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="row">
                                    <div class="col-3 text-right">
                                      <p class="p1"><b>Mensaje</b></p>
                                    </div>
                                    <div class="col-9 text-left">
                                      <div class="form-group">
                                        <textarea class="form-control" id="textarea1" v-model="body" rows="2" placeholder="Escribe el mensaje que acompañará la respuesta al derecho de petición..."></textarea>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="row">
                                    <div class="col-3 text-right">
                                      <p class="p1"><b>Archivos adjuntos a la respuesta</b></p>
                                    </div>
                                    <div class="col-9 text-left">
                                      <table class="table table-bordered table-striped table-hover table-sm">
                                        <thead>
                                          <tr class="p1">
                                            <th>Archivo</th>
                                            <th>Cargado por</th>
                                            <th>Adjuntar</th>
                                          </tr>
                                        </thead>
                                        <tbody>
                                          <tr v-for="(row, index) in this.uploadedFiles" :key="index">
                                            <th><p class="p1">{{row.name}}</p></th>
                                            <th><p class="p1">{{row.from}}</p></th>
                                            <th align="center"><input type="checkbox" v-model="filesAnswer" :value="row.id"></th>
                                          </tr>
                                        </tbody>
                                      </table>
                                    </div>
                                  </div>
                                  <div class="row">
                                    <div class="col-3 text-right">
                                      
                                    </div>
                                    <!--div class="col-9 text-right" style="text-decoration: underline;">
                                      <p class="p1">Añadir o quitar archivos</p>
                                    </div-->
                                  </div>
                                  <div class="row mt-2">
                                    <div class="col-3 text-right">
                                      <p class="p1"><b>Enviar a</b></p>
                                    </div>
                                    <div class="col-6 text-left">
                                      <input v-model="para" type="mail" class="form-control">
                                    </div>
                                    <div class="col-3 text-left" style="text-decoration: underline;">
                                      <p class="p1">Ver historial</p>
                                    </div>
                                  </div>
                                  <div class="col-sm-12 mt-4 mb-0 text-center">
                                    <button type="submit" class="btn btn-outline-light">
                                      <p class="p1" style="text-decoration: underline;">Enviar</p>
                                    </button>
                                  </div>
                                </form>
                              </b-card-body>

                            <b-card-header v-show="stateProcess == 3" header-tag="header" class="p-1" role="tab">
                              <p class="button1">4. Evidencia de cierre</p>
                            </b-card-header>
                            <!--b-collapse v-show="stateProcess == 1" visible id="accordion-2" accordion="my-accordion" role="tabpanel"-->
                              <b-card-body v-show="stateProcess == 3">
                                <div class="row">
                                  <div class="col-3 text-right">
                                    <p class="p1"><b>Cargar evidencia</b></p>
                                  </div>
                                  <div class="col-9 text-left">
                                    <section class="content">
                                      <div class="container-fluid">
                                        <div class="card">
                                          <div class="card-header pt-0 pb-0">
                                            <div class="row">
                                              <div class="col-sm-6">
                                                <h5 class="mb-0"></h5>
                                              </div>
                                              <div class="col-sm-6">
                                                <div class="file-upload-img">
                                                  <form id="file-upload-form">
                                                    <input 
                                                      type="file"
                                                      id="fileDocu"
                                                      @change="fileSelected"
                                                    />
                                                    <span v-if="!nameFile">
                                                      <img src="@/assets/images/settler/uploadFile2.jpg" />
                                                    </span>
                                                    <span v-else style="display:table; margin:0 auto;">
                                                      <p class="p3"><b></b></p>
                                                    </span>
                                                  </form>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </section>
                                  </div>
                                </div>
                                <div class="row mt-3">
                                  <div class="col-3 text-right">
                                    <p class="p1"><b>Solicitar evidencia</b></p>
                                  </div>
                                  <div class="col-9 text-left">
                                    <select                                       
                                      required
                                      class="custom-select mb-0"
                                      >
                                      <option value="">--Elegir un BP--</option>
                                    </select>
                                  </div>
                                </div>
                                <div class="row mt-3">
                                  <div class="col-3 text-right">
                                    <p class="p1"><b>Cerrar solicitud</b></p>
                                  </div>
                                  <div class="col-9 text-left custom-control custom-switch">                                    
                                    <p class="p1">
                                      No
                                      <label class="switch">                                      
                                        <input type="checkbox">
                                        <span class="slider round"></span>
                                      </label>
                                      Si
                                    </p>
                                  </div>
                                </div>
                              </b-card-body>
                            <!--/b-collapse-->
                          </b-card>                          
                        </div>
                        <small v-show="error.flag" class="alert-danger">{{ error.message }}</small>
                        <b-tooltip 
                          target="myButton"                          
                          placement="top"
                          :show.sync="show"
                          >
                          <b>
                            Quedan {{diffDate}} días
                          </b>
                        </b-tooltip>
                      </div>
                    </div>
                </form>          
              </div>
              <div>
                <b-modal 
                  ref="my-modal" 
                  hide-footer
                  centered
                  title="Atención al mensaje:"
                  no-close-on-backdrop
                  @hidden="hideModal">
                  <div class="d-block text-center">
                    <h3>{{this.msjModal}}</h3>
                  </div>
                  <b-button class="mt-3" variant="outline-danger"
                    block 
                    @click="hideModal">
                      Cerrar
                  </b-button>
                </b-modal>
              </div>
            </div>
            <div v-show="stateProcess != 2" class="col-12 col-md-6 col-lg-6 col-xl-6">
              <iframe width="100%" height="100%" id="pdf-iframe" :src="serverPath+'/'+infoRPl.file"></iframe>
            </div>
            <div v-show="stateProcess == 2" class="col-12 col-md-6 col-lg-6 col-xl-6">
              <Editor />
                <!--:key="keyComponent"
                :id = "this.$route.params.id"
              /-->
            </div>
          <!-- .col -->
          </div>
        <!-- .row -->
        </div>
      <!-- .layout-content -->
      </div>
    </div>
  </div>
  <!-- #page-request -->
</template>

<script>
//import TemplateLetter from "./TemplateLetter.vue";
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import { mapActions, mapState } from "vuex";
import serverConfig from "./../../services/config";
import Editor from "@/components/general/Editor.vue";

export default {
  name: "RightPetition",
  components: {
    MainBarMenu,
    Editor,
  },
  
  data() {
    return {
      serverPath: serverConfig.permisosURL,      
      error: {
        flag: false,
        class: "", //is-invalid
        message: "",
      },
      success: {
        flag: false,
        class: "", //is-valid
        message: "",
      },
      addUserForm: 0,
      fecha: false,
      nombreSol: '',
      idSol: '',
      Bene: '',
      idBene: '',
      descripcion: '',
      infoRPl: [],
      responsable: '',
      opcionResponsable: [],
      categoria: '',
      opcionCategoria: [],
      subcategoria: '',
      opcionSubcategoria: [],

      email: '',
      nameUser: '',
      namePosition: '',
      msjForum: '',
      forum: {
        participants: [],
      },

      type: '',
      body: '',
      para: '',
      filesAnswer: [],

      msjModal: "",
      flagPath: false,
      stateProcess: 0,
      nameFile: '',
      show: true,

      uploadedFiles: [
        {id: 1, name: 'Historia', from: 'Pepe'},
        {id: 2, name: 'Evidencia Fotografica', from: 'Juan'},
        {id: 3, name: 'Minuta escaneada', from: 'Jorge'},
      ],
    };
  },
  beforeMount() {
    this.actGetInfoRP(this.$route.params.id).then(() =>{
      this.infoRPl = this.infoRP.data;
      //this.participants = (this.infoRPl.participants) ? this.infoRPl.participants : [];
      this.forum.participants = (this.infoRPl.forum.participants) ? this.infoRPl.forum.participants : [];

      this.stateProcess = (this.infoRPl.status == "open") ? 0 : (this.infoRPl.status == "pending") ? 1 : 2;
      this.actGetCategories().then(() =>{
        this.categories.data.forEach(r => {
          this.opcionCategoria.push({
            'value': r.id,
            'text': r.name
          });
          //alert(JSON.stringify(r.pr_subcategories));          
          r.pr_subcategories.forEach(s => {
            //alert(s)
            if(s.pr_category_id == this.infoRPl.subcategory_id){
              this.opcionSubcategoria.push({
                'value': s.id,
                'text': s.name
              });
              this.categoria = r.id;
              this.subcategoria = this.infoRPl.subcategory_id;
            }
          });
        });

        //let categoriaTMP = this.opcionCategoria.find(c => c.value === this.infoRPl.category_id);
        //this.categoria = categoriaTMP.value;
      });
    });
    
    this.actGetResponsibles().then(() =>{
      this.responsibles.data.forEach(r => {
        this.opcionResponsable.push({
          'value': r.id,
          'text': r.name
        });
      });

    this.actGetfiles(this.$route.params.id);
    });
  },
  computed: {
    ...mapState("modCore", ["user"]),
    ...mapState("modSettle", ["categories"]),
    ...mapState("modRightPetition", [
      "infoRP",
      "responsibles",
      "files",
    ]),    

    diffDate: function(){
      let currentDay = new Date();
      let fechaInitial = new Date(this.infoRPl.created_at);
      fechaInitial.setDate(fechaInitial.getDate() + 15);
      var timeDiff = Math.abs(fechaInitial.getTime() - currentDay.getTime());      
      return Math.ceil(timeDiff / (1000 * 3600 * 24));      
    },
  },
  methods:{
    ...mapActions("modRightPetition", [
      "actGetInfoRP",
      "actGetResponsibles",
      "actSaveInfoRP",
      "actAddUserForum",
      "actGetfiles"
    ]),
    ...mapActions("modSettle", [
      "actGetCategories",
    ]),

    subcategorias(){
      this.opcionSubcategoria = [];
      this.subcategoria = '';
      this.categories.data.forEach(r => {          
          if(r.id == this.categoria){
            r.pr_subcategories.forEach(s => {
              this.opcionSubcategoria.push({
                'value': s.id,
                'text': s.name
              });
            });
          }
        });
    },

    saveInfoRP(){
      
      if(this.fecha != false){
        let data = [];
        data[0] = this.$route.params.id;      

        data[1] = {
          'reception_date': this.fecha,
          'petitioner_name': this.nombreSol,
          'petitioner_document': this.idSol,        
          'beneficiary_name': this.Bene,
          'beneficiary_document': this.idBene,
          'description': this.descripcion,
          'responsible_id': this.responsable,
          'subcategory_id': this.subcategoria,
        }

        //alert(JSON.stringify(data));
        this.actSaveInfoRP(data).then(() =>{
            this.actGetInfoRP(this.$route.params.id).then(() =>{
              this.infoRPl = [];
              this.infoRPl = this.infoRP.data;
              this.stateProcess = 1;
            });

            this.showModal("La información asociada al derecho de petición se registró correctamente",0);
          }).catch((response) => {
            this.error.flag = true;
            this.error.class = "is-invalid";
            this.error.message = "Ocurrio un error al actualizar los datos: "+response;
        });
      }
      else{
        this.showModal("Debe seleccionar la fecha de recepción",0);
      }
    },

    addUserForum(){
      var data = [];
      data[0] = this.infoRPl.forum_id;
      data[1] = {
        'name': this.nameUser,
        'position': this.namePosition,
        'email': this.email,        
        'message': this.msjForum,
      }

      this.actAddUserForum(data).then(() =>{
        this.actGetInfoRP(this.$route.params.id).then(() =>{
              this.infoRPl = [];
              this.infoRPl = this.infoRP.data;
              this.stateProcess = 1;
            });
        this.addUserForm=0;
      });

    },

    saveResponse(){
      alert(this.type);
    },    

    formatDateShow(date){
      var d = new Date(date);
      var datestring = d.getDate()+" "+this.monthNames[d.getMonth()+1] +" "+ d.getFullYear();
      return datestring;
    },

    fileSelected() {
      const dato = document.querySelector('#fileDocu');
      this.nameFile = dato.files[0].name;
      //alert(this.header_img)
    },
    
    showModal(msj,flag) {
        this.msjModal = msj;
        this.flagPath = flag;
        this.$refs['my-modal'].show()
      },
    hideModal() {
        this.$refs['my-modal'].hide()
        if(this.flagPath == 1){
          this.$router.push({ path: '/solicitudes' });
        }
     },
  }
};
</script>

<style lang="scss">
//@import url('https://fonts.googleapis.com/css2?family=Open+Sans&display=swap');
.page-rightpetition {
  .title-1 {
        font-size: 24px;
        font-weight: bold;
        color: #1C3A4E;
      }
  .cont-rightpetition-text {    
    .cont-title {
      color: #1c3a4e;
      .title-1 {
        font-size: 20px;
        font-weight: bold;
        color: #1c3a4e;
      }
      .title-2 {
        font-weight: bold;
        font-size: 25px;
        line-height: 27px;

        @media (min-width: 768px) {
          font-size: 80px;
          line-height: 80px;
        }
      }
    }
    .form-rightpetition {
      .form-group-req {
        input[type="text"] {
          height: 32px;
          border: 1px solid #454545;
          border-radius: 4px;
          padding: 0 10px;
        }
      }     
      .button1 {
        background: #E9ECEE;
        color: #1C3A4E;
        //border-radius: 50px;
        height: 25px;
        font-size: 16px;
        text-align: left !important;   
        padding-left: 5%;
        padding-right: 5%;
        
      }       
      .button2 {
        background: #1C3A4E;
        color: #ffffff;
        border-radius: 50px;
        height: 32px;
        font-size: 16px;
        text-align: left !important;   
        padding-left: 5%;
        padding-right: 5%;
        &:hover {
          background: darken(#cddce6, 5);
        }
      }
      .button3 {
        border: none;
        background-color: inherit;
        padding: 5px 10px;
        font-size: 11px;
        cursor: pointer;
        display: inline-block;
        text-decoration: underline;
      }
      .button4 {
        background: #99A6AF;
        color: #ffffff;
        border-radius: 8px;
        height: 32px;
        font-size: 16px;
        text-align: left !important;   
        padding-left: 5%;
        padding-right: 5%;
        &:hover {
          background: darken(#99A6AF, 5);
        }
      }
      .button2:hover {background: #eee;}
      .default {color: black;}         
    }
  }
  .tr1{
    font-family: "Open Sans";
    font-style: normal;
    font-weight: normal;
    font-size: 12px;
    line-height: 16px;
    color: #454545;
    padding-left: 5%;
  }   
  .td1 {
    background: #1C3A4E;
    color: #ffffff;
    font-family: "Open Sans";
    font-weight: bold;
    font-size: 12px;
    line-height: 19px;
    padding-left: 1%;
    padding-right: 1%;
    width: 100px;
  }
  .td2 {
    background: #ffffff;
    color: #1C3A4E;
    font-family: "Open Sans";
    font-weight: normal;
    font-style: normal;
    font-size: 13px;
    line-height: 19px;
    width: 95px;
    text-align: center;
  }
  .td3 {
    background: #ffffff;
    color: #303030;
    font-family: "Open Sans";
    font-weight: normal;
    font-style: normal;
    font-size: 12px;
    line-height: 25px;
    text-align: center;
  }
  .td4 {
    background: #ffffff;
    color: #303030;
    font-family: "Open Sans";
    font-weight: normal;
    font-style: normal;
    font-size: 10px;
    line-height: 12px;
    text-align: center;    
  }
  .td5 {
    background: #ffffff;
    color: #303030;
    font-family: "Open Sans";
    font-weight: normal;
    font-style: normal;
    font-size: 12px;
    line-height: 12px;
  }  
  .tabla1{  
    border-radius: 5px;
    border: 3px solid #1C3A4E;
    border-color: #1C3A4E;  
    -moz-border-radius: 6px;
    border-collapse: separate;
    border-spacing: 0px;
    width: 470px
  }
  .p1 {
    color: #1C3A4E;
    font-family: "Open Sans";
    font-weight: normal;
    font-style: normal;
    font-size: 13px;
    line-height: 19px;    
  }
  .collapsed > .when-opened,
      :not(.collapsed) > .when-closed {
          display: none;
      }
  .img1 {
    width: 18px;
    height: 18px;    
    left: 100%;
    top: 100%;     
    float: center;    
  }
  .centerImg1 {
    width: 16px;
    height: 16px;    
    top: 100%;    
    float: right;    
  }
  .mycheck 
  { 
    vertical-align: middle;
    position: relative;
    bottom: 1px;
  }
  /* The switch - the box around the slider */
  .switch {
    position: relative;
    display: inline-block;
    width: 45px;
    height: 19px;
  }

  /* Hide default HTML checkbox */
  .switch input {
    opacity: 0;
    width: 0;
    height: 0;
  }

  /* The slider */
  .slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #ccc;
    -webkit-transition: .4s;
    transition: .4s;
  }

  .slider:before {
    position: absolute;
    content: "";
    height: 12px;
    width: 12px;
    left: 4px;
    bottom: 4px;
    background-color: #242424;
    -webkit-transition: .4s;
    transition: .4s;
  }

  input:checked + .slider {
    background-color: #779B49;
  }

  input:focus + .slider {
    box-shadow: 0 0 1px #779B49;
  }

  input:checked + .slider:before {
    -webkit-transform: translateX(26px);
    -ms-transform: translateX(26px);
    transform: translateX(26px);
  }

  /* Rounded sliders */
  .slider.round {
    border-radius: 34px;
  }

  .slider.round:before {
    border-radius: 50%;
  }
  .custom-file-upload {
      border: 1px solid #ccc;
      display: inline-block;
      padding: 1px 2px;
      cursor: pointer;
  }
  input[type="file"] {
    display: none;
  }
  .scrollable {
    overflow: hidden;
    overflow-y: scroll;
    height: calc(30vh - 20px);
  }

  .file-upload-img{
    width:120px;
    height:80px;
    //border-style: dotted;
    text-align: center;
    display: flex;
    align-items: center;
  }
  .file-upload-img img{
      width:100%;
      height:100%;
  }
  input[type="file"]{
      opacity:0;
      filter:alpha(opacity=0);
      display:block;
      width:360px;
      height:200px;
      position:absolute;
      cursor:pointer;
  }

  .switch {
    position: relative;
    display: inline-block;
    width: 45px;
    height: 19px;
  }

  /* Hide default HTML checkbox */
  .switch input {
    opacity: 0;
    width: 0;
    height: 0;
  }
}
</style>