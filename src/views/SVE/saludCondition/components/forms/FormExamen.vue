<template>
  <div class="mt-5">
    <div class="content-form-examen mb-5">
      <di class="d-flex justify-content-between">
        <div></div>
        <div>
          <UploadFilePhoto
            label="Adjunta el archivo de CÓDIGO DE HABILITACIÓN"
          />
        </div>
      </di>
    </div>
    <div class="content-form-examen mb-5">
      <div class="header">Información personal del paciente</div>
      <div class="row mt-5">
        <div class="col-md-4 mb-5">
          <Input
            label="Nombre del paciente"
            name="name"
            :value="formData.name"
            :required="false"
            :readonly="true"
          />
        </div>
        <div class="col-md-4 mb-5">
          <Input
            label="Tipo Doc"
            name="name"
            :value="formData.name"
            :required="false"
            :readonly="true"
          />
        </div>
        <div class="col-md-4 mb-5">
          <Input
            label="Sexo"
            name="name"
            :value="formData.name"
            :required="false"
            :readonly="true"
          />
        </div>
        <div class="col-md-4 mb-5">
          <Input
            label="Documento"
            name="name"
            :value="formData.name"
            :required="false"
            :readonly="true"
          />
        </div>
        <div class="col-md-4 mb-5">
          <Input
            label="Dirección"
            name="name"
            :value="formData.name"
            :required="true"
            :readonly="false"
          />
        </div>
        <div class="col-md-4 mb-5">
          <Input
            label="Fecha nacimiento"
            name="name"
            :value="formData.name"
            :required="false"
            :readonly="true"
          />
        </div>
        <div class="col-md-4 mb-5">
          <Select
            label="Municipio"
            name="name"
            v-model="formData.name"
            :options="[]"
            :value="formData.name"
            :required="true"
            :disabled="false"
          />
        </div>
        <div class="col-md-4 mb-5">
          <Input
            label="Edad"
            name="name"
            :value="formData.name"
            :required="false"
            :readonly="true"
          />
        </div>
        <div class="col-md-4 mb-5">
          <Input
            label="Nivel Educativo"
            name="name"
            :value="formData.name"
            :required="true"
            :readonly="false"
          />
        </div>
        <div class="col-md-4 mb-5">
          <Input
            label="Teléfono"
            name="name"
            :value="formData.name"
            :required="true"
            :readonly="false"
          />
        </div>
        <div class="col-md-4">
          <Input
            label="Estado civil"
            name="name"
            :value="formData.name"
            :required="true"
            :readonly="false"
          />
        </div>
        <div class="col-md-4">
          <Input
            label="Ocupación"
            name="name"
            :value="formData.name"
            :required="false"
            :readonly="true"
          />
        </div>
        <div class="col-md-4">
          <Select
            label="Siniestro"
            name="name"
            v-model="formData.name"
            :options="[]"
            :value="formData.name"
            :required="false"
            :disabled="true"
          />
        </div>
      </div>
    </div>
    <div class="content-form-examen mb-5">
      <div class="header">Diagnóstico principal y Relacionado</div>
      <div class="row mt-5">
        <div class="col-md-4 mb-5">
          <Input
            label="Diagnóstico"
            name="name"
            :value="formData.name"
            :required="false"
            :readonly="true"
          />
        </div>
        <div class="col-md-4 mb-5">
          <Input
            label="Fecha y Hora registro de diagnóstico"
            name="name"
            :value="formData.name"
            :required="false"
            :readonly="true"
          />
        </div>
        <div class="col-md-4 mb-5">
          <Input
            label="Tipo de diagnóstico"
            name="name"
            :value="formData.name"
            :required="false"
            :readonly="true"
          />
        </div>
        <div class="col-md-12 mb-5">
          <Textarea
            label="Observación del diagnóstico principal"
            name="name"
            placeholder="Escribe aquí tus observaciones"
            :rows="'5'"
            :value="formData.name"
            @input="(event) => (formData.name = event.target.value)"
          />
        </div>
        <div class="col-md-12">
          <Textarea
            label="Condiciones de salida"
            name="name"
            placeholder="Escribe aquí las condiciones de salida"
            :rows="'5'"
            :value="formData.name"
            @input="(event) => (formData.name = event.target.value)"
          />
        </div>
      </div>
    </div>
    <div class="content-form-examen mb-5">
      <div class="header">Datos de ingreso</div>
      <div class="row mt-5">
        <div class="col-md-12 mb-5">
          <Input
            label="Motivo de Consulta "
            name="name"
            :value="formData.name"
            :required="false"
            :readonly="true"
          />
        </div>
        <div class="col-md-12">
          <Textarea
            label="Enfermedad actual"
            name="name"
            placeholder="Escribe aquí tus observaciones"
            :rows="'5'"
            :value="formData.name"
            @input="(event) => (formData.name = event.target.value)"
          />
        </div>
      </div>
    </div>
    <div class="content-form-examen mb-5">
      <div class="header">Antecedentes personales</div>
      <div class="row mt-5">
        <div class="col-md-4 mb-5">
          <Select
            label="Hipertensión"
            name="name"
            v-model="formData.name"
            :options="options"
            :value="formData.name"
            :required="true"
            :disabled="false"
          />
        </div>
        <div class="col-md-4 mb-5">
          <Select
            label="Asma"
            name="name"
            v-model="formData.name"
            :options="options"
            :value="formData.name"
            :required="true"
            :disabled="false"
          />
        </div>
        <div class="col-md-4 mb-5">
          <Select
            label="Esquema adecuado para la edad"
            name="name"
            v-model="formData.name"
            :options="options"
            :value="formData.name"
            :required="true"
            :disabled="false"
          />
        </div>
        <div class="col-md-4 mb-5">
          <div class="row">
            <div class="col-md-12 mb-5">
              <Select
                label="Alergias"
                name="name"
                v-model="formData.name"
                :options="options"
                :value="formData.name"
                :required="true"
                :disabled="false"
              />
            </div>
            <div class="col-md-12">
              <Textarea
                label="Alergias"
                name="name"
                placeholder="Escribe aquí las alergias"
                :rows="'3'"
                :value="formData.name"
                @input="(event) => (formData.name = event.target.value)"
              />
            </div>
          </div>
        </div>
        <div class="col-md-4 mb-5">
          <div class="row">
            <div class="col-md-12 mb-5">
              <Select
                label="Enfermedades"
                name="name"
                v-model="formData.name"
                :options="options"
                :value="formData.name"
                :required="true"
                :disabled="false"
              />
            </div>
            <div class="col-md-12">
              <Textarea
                label="Enfermedades"
                name="name"
                placeholder="Escribe aquí las enfermedades"
                :rows="'3'"
                :value="formData.name"
                @input="(event) => (formData.name = event.target.value)"
              />
            </div>
          </div>
        </div>
        <div class="col-md-4 mb-5">
          <div class="row">
            <div class="col-md-12 mb-5">
              <Select
                label="Hábitos"
                name="name"
                v-model="formData.name"
                :options="options"
                :value="formData.name"
                :required="true"
                :disabled="false"
              />
            </div>
            <div class="col-md-12">
              <Textarea
                label="Hábitos"
                name="name"
                placeholder="Escribe aquí las hábitos"
                :rows="'3'"
                :value="formData.name"
                @input="(event) => (formData.name = event.target.value)"
              />
            </div>
          </div>
        </div>
        <div class="col-md-4 mb-5">
          <div class="row">
            <div class="col-md-12 mb-5">
              <Select
                label="Cirugías "
                name="name"
                v-model="formData.name"
                :options="options"
                :value="formData.name"
                :required="true"
                :disabled="false"
              />
            </div>
            <div class="col-md-12">
              <Textarea
                label="Cirugías "
                name="name"
                placeholder="Escribe aquí las cirugías "
                :rows="'3'"
                :value="formData.name"
                @input="(event) => (formData.name = event.target.value)"
              />
            </div>
          </div>
        </div>
        <div class="col-md-4 mb-5">
          <div class="row">
            <div class="col-md-12 mb-5">
              <Select
                label="Inmunización"
                name="name"
                v-model="formData.name"
                :options="options"
                :value="formData.name"
                :required="true"
                :disabled="false"
              />
            </div>
            <div class="col-md-12">
              <Textarea
                label="Inmunización"
                name="name"
                placeholder="Escribe aquí las inmunización"
                :rows="'3'"
                :value="formData.name"
                @input="(event) => (formData.name = event.target.value)"
              />
            </div>
          </div>
        </div>
        <div class="col-md-12">
          <Textarea
            label="Observaciones"
            name="name"
            placeholder="Escribe aquí tus observaciones"
            :rows="'5'"
            :value="formData.name"
            @input="(event) => (formData.name = event.target.value)"
          />
        </div>
      </div>
    </div>
    <div class="content-form-examen mb-5">
      <div class="header">Resumen de evolución </div>
      <div class="row mt-5">
        <div class="col-md-12">
          <Textarea
            label="Resumen de Evolución"
            name="name"
            placeholder="Escribe aquí el resumen de evolución"
            :rows="'5'"
            :value="formData.name"
            @input="(event) => (formData.name = event.target.value)"
          />
        </div>
      </div>
    </div>
    <div class="content-form-examen mb-5">
      <div class="header">Evolución médica</div>
      <div class="row mt-5">
        <div class="col-md-4 mb-5">
          <Input
            label="Nombre del médico"
            name="name"
            :value="formData.name"
            :required="false"
            :readonly="true"
          />
        </div>
        <div class="col-md-4 mb-5">
          <Input
            label="Registro médico"
            name="name"
            :value="formData.name"
            :required="false"
            :readonly="true"
          />
        </div>
        <div class="col-md-4 mb-5">
          <UploadFilePhoto
            label="Adjunta imagen de tu firma"
          />
        </div>
        <div class="col-md-12 mb-5">
          <Textarea
            label="Conducta"
            name="name"
            placeholder="Escribe aquí la conducta"
            :rows="'5'"
            :value="formData.name"
            @input="(event) => (formData.name = event.target.value)"
          />
        </div>
        <div class="col-md-12">
          <Textarea
            label="Plan de manejo"
            name="name"
            placeholder="Escribe aquí el plan de manejo"
            :rows="'5'"
            :value="formData.name"
            @input="(event) => (formData.name = event.target.value)"
          />
        </div>
      </div>
    </div>
    <div class="content-form-examen mb-5">
      <div class="header">Ordenes y Remisiones</div>
      <div class="row mt-5">
        <div class="col-md-6">
          <div class="row">
            <div class="col-md-12 mb-5">
              <Select
                label="Ordenes"
                name="name"
                v-model="formData.name"
                :options="options"
                :value="formData.name"
                :required="true"
                :disabled="false"
              />
            </div>
            <div class="col-md-12">
              <Textarea
                label="Ordenes"
                name="name"
                placeholder="Escribe aquí las ordenes"
                :rows="'3'"
                :value="formData.name"
                @input="(event) => (formData.name = event.target.value)"
              />
            </div>
          </div>
        </div>
        <div class="col-md-6">
          <div class="row">
            <div class="col-md-12 mb-5">
              <Select
                label="Remisiones"
                name="name"
                v-model="formData.name"
                :options="options"
                :value="formData.name"
                :required="true"
                :disabled="false"
              />
            </div>
            <div class="col-md-12">
              <Textarea
                label="Remisiones"
                name="name"
                placeholder="Escribe aquí las remisiones"
                :rows="'3'"
                :value="formData.name"
                @input="(event) => (formData.name = event.target.value)"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="content-form-examen mb-5">
      <div class="header">Recomendaciones generales</div>
      <div class="row mt-5">
        <div class="col-md-12">
          <Textarea
            label="Recomendaciones generales"
            name="name"
            placeholder="Escribe aquí las recomendaciones generales"
            :rows="'5'"
            :value="formData.name"
            @input="(event) => (formData.name = event.target.value)"
          />
        </div>
      </div>
    </div>
    <div class="content-form-examen mb-5">
      <div class="row mt-5">
        <div class="col-md-4">
          <Input
            label="Nombre del médico"
            name="name"
            :value="formData.name"
            :required="false"
            :readonly="true"
          />
        </div>
        <div class="col-md-4">
          <Input
            label="Registro médico"
            name="name"
            :value="formData.name"
            :required="false"
            :readonly="true"
          />
        </div>
        <div class="col-md-4">
          <UploadFilePhoto
            label="Adjunta imagen de tu firma"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import useInputs from "@/components/general/Inputs";
import UploadFilePhoto from "../UploadFilePhoto.vue";
const { Input, Textarea, Select } = useInputs();
export default {
  components: {
    UploadFilePhoto,
    Input,
    Textarea,
    Select,
  },
  data() {
    return {
      formData: {
        name: "",
      },
      options: [
        {
          id: "1",
          name: "Si",
        },
        {
          id: "2",
          name: "No",
        },
      ],
    };
  },
};
</script>

<style lang="css">
.content-form-examen {
  border: 1px solid #cfd8dc;
  padding: 12px;
  border-radius: 8px;
  text-align: left !important;
}
.content-form-examen .header {
  color: #37474f !important;
  font-size: 16px !important;
  font-weight: 700 !important;
  text-align: left !important;
  line-height: 40px;
  background-color: #eceff1 !important;
  padding-left: 10px;
}
</style>
