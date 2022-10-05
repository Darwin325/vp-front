import { defineComponent } from "vue";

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

const { Input, Select, Date } = useInputs();

export default defineComponent({
  components: {
    MainBarMenuV2,
    HeadingUser,
    Typography,
    Button,
    Input,
    Select,
    Date,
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
      },
      pagina: 1,
      options: {
        status: [],
        defendants: [],
        courts: [],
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
            label: "Nombre del Demandante",
            field: "plaintiff_name",
            align: "left",
            sortable: true,
            headerClass: "text-left table-th",
          },
          {
            label: "Tipo de proceso",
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
            label: "Fecha de ultima actualización",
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
            label: "Administrar",
            align: "left",
            component: ActionsLegal,
            headerClass: "text-left table-th",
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
        demandado: null,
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
  },
});
