<template>
  <div class="main-filters">
      <div class="title-primary">
        Filtros
      </div>
    <div class="row">
      <div class="col-md-4">
        <div class="title-filters">
          Perido convencional
        </div>
        <div class="d-flex select-datapicker">
          <div class="baseline_box mb-2 m-0" tabindex="0">
            <div class="position-relative">
              <small class="text-input">Fecha inicial</small>
              <b-form-datepicker></b-form-datepicker>
            </div>
          </div>
          <div class="baseline_box mb-2 m-0" tabindex="0">
            <div class="position-relative">
              <small class="text-input">Fecha final</small>
              <b-form-datepicker></b-form-datepicker>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="title-filters">
          Sindicato
        </div>
          <div class="baseline_box mb-2" tabindex="0">
            <label>Sindicato</label>
            <b-form-select
                id="SelectSyndicate"
                class="ml-1 mt-2 mb-1 SelectCategoria">
              <option :value="null"
                      disabled>
                -- Por favor seleccione una opción --
              </option>
            </b-form-select>
          </div>
      </div>
      <div class="col-md-3" >
        <div class="title-filters">
          Sociedad
        </div>
        <div class="baseline_box mb-2" tabindex="0">
          <label>Sociedad</label>
          <b-form-select
              id="SelectSyndicate"
              class="ml-1 mt-2 mb-1 SelectCategoria"
               />
        </div>
       </div>
      <div class="col-md-3">
        <div class="title-filters">
          Nombre trabajador
        </div>
          <div class="baseline_box mb-2" tabindex="0">
            <label>Nombre, Cedula o SharpID</label>
            <b-form-select
                id="SelectSyndicate"
                class="ml-1 mt-2 mb-1 SelectCategoria"
                text-field="name" >
                <option :value="null" disabled>-- Por favor seleccione una opción --</option>
            </b-form-select>
          </div>
      </div>
      <div class="col-12">
          <button
              class="button-danger">
            Quitar todos los filtros
          </button>
      </div>
    </div>
  </div>
</template>

<script>

</script>

<style scoped>
.main-filters{
  box-shadow: 0px 0px 4px 2px rgb(0 0 0 / 15%);
  border-radius: 5px;
  padding: 25px;
  border-bottom: 1px solid #e9e9e9;
  margin-bottom: 30px;
}
.title-primary{
font-size: 24px;
font-weight: 600;
}

.title-filters{
  border-bottom: 1px solid #CCC;
  color: #1C6776;
  display: inline-block;
  padding-bottom: 10px;
  margin-bottom: 10px;
  margin-top: 20px;
  font-family: Ubuntu;
  font-size: 22px;
  font-weight: 500;
}
.text-muted {
  position: relative;
  left: initial;
  top: 0;
  padding: 0;
  width: 100%;
  text-align: left;
}
@media (min-width: 992px) {
.title-primary{
  text-align: left;
}
.title-filters {
  width: 100%;
  text-align: left;
}
}



.vue-monthly-picker {
  font-family: Ubuntu;
  font-style: normal;
  font-weight: 300 !important;
  font-size: 16px;
  margin-top: 8px;
  padding-left: 10px;
}

.text-input {
  position: absolute;
  left: 16px;
  top: -6px;
  font: normal normal 300 12px/1 "Ubuntu";
  color: #78909C;
  background: #ffffff;
  flex: none;
  order: 0;
  flex-grow: 0;
  margin: 0px 4px;
  padding: 0px 4px;
  z-index: 9;
}

.button-danger{
border-radius: 20px;
padding: 4px 8px;
}
</style>