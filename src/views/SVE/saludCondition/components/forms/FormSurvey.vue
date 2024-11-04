<template>
  <div class="mt-5 mb-5">
    <div class="content-form-examen mb-5">
      <div class="row p-3">
        <div class="col-md-4">
          <Input
            label="Fecha"
            name="date"
            :value="'15/10/2024'"
            :required="false"
            :readonly="true"
          />
        </div>
        <div class="col-md-4">
          <Input
            label="Ciudad"
            name="city"
            :value="'Bogotá'"
            :required="false"
            :readonly="true"
          />
        </div>
        <div class="col-md-4">
          <Input
            label="Persona quién elabora la inspección"
            name="person"
            :value="'Bryan Blanco'"
            :required="false"
            :readonly="true"
          />
        </div>
      </div>
    </div>
    <div class="row mb-5">
      <div class="col-md-12">
        <InformationEmployee :employee="employee" />
      </div>
    </div>
    <form @submit.prevent="saveData()">
      <div class="content-form-examen mb-5">
        <div class="header">Información adicional</div>
        <div class="row mt-5">
          <div class="col-md-4">
            <Date
              label="Antiguedad en la empresa"
              name="seniority_company"
              :value="formData.seniority_company"
              :required="true"
              v-model="formData.seniority_company"
            />
          </div>
          <div class="col-md-4">
            <Date
              label="Antiguedad en el cargo"
              name="seniority_position"
              :value="formData.seniority_position"
              :required="true"
              v-model="formData.seniority_position"
            />
          </div>
          <div class="col-md-4">
            <Input
              label="Turno"
              name="turn"
              :value="formData.turn"
              :required="true"
              @input="(event) => (formData.turn = event.target.value)"
            />
          </div>
        </div>
        <hr class="hr-form-ipt" />
        <div class="row mt-5">
          <div class="col-md-4 mb-4">
            <Select
              label="Predominancia"
              name="predominance"
              :options="typePredominance"
              :value="formData.predominance"
              multiple
              v-model="formData.predominance"
            />
          </div>
          <div class="col-md-4 mb-4">
            <Select
              label="Tipo de cargo"
              name="position_type"
              :options="typePosition"
              :value="formData.position_type"
              multiple
              v-model="formData.position_type"
            />
          </div>
          <div class="col-md-4 mb-4">
            <Select
              label="Talla"
              name="size"
              :options="sizes"
              :value="formData.size"
              multiple
              v-model="formData.size"
            />
          </div>
          <div class="col-md-4">
            <Input
              label="Peso en kilogramos"
              name="weight"
              :value="formData.weight"
              :required="true"
              :readonly="false"
              @input="(event) => (formData.weight = event.target.value)"
            />
          </div>
          <div class="col-md-4">
            <Input
              label="Indice de masa corporal"
              name="corporal_index"
              :value="formData.corporal_index"
              :required="true"
              :readonly="false"
              @input="(event) => (formData.corporal_index = event.target.value)"
            />
          </div>
          <div class="col-md-4">
            <Input
              label="Interpretación"
              name="interpretation"
              :value="formData.interpretation"
              :required="true"
              :readonly="false"
              @input="(event) => (formData.interpretation = event.target.value)"
            />
          </div>
        </div>
      </div>
      <div class="content-form-examen mb-5">
        <div class="header">Detalles adicionales</div>
        <div class="row mt-5">
          <div class="col-md-12">
            <div class="card-form-survey">
              <div class="d-flex align-items-center">
                <img
                  src="@/assets/images/icons/icon-morbidity/icon3.png"
                  alt=""
                  class="mr-3"
                />
                <h3>Hábitos</h3>
              </div>
              <div class="mt-4">
                <p class="title-form-survey">Fuma <strong>*</strong></p>
                <input-check-box
                  :options="options"
                  :id="1"
                  :isBusy="isBusy"
                  :isDetail="false"
                  :answer="null"
                  @answerQuestion="(value) => (formData.smoke = value)"
                />
              </div>
              <hr class="hr-form-ipt" />
              <div class="">
                <p class="title-form-survey">
                  Realiza usted algún tipo de actividad física?
                  <strong>*</strong>
                </p>
                <input-check-box
                  :options="options"
                  :id="2"
                  :isBusy="isBusy"
                  :isDetail="false"
                  :answer="null"
                  @answerQuestion="
                    (value) => (formData.physical_activity = value)
                  "
                />
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-5">
          <div class="col-md-12">
            <div class="card-form-survey">
              <div class="d-flex align-items-center">
                <img
                  src="@/assets/images/icons/icon-morbidity/icon2.png"
                  alt=""
                  class="mr-3"
                />
                <h3>Estado actual de salud osteomuscular</h3>
              </div>
              <div class="mt-4">
                <p class="title-form-survey">
                  ¿Presenta dolor, molestias o disconfort a nivel osteomuscular
                  en alguna parte del cuerpo? <strong>*</strong>
                </p>
                <input-check-box
                  :options="options"
                  :id="3"
                  :isBusy="isBusy"
                  :isDetail="false"
                  :answer="null"
                  @answerQuestion="(value) => (formData.pain_of_body = value)"
                />
              </div>
              <hr class="hr-form-ipt" />
              <div class="">
                <p class="title-form-survey">
                  ¿Presenta alguna enfermedad osteomuscular actualmente?<strong
                    >*</strong
                  >
                </p>
                <input-check-box
                  :options="options"
                  :id="4"
                  :isBusy="isBusy"
                  :isDetail="false"
                  :answer="null"
                  @answerQuestion="
                    (value) => (formData.musculoskeletal_disease = value)
                  "
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="content-form-examen mb-5">
        <div class="header">Segmento corporal</div>
        <div class="row mt-5">
          <div class="col-md-12">
            <div class="card-form-survey-2">
              <div class="d-flex">
                <div class="mr-3">
                  <img
                    src="@/assets/images/icons/icon-morbidity/icon1.png"
                    alt=""
                  />
                </div>
                <div>
                  <p>
                    Seleccione la <strong>casilla correspondiente</strong> de
                    los numerales
                    <strong
                      >del 0 al 24 o seleccione la parte del cuerpo en el
                      gráfico</strong
                    >, indicando si ha presentado
                    <strong
                      >MOLESTIA o DOLOR en los últimos doce (12) meses</strong
                    >
                    en alguno o algunos de los
                    <strong>segmentos de su cuerpo</strong> de la siguiente
                    manera:
                  </p>
                  <p>Frecuencia:</p>
                  <div>
                    <ul>
                      <li><strong>Nunca:</strong> Cuando no se presente</li>
                      <li>
                        <strong>Rara vez:</strong> Si se presenta una vez por
                        mes
                      </li>
                      <li>
                        <strong>Frecuente:</strong> Si se presenta por lo menos
                        una vez cada dos (2) semanas
                      </li>
                      <li>
                        <strong>Continuo:</strong> Si se presenta a diaria o más
                        de tres (3) veces por semana
                      </li>
                    </ul>
                  </div>
                  <p>
                    Si marcó en la frecuencia
                    <strong>RARA VEZ, FRECUENTE O CONTINUO</strong>, califique
                    la <strong>SEVERIDAD</strong> de la molestia o el
                    <strong>dolor según sea el caso</strong> en:
                  </p>
                  <div class="mb-3">
                    <img
                      src="@/assets/images/icons/icon-morbidity/circle1.png"
                      alt=""
                    />
                    Leve
                  </div>
                  <div class="mb-3">
                    <img
                      src="@/assets/images/icons/icon-morbidity/circle2.png"
                      alt=""
                    />
                    Moderado
                  </div>
                  <div class="mb-3">
                    <img
                      src="@/assets/images/icons/icon-morbidity/circle3.png"
                      alt=""
                    />
                    Severo
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-5">
          <div class="col-md-12">
            <div class="card-form-survey-alert">
              <div class="d-flex">
                <div class="mr-3">
                  <img
                    src="@/assets/images/icons/icon-morbidity/icon1.png"
                    alt=""
                  />
                </div>
                <div>
                  <p>
                    Selecciona el segmento corporal haciendo clic en los
                    numerales de la izquierda o haciendo clic en la figura.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="content-form-examen mb-5">
        <div class="row mt-5">
          <div class="col-md-6">
            <div class="card-list-body-survey">
              <div
                class="content-item mb-4"
                v-for="item in bodyParts"
                :key="item.id"
              >
                <span
                  ><strong>{{ item.id }}.</strong> {{ item.name }}</span
                >
                <button>
                  Agregar
                  <img
                    src="@/assets/images/icons/icon-morbidity/icon4.png"
                    alt=""
                  />
                </button>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="d-flex align-items-center justify-content-center">
              <img src="@/assets/images/icons/icon-morbidity/body.svg" alt="" />
            </div>
          </div>
        </div>
      </div>
      <div class="row mt-5">
        <div class="col-md-12">
          <p>
            No podrá avanzar en el guardado de la encuesta sin el check del
            paciente ya sea confirmado por
            <strong>correo eléctronico o adjuntando formato con firma.</strong>
          </p>
        </div>
      </div>
      <div class="row mt-5">
        <div class="col-md-12">
          <div class="d-flex justify-content-start content-buttons-survey">
            <button class="mr-5">
              Correo electrónico
              <img
                src="@/assets/images/icons/icon-morbidity/icon5.png"
                alt=""
              />
            </button>
            <button class="mr-5">
              Adjuntar formato con firma
              <img
                src="@/assets/images/icons/icon-morbidity/icon8.png"
                alt=""
              />
            </button>
            <button>
              Imprimir encuesta
              <img
                src="@/assets/images/icons/icon-morbidity/icon6.png"
                alt=""
              />
            </button>
          </div>
        </div>
      </div>
      <div class="row mt-5">
        <div class="col-md-12">
          <p>
            <strong
              >Si ya completaste todos los datos, por favor registra el formato
              de sintomatología</strong
            >
          </p>
        </div>
      </div>
      <div class="d-flex justify-content-center mb-4">
        <button
          class="button_primary"
          type="submit"
          :disabled="isBusy || $v.$invalid"
        >
          <b-spinner v-if="isBusy" />
          Registrar sintomatología
        </button>
      </div>
      <button @click.prevent="$bvModal.show('modal-success-confirm-email')">Abrir Modal 1</button>
      <button @click.prevent="$bvModal.show('modal-confirm-email')">Abrir Modal 2</button>
      <button @click.prevent="$bvModal.show('modal-await-confirm-email')">Abrir Modal 3</button>
      <button @click.prevent="$bvModal.show('modal-request-confirm-email')">Abrir Modal 4</button>
      <button @click.prevent="$bvModal.show('modal-confirm-upload-file')">Abrir Modal 5</button>
      <button @click.prevent="$bvModal.show('modal-success-morbidity')">Abrir Modal 6</button>
    </form>
    <ModalConfirmEmail />
    <ModalRequestConfirmEmail v-if="employee" :employee="employee" />
    <ModalAwaitConfirmEmail v-if="employee" :employee="employee" />
    <ModalSuccessConfirmEmail />
    <ModalConfirmUploadFile />
    <ModalSuccessMorbidity />
  </div>
</template>

<script>
import {
  getEmployee,
  saveMorbidity,
  getAllBodyParts,
  /* saveFiles, */
} from "@/services/health-tracker/saludCondition/service";
import { getInfoSelect } from "@/services/health-tracker/diagnostic/service";
import useInputs from "@/components/general/Inputs";
const { Input, Textarea, Select, Date } = useInputs();
const { required, minLength } = require("vuelidate/lib/validators");
import UploadFilePhoto from "../UploadFilePhoto.vue";
import InformationEmployee from "../../../matrizIper/components/InformationEmployee.vue";
import InputCheckBox from "../../../components/formIpt/InputCheckBox.vue";
import ModalConfirmEmail from "../modals/ModalConfirmEmail.vue";
import ModalRequestConfirmEmail from "../modals/ModalRequestConfirmEmail.vue";
import ModalAwaitConfirmEmail from "../modals/ModalAwaitConfirmEmail.vue";
import ModalSuccessConfirmEmail from "../modals/ModalSuccessConfirmEmail.vue";
import ModalConfirmUploadFile from "../modals/ModalConfirmUploadFile.vue";
import ModalSuccessMorbidity from "../modals/ModalSuccessMorbidity.vue";
export default {
  components: {
    UploadFilePhoto,
    Input,
    Textarea,
    Select,
    Date,
    InformationEmployee,
    InputCheckBox,
    ModalConfirmEmail,
    ModalRequestConfirmEmail,
    ModalAwaitConfirmEmail,
    ModalSuccessConfirmEmail,
    ModalConfirmUploadFile,
    ModalSuccessMorbidity,
  },
  data() {
    const me = this;
    return {
      formData: {
        seniority_company: "",
        seniority_position: "",
        turn: "",
        predominance: [],
        position_type: [],
        size: [],
        weight: "",
        corporal_index: "",
        interpretation: "",
        smoke: null,
        physical_activity: null,
        pain_of_body: null,
        musculoskeletal_disease: null,
        employee_id: null,
        // body_parts: [
        //   // Acá puedes poner tantas partes del cuerpo como sea necesario
        //   { body_part_id: 3, frequency_id: "14", level_id: "19" },
        //   { body_part_id: 1, frequency_id: "16", level_id: "18" },
        // ],
      },
      employee: null,
      options: [
        { text: "Si", value: "1" },
        { text: "No", value: "0" },
      ],
      id: me.$route.params.id,
      type: me.$route.params.type,
      category: me.$route.params.category,
      isBusy: false,
      bodyParts: [
        {
          id: 0,
          name: "Ojos",
          color: "",
        },
        {
          id: 1,
          name: "Cuello",
          color: "",
        },
        {
          id: 2,
          name: "Hombro Izquierdo",
          color: "",
        },
        {
          id: 3,
          name: "Hombro Derecho",
          color: "",
        },
        {
          id: 4,
          name: "Brazo Izquierdo",
          color: "",
        },
        {
          id: 5,
          name: "Brazo Derecho",
          color: "",
        },
        {
          id: 6,
          name: "Codo Izquierdo",
          color: "",
        },
        {
          id: 7,
          name: "Codo Derecho",
          color: "",
        },
        {
          id: 8,
          name: "Antebrazo Izquierdo",
          color: "",
        },
        {
          id: 9,
          name: "Antebrazo Derecho",
          color: "",
        },
        {
          id: 10,
          name: "Muñeca Izquierda",
          color: "",
        },
        {
          id: 11,
          name: "Muñeca Derecha",
          color: "",
        },
      ],
      sizes: [
        {
          id: "size_s",
          name: "S",
        },
        {
          id: "size_m",
          name: "M",
        },
        {
          id: "size_l",
          name: "L",
        },
      ],
      typePredominance: [
        {
          id: "left",
          name: "Izquierda",
        },
        {
          id: "right",
          name: "Derecha",
        },
      ],
      typePosition: [
        {
          id: "terminal_video",
          name: "Video terminales (VDT)",
        },
        {
          id: "operative",
          name: "Operativo",
        },
      ],
    };
  },
  validations: {
    formData: {
      seniority_company: {
        required,
      },
      seniority_position: {
        required,
      },
      turn: {
        required,
      },
      predominance: {
         required,
        minLength: minLength(1)
      },
      position_type: {
         required,
        minLength: minLength(1)
      },
      size: {
         required,
        minLength: minLength(1)
      },
      weight: {
        required,
      },
      corporal_index: {
        required,
      },
      interpretation: {
        required,
      },
      smoke: {
        required,
      },
      physical_activity: {
        required,
      },
      pain_of_body: {
        required,
      },
      musculoskeletal_disease: {
        required,
      },
    },
  },
  computed: {
    isDisabled() {
      /*  const me = this; */
      const isDisabled = false;
      return isDisabled;
    },
  },
  methods: {
    async loadEmployee() {
      const me = this;
      try {
        const { data } = await getEmployee(me.type);
        me.employee = data;
      } catch (error) {
        console.log(error);
      }
    },
    async loadMorbidityFrequency() {
      // const me = this;
      try {
        const { data } = await getInfoSelect("morbidity_frequency");
        console.log("morbidity_frequency", data);
      } catch (error) {
        console.log(error);
      }
    },
    async loadMorbidityLevel() {
      // const me = this;
      try {
        const { data } = await getInfoSelect("morbidity_level");
        console.log("morbidity_level", data);
      } catch (error) {
        console.log(error);
      }
    },
    async loadBodyParts() {
      // const me = this;
      try {
        const { data } = await getAllBodyParts();
        console.log("bodyParts", data);
      } catch (error) {
        console.log(error);
      }
    },
    async saveData() {
      const me = this;
      console.log(me.formData);
      const formData = {
        seniority_company: me.formData.seniority_company,
        seniority_position: me.formData.seniority_position,
        turn: me.formData.turn,
        predominance: me.formData.predominance?.map((item) => item.id).join(" | "),
        position_type: me.formData.position_type?.map((item) => item.id).join(" | "),
        size: me.formData.size?.map((item) => item.id).join(" | "),
        weight: me.formData.weight,
        corporal_index: me.formData.corporal_index,
        interpretation: me.formData.interpretation,
        smoke: me.formData.smoke?.value,
        physical_activity: me.formData.physical_activity?.value,
        pain_of_body: me.formData.pain_of_body?.value,
        musculoskeletal_disease: me.formData.musculoskeletal_disease?.value,
        employee_id: me.formData.employee_id,
        // body_parts: [
        //   // Acá puedes poner tantas partes del cuerpo como sea necesario
        //   { body_part_id: 3, frequency_id: "14", level_id: "19" },
        //   { body_part_id: 1, frequency_id: "16", level_id: "18" },
        // ],
      };
      me.isBusy = true;
      try {
        const res = await saveMorbidity(formData);
        console.log("save", res);
        /* await saveFiles() */
      } catch (error) {
        console.log(error);
      } finally {
        me.isBusy = false;
      }
    },
    openModal() {
      const me = this;
      me.$bvModal.show("modal-success-confirm-email");
    }
  },
  mounted() {
    const me = this;
    me.loadEmployee();
    me.loadMorbidityFrequency();
    me.loadMorbidityLevel();
    me.loadBodyParts();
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
.card-form-survey {
  border: 1px solid #7a7cff;
  border-radius: 16px;
  padding: 24px;
}
.card-form-survey h3 {
  color: #546e7a !important;
  font-size: 18px !important;
  font-weight: 700 !important;
  margin-bottom: 0 !important;
}
.card-form-survey .title-form-survey {
  color: #37474f !important;
  font-size: 16px !important;
  font-weight: 400 !important;
}
.card-form-survey-2 {
  border: 1px solid #0075ff !important;
  border-radius: 4px;
  padding: 10px;
}
.card-form-survey-alert {
  border: 1px solid #0075ff;
  border-radius: 4px;
  padding: 4px;
  background-color: #e6f7ff;
}
.card-list-body-survey {
  border: 1px solid #cfd8dc;
  border-radius: 12px;
  height: 600px;
  border-radius: 8px;
  padding: 10px;
  overflow-y: auto;
}
.card-list-body-survey .content-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #eceff1;
  padding: 8px;
  border-radius: 8px;
  height: 36px;
}
.card-list-body-survey .content-item span {
  font-size: 16px;
  color: #546e7a;
  font-weight: 500;
}
.card-list-body-survey .content-item button {
  display: flex;
  justify-content: center;
  gap: 5px;
  align-items: center;
  border: none;
  color: #5d5fef;
  font-weight: 600;
  font-size: 16px;
}
.content-buttons-survey button {
  border: 1px solid #5d5fef;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #5d5fef;
  background-color: white;
}
</style>
