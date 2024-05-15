import { defineComponent } from "vue";
import { mapState } from "vuex";

// Components
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";
import Typography from "@/components/general/Typography";
import Button from "@/components/general/Button";
import useInputs from "@/components/general/Inputs";
import EstadoLegal from "@/components/datatables/EstadoLegal.vue";
import EstadoFlag from "@/components/datatables/EstadoFlag.vue";
import ActionsLegal from "@/components/datatables/ActionsLegal.vue";

// services
import processSevices from "@/services/legal/service.js";

const { Input, Select, Date, File } = useInputs();

export default defineComponent({
  components: {
    MainBarMenuV2,
    HeadingUser,
    Typography,
    Button,
    Input,
    Select,
    Date,
    File
  },
  data() {
    return {
      isFilter: false,
      valuesFilter: {
        start_date: "",
        end_date: "",
        status: null,
        file_number: null,
        courts: null,
        demandante: null,
        defendants: null,
        city: null,
        risk: null,
        authority: null,
        lawyer: null,
        unions: null,
        object: null,
      },
      pagina: 1,
      options: {
        status: [],
        defendants: [],
        courts: [],
        cities: [],
        risk_level: [],
        lawyers: [],
        laborUnions: [],
        authorities: [],
        objects: [],
      },
      pagination: {},
      datatable: {
        filter: "",
        total: 10,
        per_page: 10,
        page: 1,
        last_page: 1,
        columns: [
          {
            label: "No. Radicado",
            field: "file_number",
            align: "left",
            sortable: true,
            headerClass: "text-left table-th",
          },
          {
            label: "Demandante",
            field: "plaintiff_name",
            align: "left",
            sortable: true,
            headerClass: "text-left table-th",
          },
          {
            label: "Tipo",
            field: "process_type.name",
            align: "left",
            sortable: true,
            headerClass: "text-left table-th",
          },
          {
            label: "Ciudad",
            field: "city.name",
            align: "left",
            sortable: true,
            headerClass: "text-left table-th",
          },
          {
            label: "Ultima actualización",
            field: "updated_at",
            align: "left",
            sortable: true,
            headerClass: "text-left table-th",
            representedAs: ({ updated_at }) => this.$moment(updated_at).format("LL"),
            interpolate: true,
          },
          {
            label: "Riesgo",
            align: "left",
            sortable: true,
            component: EstadoFlag,
            headerClass: "text-left table-th",
          },
          {
            label: "Estado",
            field: "status",
            align: "left",
            sortable: true,
            headerClass: "text-left table-th",
            component: EstadoLegal,
          },
          {
            label: "Predicción",
            field: "prediction",
            align: "left",
            sortable: true,
            headerClass: "text-left table-th",
          },
          {
            label: "Administrar",
            align: "center",
            component: ActionsLegal,
            headerClass: "text-center table-th",
          },
        ],
        rows: [],
      },
    };
  },
  methods: {
    getDatafilter() {
      console.log("get data");
    },
    goCreate() {
      this.$router.push("process/create");
    },
    clearFilter() {
      this.valuesFilter = {
        start_date: "",
        end_date: "",
        state: null,
        nro_radicado: null,
        juzgado: null,
        demandante: null,
        defendants: null,
        city: null,
        risk: null,
        authority: null,
        lawyer: null,
        laborUnion: null,
        object: null,
      };
      if (this.isFilter) {
        processSevices.getListProcess().then((response) => {
          this.isFilter = false
          this.datatable.rows = response.data;
          this.datatable.total = response.meta.total;
          this.datatable.per_page = response.meta.per_page;
          this.datatable.last_page = response.meta.last_page;
          this.datatable.page = response.meta.current_page;
        });
      }
    },
    initData() {
      processSevices.getListProcess().then((response) => {
        this.datatable.rows = response.data;
        this.datatable.total = response.meta.total;
        this.datatable.per_page = response.meta.per_page;
        this.datatable.last_page = response.meta.last_page;
        this.datatable.page = response.meta.current_page;
      });
      processSevices.getOptions().then((response) => {
        this.options = response.data;
      })
    },
    onSubmitFilter() {
      const searchValue = {
        ...(this.valuesFilter.start_date && {start_date: this.valuesFilter.start_date }),
        ...(this.valuesFilter.end_date && {end_date: this.valuesFilter.end_date}),
        ...(this.valuesFilter.status && {status: this.valuesFilter.status.id}),
        ...(this.valuesFilter.file_number && {file_number: this.valuesFilter.file_number}),
        ...(this.valuesFilter.courts && {courts: this.valuesFilter.courts.id}),
        ...(this.valuesFilter.demandante && {plaintiff: this.valuesFilter.demandante}),
        ...(this.valuesFilter.defendants && {defendants: this.valuesFilter.defendants.id}),
        ...(this.valuesFilter.city && {city: this.valuesFilter.city.id}),
        ...(this.valuesFilter.risk && {risk: this.valuesFilter.risk.id}),
        ...(this.valuesFilter.authority && {authority: this.valuesFilter.authority.id}),
        ...(this.valuesFilter.lawyer && {lawyer: this.valuesFilter.lawyer.id}),
        ...(this.valuesFilter.laborUnion && {laborUnion: this.valuesFilter.laborUnion.id}),
        ...(this.valuesFilter.object && {object: this.valuesFilter.object.id}),
      };
      processSevices.getListProcess(searchValue).then((response) => {
        this.isFilter = true
        this.datatable.rows = response.data;
        this.datatable.total = response.meta.total;
        this.datatable.per_page = response.meta.per_page;
        this.datatable.last_page = response.meta.last_page;
        this.datatable.page = response.meta.current_page;
      });
    },
    closeModal(id) {
      this.$bvModal.hide(id);
    },
    deleteProcess() {
      processSevices.deleteProcess(this.process.idDelete).then((response) => {
        if (!response.error) {
          this.initData();
          this.closeModal('modal-delete')
          this.$bvToast.toast('Los Datos se guardaron correctamente', {
            title: 'Datos guardados',
            autoHideDelay: 7000,
            appendToast: true,
            variant: 'success',
            solid: true,
            noCloseButton: true
          })
        } else {
          this.$bvToast.toast('Los Datos no se guardaron correctamente', {
            title: 'Datos no guardados',
            autoHideDelay: 7000,
            appendToast: true,
            variant: 'danger',
            solid: true,
            noCloseButton: true
          })
        }
      });
    },
    exportReport() {
      const data = {
        ...(this.valuesFilter.start_date && {start_date: this.valuesFilter.start_date }),
        ...(this.valuesFilter.end_date && {end_date: this.valuesFilter.end_date}),
        ...(this.valuesFilter.status && {status: this.valuesFilter.status.id}),
        ...(this.valuesFilter.file_number && {file_number: this.valuesFilter.file_number}),
        ...(this.valuesFilter.courts && {courts: this.valuesFilter.courts.id}),
        ...(this.valuesFilter.demandante && {plaintiff: this.valuesFilter.demandante}),
        ...(this.valuesFilter.defendants && {defendants: this.valuesFilter.defendants.id}),
        ...(this.valuesFilter.city && {city: this.valuesFilter.city.id}),
        ...(this.valuesFilter.risk && {risk: this.valuesFilter.risk.id}),
        ...(this.valuesFilter.authority && {authority: this.valuesFilter.authority.id}),
        ...(this.valuesFilter.lawyer && {lawyer: this.valuesFilter.lawyer.id}),
        ...(this.valuesFilter.laborUnion && {laborUnion: this.valuesFilter.laborUnion.id}),
        ...(this.valuesFilter.object && {object: this.valuesFilter.object.id}),
      }
      //window.open(`${this.backendPath}/ml-labor-processes-export${map_query(data)}`, '_blank')

      processSevices.getExportProcess(data).then((response)=>{
        const url = window.URL.createObjectURL(new Blob([response]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `reporte_procesos.xlsx`); //or any other extension
        document.body.appendChild(link);
        link.click();
      })
    },
    importData(e) {
      const formData = new FormData();
      formData.append('file', e.target.files[0]);
      processSevices.sendImport(formData).then((response) => {
        if(!response.error) {
          this.makeToast('Los datos se guardaron correctamente.', 'success')
          this.initData();
        } else {
          Object.values(response.data).forEach(v => this.makeToast(v, 'danger'))
        }
      });
    },
    makeToast(msg, color) {
      this.toastCount++
      this.$bvToast.toast(msg, {
        title: 'Importación de datos',
        autoHideDelay: 7000,
        appendToast: true,
        variant: color,
        solid: true,
        noCloseButton: true
      })
    },
  },
  mounted() {
    this.initData();
  },
  computed: {
    isDisabled() {
      return Object.values(this.valuesFilter).some(
        (filter) => filter !== null && filter !== ""
      );
    },
    ...mapState(["process"]),
  },
  watch: {
    pagina() {
      processSevices.getListProcess({page: this.pagina}).then((response) => {
        this.datatable.rows = response.data;
        this.datatable.total = response.meta.total;
        this.datatable.per_page = response.meta.per_page;
        this.datatable.last_page = response.meta.last_page;
        this.datatable.page = response.meta.current_page;
      });
    }
  }
});
