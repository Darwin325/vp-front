import { defineComponent } from "vue";

// services
import processSevices from "@/services/legal/service.js";

// Components
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";
import Typography from "@/components/general/Typography";
import BarChart from "@/components/charts/BarChart.js";
import PieChart from "@/components/charts/PieChart.js";
import useInputs from "@/components/general/Inputs";
import Button from "@/components/general/Button";

const { Select, Input } = useInputs();

export default defineComponent({
  components: {
    MainBarMenuV2,
    HeadingUser,
    Typography,
    BarChart,
    PieChart,
    Select,
    Input,
    Button,
  },
  data() {
    return {
      isBusy: false,
      isFilter: false,
      results: {
        labels: [],
        dfv: [],
        enc: [],
        fvb: []
      },
      valueFilters: {
        city_id: null,
        status: null,
        demandante: null,
        defendants: null,
        court_id: null,
        laborUnion: null,
        lawyer_id: null,
        area_id: null,
        object_id: null,
        // result: null,
      },
      options: {
        cities: [],
        result: [],
        defendants: [],
        status: [],
        courts: [],
        lawyers: [],
        unions: [],
        areas: [],
        objects: [],
      },
      areas:[],
      cities:[],
      status: [],
      courts: [],
      unions: [],
      chartData: {barchart: null},
      chartOptions: {
        barchart: {
          responsive: true,
          maintainAspectRatio: false,
        },
      },
      stadisticsColors: ["#0075FF", "#FF9900", "#8DEAFF"],
      chartLabels: ["Reconocimiento...", "Solidaridad", "Reintegro"],
      chartData2: {
        labels: ['VueJs', 'EmberJs', 'ReactJs', 'AngularJs'],
        datasets: [
          {
            backgroundColor: ['#41B883', '#E46651', '#00D8FF', '#DD1B16'],
            data: [40, 20, 80, 10]
          }
        ]
      },
    };
  },
  methods: {
    redirect() {
      alert("Redirigiendo");
    },
    initData() {
      processSevices.getIndicators({}).then(resp => {
        this.results = resp.results;
        this.areas = resp.areas;
        this.cities = resp.cities;
        this.courts = resp.courts;
        this.status = resp.status;
        this.unions = resp.unions;
        this.chartData = {
          barchart: {
            labels: Object.keys(resp.results.labels).map((v) =>
              parseInt(v) + 1 < 10 ? "0" + (parseInt(v) + 1) : parseInt(v) + 1
            ),
            datasets: [
              {
                label: "A favor",
                data: resp.results.fvb,
                backgroundColor: "#2EBFCA",
                stack: "Stack 0",
              },
              {
                label: "En Contra",
                data: resp.results.dfv,
                backgroundColor: "#DA1414",
                stack: "Stack 0",
              },
              {
                label: "En Curso",
                data: resp.results.enc,
                backgroundColor: "#FFB200",
                stack: "Stack 0",
              },
            ],
          },
        }
      })
      processSevices.getOptions().then((resp) => {
        this.options = resp.data;
      });
    },
    clearFilter() {
      this.valueFilters = {
        city_id: null,
        status: null,
        demandante: null,
        defendants: null,
        court_id: null,
        laborUnion: null,
        lawyer_id: null,
        area_id: null,
        object_id: null,
      };
      if (this.isFilter) {
        console.log('Entre')
        // processSevices.getListProcess().then((response) => {
        //   this.isFilter = false
        //   this.datatable.rows = response.data;
        //   this.datatable.total = response.meta.total;
        //   this.datatable.per_page = response.meta.per_page;
        //   this.datatable.last_page = response.meta.last_page;
        //   this.datatable.page = response.meta.current_page;
        // });
      }
    },
    async getIndicators() {
      const me = this;
      const data = {
        city_id: me.valueFilters.city_id?.id,
        defendants: me.valueFilters.defendants?.id,
        status: me.valueFilters.status?.id,
        demandante: me.valueFilters.demandante,
        court_id: me.valueFilters.court_id?.id,
        laborUnion: me.valueFilters.laborUnion?.id,
        lawyer_id: me.valueFilters.lawyer_id?.id,
        area_id: me.valueFilters.area_id?.id,
        object_id: me.valueFilters.object_id?.id,
      }
      me.isBusy = true;
      try {
        const resp = await processSevices.getIndicators(data);
        this.results = resp.results;
        this.areas = resp.areas;
        this.cities = resp.cities;
        this.courts = resp.courts;
        this.status = resp.status;
        this.unions = resp.unions;
        this.chartData = {
          barchart: {
            labels: Object.keys(resp.results.labels).map((v) =>
              parseInt(v) + 1 < 10 ? "0" + (parseInt(v) + 1) : parseInt(v) + 1
            ),
            datasets: [
              {
                label: "A favor",
                data: resp.results.fvb,
                backgroundColor: "#2EBFCA",
                stack: "Stack 0",
              },
              {
                label: "En Contra",
                data: resp.results.dfv,
                backgroundColor: "#DA1414",
                stack: "Stack 0",
              },
              {
                label: "En Curso",
                data: resp.results.enc,
                backgroundColor: "#FFB200",
                stack: "Stack 0",
              },
            ],
          },
        }
      } catch (error) {
        console.log(error)
      } finally {
        me.isBusy = false
      }
    }
  },
  computed: {
    isDisabled() {
      return Object.values(this.valueFilters).some(
        (filter) => filter !== null && filter !== ""
      );
    },
  },
  mounted() {
    this.initData();
  },
});
