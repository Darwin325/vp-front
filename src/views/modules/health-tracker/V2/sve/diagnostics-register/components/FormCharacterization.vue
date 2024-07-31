<template>
  <div>
    <b-row class="mb-5">
      <b-col cols="12">
        <b-card class="card-diagnostic">
          <template #header>
            <strong class="mb-0"> Caracterización</strong>
          </template>
          <b-row class="w-50">
            <b-col cols="12" class="mb-4">
              <Select
                label="Grupo de Diagnóstico"
                name="group_diagnostic"
                :options="optionsGroup"
                :value="formData.group_diagnostic"
                :required="true"
                v-model="formData.group_diagnostic"
                @onSelect="onSelect"
              />
            </b-col>
            <b-col cols="12" class="mb-4">
              <Select
                label="Diagnóstico"
                name="diagnostic"
                :required="true"
                :options="optionsDiagnostic"
                :value="formData.diagnostic"
                v-model="formData.diagnostic"
              />
            </b-col>
            <b-col cols="12" class="mb-4">
              <Select
                label="Tipo de SVE"
                name="risk"
                :options="optionsTypeSVE"
                :value="formData.risk"
                :required="true"
                v-model="formData.risk"
              />
            </b-col>
            <b-col cols="12" class="mb-4">
              <Select
                label="Lateralidad"
                name="laterality"
                :options="optionsLateralidad"
                :value="formData.laterality"
                :required="true"
                v-model="formData.laterality"
              />
            </b-col>
          </b-row>
        </b-card>
      </b-col>
    </b-row>
  </div>
</template>

<script>
import { mapState, mapActions } from "vuex";
import useInputs from "@/components/general/Inputs";
const { Select } = useInputs();
import {
  getGroupDiagnostics,
  getDiagnosticsById,
} from "@/services/health-tracker/diagnostic/service";
export default {
  components: {
    Select,
  },
  data() {
    return {
      optionsGroup: [],
      optionsDiagnostic: [],
      optionsTypeSVE: [],
      optionsLateralidad: [
        {
          id: "right",
          name: "Derecho",
        },
        {
          id: "left",
          name: "Izquierdo",
        },
        {
          id: "bilateral",
          name: "Bilateral",
        },
      ],
      formData: {
        group_diagnostic: null,
        diagnostic: null,
        risk: null,
        laterality: null,
      },
    };
  },
  watch: {
    formData: {
      handler() {
        this.$emit("changeForm", this.formData);
      },
      deep: true,
    },
  },
  computed: {
    ...mapState("modSVE", [
      "sveList",
    ]),
  },
  methods: {
    ...mapActions("modSVE", [
      "actGetSVElist",
    ]),
    listSVE() {
      const me = this;
      me.actGetSVElist().then(() => {
        me.sveList.map((x) => {
          me.optionsTypeSVE.push({
            id: x.id,
            name: x.name,
          });
        });
      });
    },
    onSelect(value) {
      const me = this;
      me.optionsDiagnostic = [];
      me.loadDiagnosticsById(value?.id);
    },
    async loadDiagnosticsGroup() {
      const me = this;
      me.optionsGroup = [];
      try {
        const { data } = await getGroupDiagnostics();
        data?.forEach((x) => {
          me.optionsGroup.push({
            id: x.id,
            name: x.code_name,
          });
        });
      } catch (error) {
        console.log(error);
      }
    },
    async loadDiagnosticsById(id) {
      const me = this;
      try {
        const { data } = await getDiagnosticsById(id);
        data?.forEach((x) => {
          me.optionsDiagnostic.push({
            id: x.id,
            name: x.code_name,
          });
        })
      } catch (error) {
        console.log(error);
      }
    },
  },
  mounted() {
    const me = this;
    me.loadDiagnosticsGroup();
    me.listSVE();
  }
};
</script>

<style lang="css">
.card-diagnostic .card-header {
  background: #F5F5F5 !important;
}
</style>
