<template>
  <div id="page-homerequest" class="d-flex">
    <MainBarMenu />
    <div class="layout-content container-fluid">
      <HeadingUser />
      <div class="page-request py-3">
      <div class="container">
      <div class="row">          
        <div class="col-12 col-md-6 col-lg-7 col-xl-8">
          <div class="cont-request-text d-flex flex-column justify-content-around mt-0 mt-md-1">          
            <!-- .cont-title -->
            <form
              action="#"
              class="form-request mt-5 mb-5 mb-md-5 d-flex flex-column flex-md-row align-items-center"          >
              
                  <div role="tablist">
                    <b-card no-body class="mb-1" style="width: 700px !important;">
                      <b-card-header header-tag="header" class="cont-title" role="tab">
                        <p class="title-1 mb-0"><b>NUEVA SOLICITUD: PERMISO SINDICAL</b></p>
                      </b-card-header>
                      <b-card-header header-tag="header" class="p-1" role="tab">
                        <b-button block v-b-toggle.accordion-1 variant="info">
                          1. Datos generales para la Solicitud:
                          <span class="when-opened">                            
                            <img align="right" width="20" height="20" src="@/assets/images/icons/chevron-up.svg">
                          </span>
                          <span class="when-closed">                            
                            <img align="right" width="20" height="20" src="@/assets/images/icons/chevron-down.svg">
                          </span>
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
                                <p class="mb-md-0">Fecha Permiso:</p>
                              </div>
                              <div class="col-3">
                                <p class="mb-md-0">Inicio</p>
                              </div>
                              <div class="col-3">
                                <p class="mb-md-0">Fin</p>
                              </div>
                            </div>
                            <div class="row">
                              <div class="col-6 mb-md-5 p2">
                                <input id="p-dia" class="form-check-input" type="checkbox"/>
                                <p>Solo un dia de permiso</p>
                              </div>
                              <div class="col-3 mb-md-5">
                                <b-form-datepicker id="f-ini" v-model="value3" class="mb-2"></b-form-datepicker>                          
                              </div>
                              <div class="col-3 mb-md-5">
                                <b-form-datepicker id="f-fin" v-model="value4" class="mb-2"></b-form-datepicker>
                              </div>                        
                            </div>
                            <div class="row">                 
                              <div class="col-6">
                                <p class="mb-md-0">Motivo del permiso:</p>
                              </div>
                              <div class="col-6">
                                <textarea class="form-control" placeholder="Escribe el motivo..." id="" rows="3"></textarea>
                              </div>                        
                            </div>
                          <!--/b-card-text-->                  
                        </b-card-body>
                      </b-collapse>
                    
                      <b-card-header header-tag="header" class="p-1" role="tab">
                        <b-button block v-b-toggle.accordion-2 variant="info">
                          2. Para quien solicitas el permiso:
                          <span class="when-opened">                            
                            <img align="right" width="20" height="20" src="@/assets/images/icons/chevron-up.svg">
                          </span>
                          <span class="when-closed">                            
                            <img align="right" width="20" height="20" src="@/assets/images/icons/chevron-down.svg">
                          </span>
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
                          <span class="when-opened">                            
                            <img align="right" width="20" height="20" src="@/assets/images/icons/chevron-up.svg">
                          </span>
                          <span class="when-closed">                            
                            <img align="right" width="20" height="20" src="@/assets/images/icons/chevron-down.svg">
                          </span>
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
                                <input type="text" placeholder="Escribe el destino..." class="form-control" id="">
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
                          <span class="when-opened">                            
                            <img align="right" width="20" height="20" src="@/assets/images/icons/chevron-up.svg">
                          </span>
                          <span class="when-closed">                            
                            <img align="right" width="20" height="20" src="@/assets/images/icons/chevron-down.svg">
                          </span>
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
};
</script>

<style lang="scss">
/*.my-btn .active {
    color: #1C3A4E !important;
    background-color: #E9ECEE !important;
    border-color: #E9ECEE !important;
}*/
.page-request {
  .cont-request-text {
    .cont-title {
      color: #1c3a4e;
      .title-1 {
        font-size: 32px;
      }
      .title-2 {
        font-weight: bold;
        font-size: 34px;
        line-height: 36px;

        @media (min-width: 768px) {
          font-size: 80px;
          line-height: 80px;
        }
      }
    }
    .form-request {
      .form-group-req {
        label {
          position: absolute;
          color: #454545;
          font-size: 12px;
          background-color: #E9ECEE;
          padding: 4px;
          top: -16px;
          left: 10px;
        }
        input[type="text"] {
          height: 36px;
          border: 1px solid #454545;
          border-radius: 4px;
          padding: 0 10px;
        }
      }
      button {
        background: #E9ECEE;
        color: #1C3A4E;
        border-radius: 50px;
        height: 36px;
        font-size: 18px;
        text-align: left !important;   
        padding-left: 5%;
        //margin 30px;    
        //font-weight: bold;
        &:hover {
          background: darken(#8b969c, 5);
        }
      }
      .p1 {
        font-family: "Open Sans";
        font-style: normal;
        font-weight: 600;
        font-size: 16px;
        line-height: 22px;
        color: #454545
      }
      .p2 {
        font-family: "Open Sans";
        font-style: normal;
        font-weight: normal;
        font-size: 12px;
        line-height: 16px;
        color: #454545
      }
    }
  }
}
.collapsed > .when-opened,
    :not(.collapsed) > .when-closed {
        display: none;
    }
</style>