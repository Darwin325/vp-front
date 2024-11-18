<template>
  <div class="w-100">
    <div class="mb-4">
      <h1 class="mb-4">Prestación asistencial a terceros</h1>
      <div class="section">
        <div class="col-md-6">
          <SelectSearch
            placeholder="Seleccionar Empleado"
            name="name"
            label="Empleado"
            :options="employess"
            :loading="loading"
            :disabled="false"
            :value="employee"
            @input="(value) => selectedEmployee(value)"
            @search="(value) => searchEmployee(value)"
          />
        </div>
      </div>
    </div>
    <div class="mb-4">
      <form @submit.prevent="save()">
        <div class="content-form-employee-2 mb-5">
          <div class="header">Registro - prestación asistencial a terceros</div>
          <p class="my-4">
            Formulario prestación asistencial a terceros - Datos personales
          </p>
          <div class="row mt-2">
            <div class="col-md-4 mb-5">
              <Input
                label="Tipo de evento"
                name="name"
                :value="formData.name"
                :required="true"
                :disabled="false"
                @input="(event) => (formData.name = event.target.value)"
              />
            </div>
            <div class="col-md-4 mb-5">
              <Input
                label="Nombres"
                name="name"
                :value="formData.name"
                :required="true"
                :disabled="false"
                @input="(event) => (formData.name = event.target.value)"
              />
            </div>
            <div class="col-md-4 mb-5">
              <Input
                label="Primer apellido"
                name="name"
                :value="formData.name"
                :required="true"
                :disabled="false"
                @input="(event) => (formData.name = event.target.value)"
              />
            </div>
            <div class="col-md-4 mb-5">
              <Input
                label="Segundo apellido"
                name="name"
                :value="formData.name"
                :required="true"
                :disabled="false"
                @input="(event) => (formData.name = event.target.value)"
              />
            </div>
            <div class="col-md-4 mb-5">
              <Input
                label="Edad"
                name="name"
                :value="formData.name"
                :required="true"
                :disabled="false"
                @input="(event) => (formData.name = event.target.value)"
              />
            </div>
            <div class="col-md-4 mb-5">
              <Select
                label="Sexo"
                name="name"
                :options="[]"
                :value="formData.name"
                :required="true"
                :disabled="false"
                v-model="formData.name"
              />
            </div>
            <div class="col-md-4 mb-5">
              <Select
                label="Tipo de documento"
                name="name"
                :options="[]"
                :value="formData.name"
                :required="true"
                :disabled="false"
                v-model="formData.name"
              />
            </div>
            <div class="col-md-4 mb-5">
              <Input
                label="Número documento"
                name="name"
                :value="formData.name"
                :required="true"
                :disabled="false"
                @input="(event) => (formData.name = event.target.value)"
              />
            </div>
            <div class="col-md-4 mb-5">
              <Input
                label="Télefono"
                name="name"
                :value="formData.name"
                :required="true"
                :disabled="false"
                @input="(event) => (formData.name = event.target.value)"
              />
            </div>
            <div class="col-md-4 mb-5">
              <Input
                label="Área"
                name="name"
                :value="formData.name"
                :required="true"
                :disabled="false"
                @input="(event) => (formData.name = event.target.value)"
              />
            </div>
            <div class="col-md-4 mb-5">
              <Input
                label="Cargo"
                name="name"
                :value="formData.name"
                :required="true"
                :disabled="false"
                @input="(event) => (formData.name = event.target.value)"
              />
            </div>
            <div class="col-md-4 mb-5">
              <Date
                label="Fecha de ingreso"
                name="name"
                :value="formData.name"
                :required="true"
                :disabled="false"
                v-model="formData.name"
              />
            </div>
            <div class="col-md-4 mb-5">
              <Input
                label="Empresa del contratista"
                name="name"
                :value="formData.name"
                :required="true"
                :disabled="false"
                @input="(event) => (formData.name = event.target.value)"
              />
            </div>
            <div class="col-md-4 mb-5">
              <Input
                label="Nombre de contacto de su  SST de su empleador"
                name="name"
                :value="formData.name"
                :required="true"
                :disabled="false"
                @input="(event) => (formData.name = event.target.value)"
              />
            </div>
            <div class="col-md-4 mb-5">
              <Input
                label="Telefono de contacto"
                name="name"
                :value="formData.name"
                :required="true"
                :disabled="false"
                @input="(event) => (formData.name = event.target.value)"
              />
            </div>
            <div class="col-md-4 mb-5">
              <Input
                label="Correo electronico"
                name="name"
                :value="formData.name"
                :required="true"
                :disabled="false"
                @input="(event) => (formData.name = event.target.value)"
              />
            </div>
          </div>
          <div>
            <b-alert show variant="warning" class="alert-warning-message mb-5">
        <div class="d-flex align-items-center">
          <div class="mr-3">
            <img
              src="@/assets/images/icons/alert-line.svg"
              alt=""
              width="28px"
              height="28px"
            />
          </div>
          <div>
            <p style="color: #263238; font-size: 16px; margin-bottom: 0;">
              Por favor verifica la información antes de seguir con el registro de accidente laboral.
            </p>
          </div>
        </div>
      </b-alert>
          </div>
          <div class="d-flex justify-content-center mb-4">
            <button
              class="button_primary"
              type="submit"
              :disabled="isBusy || $v.$invalid"
            >
              <b-spinner v-if="isBusy" />
              Guardar y registrar evento
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { getEmployees } from "@/services/health-tracker/matrizIper/service";
import SelectSearch from "../../../matrizIper/components/SelectSearch.vue";
const { required } = require("vuelidate/lib/validators");
import useInputs from "@/components/general/Inputs";
const { Input, Select, Date } = useInputs();
export default {
  name: "FormEmployee2",
  components: {
    SelectSearch,
    Input,
    Select,
    Date,
  },
  data() {
    return {
      employess: [],
      loading: false,
      search: "",
      abortController: null,
      employee: null,
      formData: {
        name: "",
      },
      isBusy: false,
    };
  },
  validations: {
    formData: {
      name: {
        required,
      },
    },
  },
  methods: {
    async loadEmployess() {
      const me = this;
      me.loading = true;
      me.employess = [];
      if (me.abortController) {
        me.abortController.abort(); // Cancela la petición anterior
      }

      me.abortController = new AbortController();
      const signal = me.abortController.signal;
      try {
        const { result } = await getEmployees(
          {
            search: me.search,
          },
          signal
        );
        me.employess = result;
      } catch (error) {
        console.log(error);
      } finally {
        me.loading = false;
      }
    },
    searchEmployee(value) {
      const me = this;
      me.search = value;
      me.loadEmployess();
    },
    save() {
      const me = this;
      console.log(me.formData);
    },
  },
};
</script>

<style lang="css">
.content-form-employee-2 {
  border: 1px solid #cfd8dc;
  padding: 12px;
  border-radius: 8px;
  text-align: left !important;
}
.content-form-employee-2 .header {
  color: #37474f !important;
  font-size: 16px !important;
  font-weight: 700 !important;
  text-align: left !important;
  line-height: 40px;
  background-color: #eceff1 !important;
  padding-left: 10px;
}
.download-template-pdf {
  border: none !important;
  background-color: transparent !important;
  color: #0056b3 !important;
  text-decoration: underline;
  padding: 0 !important;
}
</style>
