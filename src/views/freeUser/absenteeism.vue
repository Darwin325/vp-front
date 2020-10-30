<template>
  <div id="page-homerequest" class="d-flex">
    <!--MainBarMenu /-->
    <div class="layout-content container-fluid">
      <!--HeadingUser/-->
      <div class="page-request py-3">        
        <div class="container">
          <p class="title-3 mb-0">FORMATO DE AUSENTISMO</p>
          <div class="row">
            <div class="col-12 col-md-6 col-lg-6 col-xl-6">
              <div v-if="loading" id="loader"></div>
              <div v-else class="cont-request-text d-flex flex-column justify-content-around mt-0 mt-md-1">          
                <!-- .cont-title -->
                <form                  
                  @submit="SendRequest" 
                  onsubmit="return false"
                  class="form-request mt-5 mb-5 mb-md-5 d-flex flex-column flex-md-row align-items-center">                    
                      <div role="tablist">
                        <b-card no-body class="mb-1" style="width: 530px !important;">                          
                          <b-card-header header-tag="header" class="p-1" role="tab">
                            <b-button class="button1" block v-b-toggle.accordion-1 variant="info">                              
                               Datos del trabajador
                              <span class="when-opened">                            
                                <img class="centerImg1" src="@/assets/images/icons/chevron-up.svg">
                              </span>
                              <span class="when-closed">                            
                                <img class="centerImg1" src="@/assets/images/icons/chevron-down.svg">
                              </span>
                            </b-button>
                          </b-card-header>
                          <b-collapse id="accordion-1" visible accordion="my-accordion" role="tabpanel">
                            <b-card-body>
                                <div class="row">
                                  <div class="col-3">
                                    <p class="p1">Ciudad</p>
                                  </div>
                                  <div class="col-9">
                                    <input type="text"
                                    v-model="motivoPermiso"                                    
                                    class="form-control"
                                    required>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-3">
                                    <p class="p1">Fecha</p>
                                  </div>
                                  <div class="col-9">
                                    <b-form-datepicker
                                      v-model="fechaIni" 
                                      class="mb-2"
                                      :date-format-options="{ year: 'numeric' , month: 'numeric', day: 'numeric' }"
                                      placeholder="AAAA-DD-MM"
                                      required
                                      >
                                    </b-form-datepicker>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-3">
                                    <p class="p1">Nombre</p>
                                  </div>
                                  <div class="col-9">
                                    <input type="text"
                                    v-model="motivoPermiso"                                    
                                    class="form-control"
                                    required>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-3">
                                    <p class="p1">Vicepresidencia</p>
                                  </div>
                                  <div class="col-9">
                                    <input type="text"
                                    v-model="motivoPermiso"                                    
                                    class="form-control"
                                    required>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-3">
                                    <p class="p1">División</p>
                                  </div>
                                  <div class="col-9">
                                    <input type="text"
                                    v-model="motivoPermiso"                                    
                                    class="form-control"
                                    required>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-3">
                                    <p class="p1">Código SAP</p>
                                  </div>
                                  <div class="col-9">
                                    <input type="text"
                                    v-model="motivoPermiso"                                    
                                    class="form-control"
                                    required>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-3">
                                    <p class="p1">Cedula:</p>
                                  </div>
                                  <div class="col-9">
                                    <input type="text"
                                    v-model="motivoPermiso"                                    
                                    class="form-control"
                                    required>
                                  </div>
                                </div>
                              <!--/b-card-text-->
                            </b-card-body>
                          </b-collapse>
                        
                          <b-card-header header-tag="header" class="p-1" role="tab">
                            <b-button class="button1" block v-b-toggle.accordion-2 variant="info">
                              Tipo de permiso y/o licencia
                              <span class="when-opened">                            
                                <img class="centerImg1" src="@/assets/images/icons/chevron-up.svg">
                              </span>
                              <span class="when-closed">                            
                                <img class="centerImg1" src="@/assets/images/icons/chevron-down.svg">
                              </span>
                            </b-button>
                          </b-card-header>
                          <b-collapse id="accordion-2" accordion="my-accordion" role="tabpanel">
                            <b-card-body>
                              <b-card-text>
                                <div class="row">
                                  <div class="col-4">
                                    <p class="p1">Licencia por luto</p>
                                  </div>
                                  <div class="col-2">
                                    <p class="p2">
                                      <input id="p-dia" 
                                        class="mycheck" 
                                        type="checkbox" 
                                        v-model="unDiaPermiso"                                        
                                        >                                        
                                    </p>
                                  </div>
                                  <div class="col-4">
                                    <p class="p1">Licencia remunerada</p>
                                  </div>
                                  <div class="col-2">
                                    <p class="p2">
                                      <input id="p-dia" 
                                        class="mycheck" 
                                        type="checkbox" 
                                        v-model="unDiaPermiso"                                        
                                        >                                        
                                    </p>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-4">
                                    <p class="p1">Matrimonio</p>
                                  </div>
                                  <div class="col-2">
                                    <p class="p2">
                                      <input id="p-dia" 
                                        class="mycheck" 
                                        type="checkbox" 
                                        v-model="unDiaPermiso"                                        
                                        >                                        
                                    </p>
                                  </div>
                                  <div class="col-4">
                                    <p class="p1">Licencia no remunerada</p>
                                  </div>
                                  <div class="col-2">
                                    <p class="p2">
                                      <input id="p-dia" 
                                        class="mycheck" 
                                        type="checkbox" 
                                        v-model="unDiaPermiso"                                        
                                        >                                        
                                    </p>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-4">
                                    <p class="p1">Jurado de votación</p>
                                  </div>
                                  <div class="col-2">
                                    <p class="p2">
                                      <input id="p-dia" 
                                        class="mycheck" 
                                        type="checkbox" 
                                        v-model="unDiaPermiso"                                        
                                        >                                        
                                    </p>
                                  </div>
                                  <div class="col-4">
                                    <p class="p1">Calamidad domestica</p>
                                  </div>
                                  <div class="col-2">
                                    <p class="p2">
                                      <input id="p-dia" 
                                        class="mycheck" 
                                        type="checkbox" 
                                        v-model="unDiaPermiso"                                        
                                        >                                        
                                    </p>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-4">
                                    <p class="p1">Sufragante</p>
                                  </div>
                                  <div class="col-2">
                                    <p class="p2">
                                      <input id="p-dia" 
                                        class="mycheck" 
                                        type="checkbox" 
                                        v-model="unDiaPermiso"                                        
                                        >                                        
                                    </p>
                                  </div>
                                  <div class="col-4">
                                    <p class="p1">Licencia Maternidad</p>
                                  </div>
                                  <div class="col-2">
                                    <p class="p2">
                                      <input id="p-dia" 
                                        class="mycheck" 
                                        type="checkbox" 
                                        v-model="unDiaPermiso"                                        
                                        >                                        
                                    </p>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-4">
                                    <p class="p1">Cita medica</p>
                                  </div>
                                  <div class="col-2">
                                    <p class="p2">
                                      <input id="p-dia" 
                                        class="mycheck" 
                                        type="checkbox" 
                                        v-model="unDiaPermiso"                                        
                                        >                                        
                                    </p>
                                  </div>
                                  <div class="col-4">
                                    <p class="p1">Licencia Paternidad</p>
                                  </div>
                                  <div class="col-2">
                                    <p class="p2">
                                      <input id="p-dia" 
                                        class="mycheck" 
                                        type="checkbox" 
                                        v-model="unDiaPermiso"                                        
                                        >                                        
                                    </p>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-4">
                                    <p class="p1">Incapacidad (EG - AT) </p>
                                  </div>
                                  <div class="col-2">
                                    <p class="p2">
                                      <input id="p-dia" 
                                        class="mycheck" 
                                        type="checkbox" 
                                        v-model="unDiaPermiso"                                        
                                        >                                        
                                    </p>
                                  </div>
                                  <div class="col-4">
                                    <p class="p1">Otra</p>
                                  </div>
                                  <div class="col-2">
                                    <p class="p2">
                                      <input id="p-dia" 
                                        class="mycheck" 
                                        type="checkbox" 
                                        v-model="unDiaPermiso"                                        
                                        >                                        
                                    </p>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-12">
                                    <textarea class="form-control" v-model="infoAdicional" placeholder="Otro motivo" rows="3"></textarea>
                                  </div>                            
                                </div>  
                              </b-card-text>
                            </b-card-body>
                          </b-collapse>

                          <b-card-header header-tag="header" class="p-1" role="tab">
                            <b-button class="button1" block v-b-toggle.accordion-3 variant="info">
                              Información del permiso:
                              <span class="when-opened">                            
                                <img class="centerImg1" src="@/assets/images/icons/chevron-up.svg">
                              </span>
                              <span class="when-closed">                            
                                <img class="centerImg1" src="@/assets/images/icons/chevron-down.svg">
                              </span>
                            </b-button>
                          </b-card-header>
                          <b-collapse id="accordion-3" accordion="my-accordion" role="tabpanel">
                            <b-card-body>
                              <b-card-text>
                                <div class="row">
                                  <div class="col-3">
                                    <p class="p1">Fecha inicio</p>
                                  </div>
                                  <div class="col-3">
                                    <b-form-datepicker
                                      v-model="fechaIni" 
                                      class="mb-2"
                                      :date-format-options="{ year: 'numeric' , month: 'numeric', day: 'numeric' }"
                                      placeholder="AAAA-DD-MM"
                                      required
                                      >
                                    </b-form-datepicker>
                                  </div>
                                  <div class="col-3">
                                    <p class="p1">Hora inicio</p>
                                  </div>
                                  <div class="col-3">
                                    <input type="text"
                                    v-model="motivoPermiso"                                    
                                    class="form-control"
                                    required>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-3">
                                    <p class="p1">Fecha fin</p>
                                  </div>
                                  <div class="col-3">
                                    <b-form-datepicker
                                      v-model="fechaIni" 
                                      class="mb-2"
                                      :date-format-options="{ year: 'numeric' , month: 'numeric', day: 'numeric' }"
                                      placeholder="AAAA-DD-MM"
                                      required
                                      >
                                    </b-form-datepicker>
                                  </div>
                                  <div class="col-3">
                                    <p class="p1">Hora fin</p>
                                  </div>
                                  <div class="col-3">
                                    <input type="text"
                                    v-model="motivoPermiso"                                    
                                    class="form-control"
                                    required>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-12 mb-md-5">
                                    <textarea class="form-control" v-model="infoAdicional" placeholder="Observaciones (Registre aquí lo que usted o su jefe consideren adicional a la información ya suministrada)" rows="10"></textarea>
                                  </div>                            
                                </div>                          
                              </b-card-text>                  
                            </b-card-body>
                          </b-collapse>

                          <b-card-header header-tag="header" class="p-1" role="tab">
                            <b-button class="button1" block v-b-toggle.accordion-4 variant="info">
                              Anexos
                              <span class="when-opened">                            
                                <img class="centerImg1" src="@/assets/images/icons/chevron-up.svg">
                              </span>
                              <span class="when-closed">                            
                                <img class="centerImg1" src="@/assets/images/icons/chevron-down.svg">
                              </span>
                            </b-button>
                          </b-card-header>
                          <b-collapse id="accordion-4" accordion="my-accordion" role="tabpanel">
                            <b-card-body>
                              <b-card-text>
                                <div class="row">
                                  <div class="col-4">
                                    <p class="p1">Licencia por luto</p>
                                  </div>
                                  <div class="col-2">
                                    <p class="p2">
                                      <input id="p-dia" 
                                        class="mycheck" 
                                        type="checkbox" 
                                        v-model="unDiaPermiso"                                        
                                        >                                        
                                    </p>
                                  </div>
                                  <div class="col-4">
                                    <p class="p1">Certificados</p>
                                  </div>
                                  <div class="col-2">
                                    <p class="p2">
                                      <input id="p-dia" 
                                        class="mycheck" 
                                        type="checkbox" 
                                        v-model="unDiaPermiso"                                        
                                        >                                        
                                    </p>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-4">
                                    <p class="p1">Copia carnet</p>
                                  </div>
                                  <div class="col-2">
                                    <p class="p2">
                                      <input id="p-dia" 
                                        class="mycheck" 
                                        type="checkbox" 
                                        v-model="unDiaPermiso"                                        
                                        >                                        
                                    </p>
                                  </div>
                                  <div class="col-4">
                                    <p class="p1">Registros</p>
                                  </div>
                                  <div class="col-2">
                                    <p class="p2">
                                      <input id="p-dia" 
                                        class="mycheck" 
                                        type="checkbox" 
                                        v-model="unDiaPermiso"                                        
                                        >                                        
                                    </p>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-4">
                                    <p class="p1">Copias cedulas</p>
                                  </div>
                                  <div class="col-2">
                                    <p class="p2">
                                      <input id="p-dia" 
                                        class="mycheck" 
                                        type="checkbox" 
                                        v-model="unDiaPermiso"                                        
                                        >                                        
                                    </p>
                                  </div>
                                  <div class="col-4">
                                    <p class="p1">Historias clinicas</p>
                                  </div>
                                  <div class="col-2">
                                    <p class="p2">
                                      <input id="p-dia" 
                                        class="mycheck" 
                                        type="checkbox" 
                                        v-model="unDiaPermiso"                                        
                                        >                                        
                                    </p>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-12">
                                    <p class="p1">Otros</p>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-12">
                                    <textarea class="form-control" v-model="infoAdicional" placeholder="¿Cuales?" rows="3"></textarea>
                                  </div>                            
                                </div>  
                              </b-card-text>
                            </b-card-body>
                          </b-collapse>

                          <b-card-header header-tag="header" class="p-1" role="tab">
                            <b-button class="button1" block v-b-toggle.accordion-5 variant="info">
                              Autorizaciones
                              <span class="when-opened">                            
                                <img class="centerImg1" src="@/assets/images/icons/chevron-up.svg">
                              </span>
                              <span class="when-closed">                            
                                <img class="centerImg1" src="@/assets/images/icons/chevron-down.svg">
                              </span>
                            </b-button>
                          </b-card-header>
                          <b-collapse id="accordion-5" accordion="my-accordion" role="tabpanel">
                            <b-card-body>
                              <b-card-text>
                                <div class="row">
                                  <div class="col-3">
                                    <p class="p1">Nombre jefe inmediato</p>
                                  </div>
                                  <div class="col-9">
                                    <p class="p2">
                                      <input type="text"
                                    v-model="motivoPermiso"                                    
                                    class="form-control"
                                    required>                                      
                                    </p>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-3">
                                    <p class="p1">Firma jefe inmediato</p>
                                  </div>
                                  <div class="col-9">
                                    <p class="p2">
                                      <input type="text"
                                    v-model="motivoPermiso"                                    
                                    class="form-control"
                                    required>                                     
                                    </p>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-3">
                                    <p class="p1">Nombre director de área</p>
                                  </div>
                                  <div class="col-9">
                                    <p class="p2">
                                      <input type="text"
                                    v-model="motivoPermiso"                                    
                                    class="form-control"
                                    required>                                      
                                    </p>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-3">
                                    <p class="p1">Firma trabajador</p>
                                  </div>
                                  <div class="col-9">
                                    <p class="p2">
                                      <input type="text"
                                    v-model="motivoPermiso"                                    
                                    class="form-control"
                                    required>                                     
                                    </p>
                                  </div>
                                </div>
                              </b-card-text>
                            </b-card-body>
                          </b-collapse>

                          <b-card-header header-tag="header" class="p-1" role="tab">
                            <b-button class="button1" block v-b-toggle.accordion-6 variant="info">
                              Uso exclusivo del CSRH
                              <span class="when-opened">                            
                                <img class="centerImg1" src="@/assets/images/icons/chevron-up.svg">
                              </span>
                              <span class="when-closed">                            
                                <img class="centerImg1" src="@/assets/images/icons/chevron-down.svg">
                              </span>
                            </b-button>
                          </b-card-header>
                          <b-collapse id="accordion-6" accordion="my-accordion" role="tabpanel">
                            <b-card-body>
                              <b-card-text>
                                <div class="row">
                                  <div class="col-3">
                                    <p class="p1">Nombre</p>
                                  </div>
                                  <div class="col-9">
                                    <p class="p2">
                                      <input type="text"
                                    v-model="motivoPermiso"                                    
                                    class="form-control"
                                    required>                                      
                                    </p>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-3">
                                    <p class="p1">Fecha recibido</p>
                                  </div>
                                  <div class="col-9">
                                    <b-form-datepicker
                                      v-model="fechaIni" 
                                      class="mb-2"
                                      :date-format-options="{ year: 'numeric' , month: 'numeric', day: 'numeric' }"
                                      placeholder="AAAA-DD-MM"
                                      required
                                      >
                                    </b-form-datepicker>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-12">
                                    <p class="p1">Validaciones de la información</p>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-3">
                                    <p class="p1">OK</p>
                                  </div>
                                  <div class="col-1">
                                    <p class="p2">
                                      <input id="p-dia" 
                                        class="mycheck" 
                                        type="checkbox" 
                                        v-model="unDiaPermiso"                                        
                                        >                                        
                                    </p>
                                  </div>
                                  <div class="col-3">
                                    <p class="p1">Incompleto</p>
                                  </div>
                                  <div class="col-1">
                                    <p class="p2">
                                      <input id="p-dia" 
                                        class="mycheck" 
                                        type="checkbox" 
                                        v-model="unDiaPermiso"                                        
                                        >                                        
                                    </p>
                                  </div>
                                  <div class="col-3">
                                    <p class="p1">Devuelto</p>
                                  </div>
                                  <div class="col-1">
                                    <p class="p2">
                                      <input id="p-dia" 
                                        class="mycheck" 
                                        type="checkbox" 
                                        v-model="unDiaPermiso"                                        
                                        >                                        
                                    </p>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-12">
                                    <textarea class="form-control" v-model="infoAdicional" placeholder="Observaciones" rows="3"></textarea>
                                  </div>                            
                                </div>  
                              </b-card-text>
                            </b-card-body>
                          </b-collapse>

                        </b-card>
                        <div class="row">
                          <div class="col-6 pt-5" align="center">
                            <router-link :to="'/inforequest/'+this.$route.params.id+'/'+this.$route.params.cc">  
                              <button class="button2">
                                  <img class="img1" src="@/assets/images/icons/exitWhite.svg">
                                Volver
                              </button>
                            </router-link>
                          </div>
                          <div class="col-6 pt-5" align="center">
                            <button type="submit" class="button2">
                            <img class="logoImg" src="@/assets/images/icons/sendM.svg">
                            Guardar formato
                            </button>
                          </div>                          
                        </div>
                        <div class="row">
                          <div class="col-12 pt-5" align="center">
                            <small v-show="error.flag" class="alert-danger">
                              <b align="center">{{ error.message }}</b>
                            </small>
                            <small v-show="success.flag" class="alert-heading">                            
                              <b-alert show variant="success">
                                <strong>{{ success.message }}</strong>
                              </b-alert>
                            </small>
                          </div>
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
            <!--div class="col-12 col-md-6 col-lg-6 col-xl-6">
              <TemplateLetter 
                :bp = "bp.text"
                :fechaIni = "fechaIni"
                :fechaFin = "fechaFin2"
                :motivoPermiso= "motivoPermiso"
                :colaboradores = "colaboradores"
                :infoAdicional = "infoAdicional"
                :ciudadActividad = "ciudadActividad"
                :tiquetes= "ticket"
              >
              </TemplateLetter>
            </div-->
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
//import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import { mapActions, mapState } from "vuex";
import serverConfig from "./../../services/config";

export default {
  name: "Ausentismo",
  components: {
    //MainBarMenu,
    //TemplateLetter,
    //HeadingUser,    
  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
      error: {
        flag: false,
        class: "", //is-valid
        message: "",
      },
      success: {
        flag: false,
        class: "", //is-invalid
        message: "",
      },
      bp: '',
      msjModal: '',
      flagPath: 0,
      unDiaPermiso: '',
      fechaIni: null,
      fechaFin: '',
      motivoPermiso: '',
      ciudadActividad: '',      
      colaboradores: [],
      colaborador: [],      
      horaIda: '6am',
      horaRegreso: '6pm',
      ticket: false,
      type: 'Nacional',
      viaticos: false,
      infoAdicional: '',
      trabajadores: [],
      aprobadores: [],
      approverSel: [],      
    };
  },
  beforeMount() {
    /*this.actGetAvailability().then(() =>{
        if(this.availability.message === true){
          this.actGetBP();
          this.actGetWorkers(this.user.labor_union_admin_id);
        }
        else{
          this.flagPath = 1;
          this.$refs['my-modal-availability'].show();
        }
      }).catch((response) => {
              this.error.flag = true;
              this.error.class = "is-invalid";
              this.error.message = "No se pudo conectar al servicio: "+response;
            });*/
  },
  computed: {    
    ...mapState("modCore", ["user"]),
    ...mapState("modRequest",[
      "bps",
      "workers",      
      "loading",
      "availability",
      ]), 

    fechaFin2: function() {      
      return (this.unDiaPermiso) ? this.fechaIni : this.fechaFin;
    },

    diffDate: function(){
      let currentDay = new Date();
      let fechaInitial = (this.fechaIni) ? new Date(this.fechaIni) : currentDay;
      var timeDiff = Math.abs(fechaInitial.getTime() - currentDay.getTime());      
      return Math.ceil(timeDiff / (1000 * 3600 * 24));      
    },
  },

  /*mounted: function(){
    this.$nextTick(function () {
      this.colaboradores[this.indexGlobal]['approvers'] = this.approvers.data;
    })
    return this.colaboradores;
  },*/

  
  methods:{
    ...mapActions("modRequest", [
      "actSaveRequest",
      "actGetBP",
      "actGetWorkers",
      "actGetAvailability",
    ]),

    async SendRequest() {

      this.fechaFin = (this.unDiaPermiso == true) ? this.fechaIni : this.fechaFin;
      
      if(this.fechaIni <= this.fechaFin){
        if(this.fechaIni && this.fechaFin && this.colaboradores.length > 0 && this.infoAdicional){
          let data = null;
          let information = [];
          this.error.flag = false;
          this.error.class = "";

          // Elimina valores undefined del array
          var approverSel2 = this.approverSel.filter(function(x) {
            return x !== undefined;
          });
          //alert(JSON.stringify(approverSel2));
          //Valida que todos los colaboradores tengan seleccionado un Aprobador
          if(approverSel2.length == this.colaboradores.length){

            for(let i=0; i<this.colaboradores.length; i++){
              information.push({
                "sharp_id" : this.colaboradores[i].sharp_id,
                "type" : this.type,
                "origin" : (this.colaboradores[i].city) ? this.colaboradores[i].city : "Demo",
                "destination" : this.ciudadActividad,
                "departureTime" : this.horaIda,
                "returnTime" : this.horaRegreso,
                "viaticReminder" : this.viaticos,
                "approver_id" : approverSel2[i]
              })
            }
            data = {'businessPartner_id': this.bp.id, 
                    'startDate': this.fechaIni,
                    'endDate': (this.unDiaPermiso) ? this.fechaIni : this.fechaFin, //Valida si es solo una fecha
                    'reason': this.motivoPermiso,
                    'additionalInfo': this.infoAdicional,
                    "tickets" : this.ticket,
                    'information': information
                  };
            //alert(JSON.stringify(data));
            let response = await this.actSaveRequest(data);
            //console.log("Respuesta de API: "+JSON.stringify(response));          
            if (response.message == true) {            
              this.showModal('La solicitud se envio con exito!',1);
            }     
            else{
              this.error.flag = true;
              this.error.class = "is-invalid";
              this.error.message = "Los datos no se guardaron correctamente: "+JSON.stringify(response);        
            }
          }
          else{
            this.showModal('Debe seleccionar todos los aprobadores.',0);
          }
        }            
        else{
          this.showModal('Existen campos sin diligenciar (FECHAS, COLABORADORES o INFORMACIÓN ADICIONAL',0);
        }
      }  
      else{
        this.showModal('La fecha Inicial no puede ser menor a la fecha Final.',0);
      }
    },

    loadApprovers(data){
      //alert(JSON.stringify(data[data.length-1].sharp_id));      
      this.actApproverSggsted(data[data.length-1].sharp_id).then(() =>{
        this.colaboradores[data.length-1]['approvers'] = this.approvers.data;
      }).catch((response) => {
              this.error.flag = true;
              this.error.class = "is-invalid";
              this.error.message = "No se pudo conectar al servicio: "+response;
            });
      

    },
    formatDate(date) {
      var d = new Date(date),
      month = '' + (d.getMonth() + 1),
      day = '' + d.getDate(),
      year = d.getFullYear();

      if (month.length < 2) 
        month = '0' + month;
      if (day.length < 2) 
        day = '0' + day;
      return [year, month, day].join('-');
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
     hideModalAvailability(){
       this.$router.push({ path: '/solicitudes' });
     }
  }  
};
</script>

<style lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Open+Sans&display=swap');
.page-request {
  .title-3 {
        font-size: 24px;
        font-weight: bold;
        color: #1C3A4E;
      }
  .cont-request-text {    
    .cont-title {
      color: #1c3a4e;
      .title-1 {
        font-size: 40px;
        font-weight: bold;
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
    .form-request {         
      .button1 {
        background: #E9ECEE;
        color: #1C3A4E;
        //border-radius: 50px;
        height: 32px;
        font-size: 16px;
        text-align: left !important;   
        padding-left: 5%;
        padding-right: 5%;
        &:hover {
          background: darken(#cddce6, 5);
        }
      } 
      .button2 {
        background: #8d9092;
        color: #ffffff;
        border-color: #8d9092;
        font-family: "Poppins";
        border-radius: 100px;
        height: 42px;
        width: 220px;
        font-size: 14px;
        text-align: center !important;  
        padding-left: 2%;
        padding-right: 2%;
        &:hover {
          background: darken(#7a7c7e, 5);
        }
      }
    }
  }
  .p1 {
    font-family: "Open Sans";
    font-style: normal;
    font-weight: 600;
    font-size: 12px;
    line-height: 16px;
    color: #454545;
  }
  .p2 {
    font-family: "Open Sans";
    font-style: normal;
    font-weight: 600;
    font-size: 10px;
    line-height: 15px;
    color: #979494;
    text-align: left !important;  
  } 
  .p3 {
    font-family: "Open Sans";
    font-style: normal;
    font-weight: 600;
    font-size: 12px;
    line-height: 16px;
    color: #999797;
  } 
  .collapsed > .when-opened,
      :not(.collapsed) > .when-closed {
          display: none;
      }
  .centerImg1 {
    width: 16px;
    height: 16px;
    //position: absolute;
    //left: 50%;
    top: 100%; 
    //margin-left: -8px;
    //margin-top: 8px;
    float: right;
    //clear: right;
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
    background-color: green;
  }

  input:focus + .slider {
    box-shadow: 0 0 1px green;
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

  .style-filter .vs__search::placeholder,
  .style-filter .vs__dropdown-toggle,
  .style-filter .vs__dropdown-menu {
    background: #dfe5fb;
    border: none;
    color: #394066;
    text-transform: lowercase;
    font-variant: small-caps;
    font-size: 11px;
    line-height: 12px;
  }

  .style-filter .vs__clear,
  .style-filter .vs__open-indicator {
    fill: #394066;
  }

  /* Center the loader */
  #loader {
    position: absolute;
    left: 50%;
    top: 50%;
    z-index: 1;
    width: 150px;
    height: 150px;
    margin: -75px 0 0 -75px;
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
}
</style>