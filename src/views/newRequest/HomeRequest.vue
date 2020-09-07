<template>
  <div id="page-onboarding" class="d-flex">
    <MainBarMenu />
    <div class="layout-content container-fluid">
      <HeadingUser />
      <div class="page-login py-3">
      <div class="container">
      <div class="row">          
        <div class="col-12 col-md-6 col-lg-7 col-xl-8">
          <div class="cont-login-text d-flex flex-column justify-content-around mt-0 mt-md-5">          
            <!-- .cont-title -->
            <form
              action="#"
              class="form-identification mt-5 mb-5 mb-md-5 d-flex flex-column flex-md-row align-items-center"          >
              
                  <div role="tablist">
                    <b-card no-body class="mb-1" style="width: 700px !important;">
                      <b-card-header header-tag="header" class="cont-title" role="tab">
                        <p class="title-1 mb-0">NUEVA SOLICITUD: PERMISO SINDICAL</p>
                      </b-card-header>
                      <b-card-header header-tag="header" class="p-1" role="tab">
                        <b-button block v-b-toggle.accordion-1 variant="info">
                          1. Datos generales para la Solicitud:
                        </b-button>
                      </b-card-header>
                      <b-collapse id="accordion-1" visible accordion="my-accordion" role="tabpanel">
                        <b-card-body>
                          <!--b-card-text-->   
                            <div class="row">
                              <div class="col-6 mb-md-5">
                                <p>Business Partner:</p>
                              </div>
                              <div class="col-6 mb-md-5">
                                <select id="bp" name="bp" class="form-control">
                                  <option value="">Lorem ipsum dolor sit amet.</option>
                                  <option value="">Lorem ipsum dolor sit amet.</option>
                                  <option value="">Lorem ipsum dolor sit amet.</option>
                                  <option value="">Lorem ipsum dolor sit amet.</option>
                                </select>
                              </div>
                            </div>
                            <div class="row">                 
                              <div class="col-6">
                                <p class="mb-md-0">Fecha Permiso</p>
                              </div>
                              <div class="col-3">
                                <p class="mb-md-0">Inicio</p>
                              </div>
                              <div class="col-3">
                                <p class="mb-md-0">Fin</p>
                              </div>
                            </div>
                            <div class="row">
                              <div class="col-6 mb-md-5">
                                <input id="p-dia" class="form-check-input" type="checkbox"/>
                                <p class="mb-md-5">Solo un dia de permiso</p>
                              </div>
                              <div class="col-3 mb-md-5">
                                <b-form-datepicker id="f-ini" v-model="value" class="mb-2"></b-form-datepicker>                          
                              </div>
                              <div class="col-3 mb-md-5">
                                <b-form-datepicker id="f-fin" v-model="value" class="mb-2"></b-form-datepicker>
                              </div>                        
                            </div>
                            <div class="row">                 
                              <div class="col-6">
                                <p class="mb-md-0">Motivo del permiso:</p>
                              </div>
                              <div class="col-6">
                                <textarea class="form-control" id="exampleFormControlTextarea1" rows="3"></textarea>
                              </div>                        
                            </div>
                          <!--/b-card-text-->                  
                        </b-card-body>
                      </b-collapse>
                    
                      <b-card-header header-tag="header" class="p-1" role="tab">
                        <b-button block v-b-toggle.accordion-2 variant="info">
                          2. Para quien solicitas el permiso:
                        </b-button>
                      </b-card-header>
                      <b-collapse id="accordion-2" accordion="my-accordion" role="tabpanel">
                        <b-card-body>
                          <b-card-text>    
                            <div class="row">                 
                              <div class="col-6">
                                <p>Colaboradores</p>
                              </div>
                              <div class="col-6">
                                <p>ID Sharp</p>
                              </div>                        
                            </div>                                                                 
                            <div class="row">                 
                              <div class="col-6">
                                <input type="text" class="form-control" id="">
                              </div>
                              <div class="col-6">
                                <input type="text" class="form-control" id="">
                              </div>                        
                            </div>
                            <div class="row">                 
                              <div class="col-6">
                                <input type="text" class="form-control" id="">
                              </div>
                              <div class="col-6">
                                <input type="text" class="form-control" id="">
                              </div>                        
                            </div>
                            <div class="row">                 
                              <div class="col-6">
                                <input type="text" class="form-control" id="">
                              </div>
                              <div class="col-6">
                                <input type="text" class="form-control" id="">
                              </div>                        
                            </div>
                            <div class="row">                 
                              <div class="col-6">
                                <input type="text" class="form-control" id="">
                              </div>
                              <div class="col-6">
                                <input type="text" class="form-control" id="">
                              </div>                        
                            </div>
                            <div class="row">                 
                              <div class="col-6">
                                <input type="text" class="form-control" id="">
                              </div>
                              <div class="col-6">
                                <input type="text" class="form-control" id="">
                              </div>                        
                            </div>
                            <div class="row">                 
                              <div class="col-6">
                                <input type="text" class="form-control" id="">
                              </div>
                              <div class="col-6">
                                <input type="text" class="form-control" id="">
                              </div>                        
                            </div>
                          </b-card-text>                  
                        </b-card-body>
                      </b-collapse>

                      <b-card-header header-tag="header" class="p-1" role="tab">
                        <b-button block v-b-toggle.accordion-3 variant="info">
                          3. Información de los tiquetes:
                        </b-button>
                      </b-card-header>
                      <b-collapse id="accordion-3" accordion="my-accordion" role="tabpanel">
                        <b-card-body>
                          <b-card-text>   
                            <div class="row">
                              <div class="col-6 mb-md-5">
                                <p>Destino:</p>
                              </div>
                              <div class="col-6 mb-md-5">
                                <input type="text" class="form-control" id="">
                              </div>
                            </div>
                            <div class="row">                 
                              <div class="col-6">
                                <p class="mb-md-0">Horario sugeridos:</p>
                              </div>
                              <div class="col-3">
                                <p class="mb-md-0">Ida</p>
                              </div>
                              <div class="col-3">
                                <p class="mb-md-0">Regreso</p>
                              </div>
                            </div>
                            <div class="row">    
                              <div class="col-6">
                                <p class="mb-md-0"></p>
                              </div>                        
                              <div class="col-3 mb-md-5">
                                <b-form-timepicker v-model="value1" locale="es"></b-form-timepicker>
                              </div>
                              <div class="col-3 mb-md-5">
                                <b-form-timepicker v-model="value2" locale="es"></b-form-timepicker>
                              </div>                        
                            </div>
                            <div class="row">                 
                              <div class="col-6">
                                <p class="mb-md-0">Recordatorio de viáticos:</p>
                              </div>
                              <div class="col-6">
                                <input type="radio">No
                                <input type="radio">Si
                              </div>                        
                            </div>
                            <div class="row">                 
                              <div class="col-6">
                                <p class="mb-md-0"></p>
                              </div>
                              <div class="col-6">
                                <p class="mb-md-0">Esto solo le recordara al colaborador solicitar sus viaticos por Mobilexpense cuando consulte su Virtual Partner</p>
                              </div>                        
                            </div>
                          </b-card-text>                  
                        </b-card-body>
                      </b-collapse>

                      <b-card-header header-tag="header" class="p-1" role="tab">
                        <b-button block v-b-toggle.accordion-4 variant="info">
                          4. Información adicional:
                        </b-button>
                      </b-card-header>
                      <b-collapse id="accordion-4" accordion="my-accordion" role="tabpanel">
                        <b-card-body>
                          <b-card-text>   
                            <div class="row">
                              <div class="col-12 mb-md-5">
                                <textarea class="form-control" placeholder="Escribe un mensaje adicional para el aprobador..." rows="10"></textarea>
                              </div>                            
                            </div>                          
                          </b-card-text>                  
                        </b-card-body>
                      </b-collapse>

                    </b-card>
                  </div>              
            </form>          
          </div>            
        </div>
        <!-- .col -->
      </div>
      <!-- .row -->
    </div>
    <!-- .layout-content -->
  </div>
  </div>
  </div>
  <!-- #page-onboarding -->
</template>

<script>
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";

export default {
  name: "HomeOnBoarding",
  components: {
    MainBarMenu,
    HeadingUser,    
  },
  data() {
    return {      
    };
  },

  methods: {
    next() {
      this.$refs.flickity.next();
    },

    previous() {
      this.$refs.flickity.previous();
    },
  },
};
</script>

<style lang="scss">
/** Carousel */
.cont-carousel {
  height: calc(100vh - 70px);
  padding-top: 50px;
  margin-bottom: 70px;

  @media (min-width: 768px) {
    padding-top: calc(50% - 300px);
  }

  @media (min-width: 992px) {
    padding-top: calc(50% - 150px);
  }

  @media (min-width: 1200px) {
    padding-top: calc(50% - 300px);
  }

  .carousel-cell {
    width: 100%;
    min-height: 300px;
    height: auto;

    img {
      width: 100%;
      max-width: 380px;
      height: auto;
    }

    h2 {
      color: #303030;
      font-size: 25px;

      @media (min-width: 768px) {
        font-size: 32px;
      }
    }

    p {
      font-size: 16px;

      @media (min-width: 768px) {
        font-size: 20px;
      }
    }
  }
}
</style>