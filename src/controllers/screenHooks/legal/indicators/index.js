import { defineComponent } from "vue";

// services
import processSevices from "@/services/legal/service.js";

// Components
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";
import Typography from "@/components/general/Typography";
import BarChart from "@/components/charts/BarChart.js";
import useInputs from "@/components/general/Inputs";
import Button from "@/components/general/Button";

const { Select, Input } = useInputs();

export default defineComponent({
  components: {
    MainBarMenuV2,
    HeadingUser,
    Typography,
    BarChart,
    Select,
    Input,
    Button,
  },
  data() {
    return {
      results: {
        labels: [],
        dfv: [],
        enc: [],
        fvb: []
      },
      valueFilters: {
        city_id: null,
        defendants: null,
        result: null,
        status: null,
        courts: null,
        demandante: null,
        risk: null,
        area: null,
        lawyer: null,
        laborUnion: null,
        object: null,
      },
      options: {
        cities: [],
        result: [],
        defendants: [],
        status: [],
        courts: [],
        risks: [],
        lawyers: [],
        laborUnions: [],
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
    getIndicators() {
      const data = {
        city_id: this.valueFilters.city_id?.id,
        defendants: this.valueFilters.defendants?.id,
        result: this.valueFilters.result?.id,
      }
      processSevices.getIndicators(data).then(resp => {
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
    }
  },
  mounted() {
    this.initData();
  },
});
