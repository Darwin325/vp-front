<template>
  <div>
    <div class="content-person mb-4">
      <h1>Personas expuestas</h1>
      <div class="d-flex mt-5">
        <div class="w-25 mr-5">
          <Input
            label="Propios"
            name="propios"
            :value="formData.propios"
            @input="(event) => (formData.propios = event.target.value)"
            :disabled="true"
          />
        </div>
        <div class="w-25">
          <Input
            label="Contratistas"
            name="contract"
            :value="formData.contract"
            @input="(event) => (formData.contract = event.target.value)"
          />
          <div class="mt-1">
            <div class="content-alert-info">
              <div>
                <img src="@/assets/images/icons/information-line.svg" />
              </div>
              <b> Digita el número de contratistas presentes </b>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="content-form-calification">
      <div class="header">
        Caracterización
      </div>
      <form class="mt-5" action="">
        <div class="row">
          <b-col cols="6" class="mb-5">
            <Select
              label="Peligro"
              name="danger"
              v-model="formData.danger"
              :options="dangers"
              :value="formData.danger"
              :required="true"
              :disabled="false"
              @onSelect="onSelectDanger"
            />
          </b-col>
          <b-col cols="6" class="mb-5">
            <Select
              label="Riesgo anidado"
              name="risk"
              v-model="formData.risk"
              :options="risks"
              :value="formData.risk"
              :required="true"
              :disabled="false"
            />
          </b-col>
          <b-col cols="12" class="mb-5">
            <Textarea
              label="Fuente generadora de peligro"
              name="description"
              :rows="'3'"
              :value="formData.description"
              @input="(event) => (formData.description = event.target.value)"
            />
          </b-col>
        </div>
        <div class="d-flex justify-content-center mb-4">
          <button
            class="button_primary"
            type="submit"
          >
            <b-spinner />
            Guardar
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import useInputs from "@/components/general/Inputs";
const { Input, Textarea, Select } = useInputs();
import {
  getDangers,
  getRisksByDanger
} from "@/services/health-tracker/matrizIper/service";
export default {
  components: {
    Input,
    Textarea,
    Select,
  },
  props: {
    totalPropios: {
      type: Number,
      default: 0,
    },
  },
  data() {
    return {
      formData: {
        propios: 0,
        contract: 0,
        description: "",
        danger: null,
        risk: null,
      },
      dangers: [],
      risks: [],
    };
  },
  watch: {
    totalPropios() {
      const me = this;
      me.formData.propios = me.totalPropios;
    }
  },
  methods: {
    async loadDangers() {
      const me = this;
      try {
        const res = await getDangers();
        me.dangers = res;
      } catch (error) {
        console.log(error)
      }
    },
    async loadRisks(id) {
      const me = this;
      try {
        me.formData.risk = null;
        const res = await getRisksByDanger(id);
        me.risks = res;
      } catch (error) {
        console.log(error)
      }
    },
    onSelectDanger(value) {
      const me = this;
      me.loadRisks(value?.id);
    },
    saveData() {
      const me = this;
      me.$emit("saveData", me.formData);
    }
  },
  mounted() {
    const me = this;
    me.formData.propios = me.totalPropios;
    me.loadDangers();
  }
};
</script>

<style lang="css">
.content-person {
  border: 1px solid #cfd8dc;
  padding: 12px;
  border-radius: 8px;
}

.content-person h1 {
  color: #37474f !important;
  font-size: 16px !important;
  font-weight: 700 !important;
  text-align: left !important;
  line-height: 40px;
  border-bottom: 1px solid #cfd8dc;
}
.content-alert-info {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: "Ubuntu";
  font-style: normal;
  font-weight: 400;
  font-size: 12px;
  line-height: 16px;
  color: #004bd1;
}
.content-form-calification {
  border: 1px solid #cfd8dc;
  padding: 12px;
  border-radius: 8px;
  text-align: left !important;
}
.content-form-calification .header {
  color: #37474f !important;
  font-size: 16px !important;
  font-weight: 700 !important;
  text-align: left !important;
  line-height: 40px;
  background-color: #ECEFF1 !important;
  padding-left: 10px;
}
</style>
