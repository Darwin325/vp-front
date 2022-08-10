<template>
  <div class="card-personalizada">
    <div class="card-header text-left card-header-novedad">
      <b>Reportes por día SIESA</b>
    </div>
    <div class="card-body pl-4">
      <div class="row mt-3">
        <div class="col-12 mb-4">
          <b-form-datepicker
            :disabled="processing"
            locale="es"
            v-model="date"
            size="lg"
            class="mb-2 data_picker"
            :max="date_end"
            @input="change_date()"
          />
        </div>

        <div class="col-md-8 mt-2">
          <div class="title-row">SIESA 30 de Julio de 2021</div>
          <br />
          <div class="subtitle-row text-success table-value">
            <span class="icon icon-checkmark mr-1"></span> Cargado
          </div>
        </div>
        <div class="col-md-4 text-right mt-2">
          <button
            class="btn_return button-secundary"
            style="padding-left: 0; padding-right: 0"
          >
            <span
              class="cta-small col-9"
              style="padding-left: 0; padding-right: 0"
              >Ver archivo
            </span>
            <span
              ><svg
                class="input-icon password"
                width="20px"
                height="20px"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  width="20px"
                  height="20px"
                  fill="white"
                  fill-opacity="0.01"
                />
                <path
                  d="M10.0007 2.5C14.494 2.5 18.2324 5.73333 19.0165 10C18.2332 14.2667 14.494 17.5 10.0007 17.5C5.50736 17.5 1.76903 14.2667 0.984863 10C1.7682 5.73333 5.50736 2.5 10.0007 2.5ZM10.0007 15.8333C11.7003 15.833 13.3493 15.2557 14.6781 14.196C16.0068 13.1363 16.9364 11.6569 17.3149 10C16.9351 8.34442 16.0048 6.86667 14.6762 5.80835C13.3476 4.75004 11.6993 4.17377 10.0007 4.17377C8.30211 4.17377 6.65377 4.75004 5.32518 5.80835C3.99658 6.86667 3.06634 8.34442 2.68653 10C3.06494 11.6569 3.99459 13.1363 5.32332 14.196C6.65204 15.2557 8.30114 15.833 10.0007 15.8333ZM10.0007 13.75C9.00613 13.75 8.05231 13.3549 7.34905 12.6516C6.64578 11.9484 6.2507 10.9946 6.2507 10C6.2507 9.00544 6.64578 8.05161 7.34905 7.34835C8.05231 6.64509 9.00613 6.25 10.0007 6.25C10.9953 6.25 11.9491 6.64509 12.6523 7.34835C13.3556 8.05161 13.7507 9.00544 13.7507 10C13.7507 10.9946 13.3556 11.9484 12.6523 12.6516C11.9491 13.3549 10.9953 13.75 10.0007 13.75ZM10.0007 12.0833C10.5532 12.0833 11.0831 11.8638 11.4738 11.4731C11.8645 11.0824 12.084 10.5525 12.084 10C12.084 9.44747 11.8645 8.91756 11.4738 8.52686C11.0831 8.13616 10.5532 7.91667 10.0007 7.91667C9.44816 7.91667 8.91826 8.13616 8.52756 8.52686C8.13686 8.91756 7.91736 9.44747 7.91736 10C7.91736 10.5525 8.13686 11.0824 8.52756 11.4731C8.91826 11.8638 9.44816 12.0833 10.0007 12.0833Z"
                  fill="#5D5FEF"
                /></svg
            ></span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions, mapState, mapGetters } from "vuex";

export default {
  name: "DailyReportSiesa",
  data() {
    return {
      selected: false,
      fechaini: null,
      fechafin: null,
    };
  },
  props: ["row"],
  computed: {
    ...mapState("modTipshiftReport", ["tipshift", "selectAll"]),
    ...mapGetters(["modTipshiftReport", ["getAllSelected"]]),
  },
  beforeMount() {
    this.date_end = this.get_today;
    // this.getGetFiles()
  },
  watch: {
    getFiles() {
      if (!this.getFiles.length) {
        // Message of exist date (different of null)
        const message = this.date
          ? `para la fecha: ${this.date}`
          : "para: Reportes por día SIESA";
        this.message_of_modal = `¡Lo sentimos!, no se encontraron datos ${message}`;
        return this.showModal(this.modal_name);
      }
    },
  },
  methods: {
    ...mapActions("modTipshiftReport", [
      "actSaveTipshift",
      "actGetTipshift",
      "actGetSelectAll",
      "actSelectRow",
    ]),
    getReport() {
      // window.open('https://api-dev.virtualpartner.com.co/outsourcedexport/2021-12-01','_blank');
      // await this.uploadFile({})
    },
    async change_date() {
      // query of search create_at
      const query = { created_at: this.date };
      this.processing = true;
      await this.getGetFiles(query);
      this.processing = false;
    },
    async upload() {
      const self = this;
      const form = new FormData();
      form.append("file", self.file);
      this.processing = true;
      this.click_current = -1;
      await self.uploadFile(form);
      this.processing = false;
    },
    async download(file_id = "", name = "", key_file_click = -1) {
      this.processing = true;
      this.click_current = key_file_click;
      await this.downloadFile({ file_id, name });
      this.processing = false;
    },
  },
};
</script>

<style lang="scss" scoped>
.data_picker {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 8px !important;

  position: relative;
  height: 44px !important;
  left: 0px;
  right: 0px;
  //top: 8px;

  /* content/00 */

  background: #ffffff !important;
  /* content/03 */

  border: 1px solid #b0bec5 !important;
  box-sizing: border-box !important;
  border-radius: 8px !important;
  margin-bottom: 16px !important;
  margin-top: 16px !important;
  float: right;

  button {
    position: absolute;
    right: inherit;
  }
}

.card-personalizada {
  padding: 0px;
  gap: 16px;

  //width: 772px;

  /* content/00 */

  background: #ffffff;
  /* Mid */

  box-shadow: 0px 0px 9px rgba(0, 0, 0, 0.14);
  border-radius: 8px;
}

.title-row {
  /* Body Semibold */
  font-family: Open Sans;
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 19px;
  color: #454545;
}

.subtitle-row {
  color: #00761a;
  background: #f6ffed;
  border-radius: 8px;
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 2px 5px;
  gap: 4px;

  width: 95px;
  height: 24px;
  margin-top: -20px;
}
</style>

<style>
.btn_return {
  position: absolute;
  bottom: 16px;
  left: 25%;
  margin: auto;
  align-items: center;
  padding: 6px 12px;
  gap: 4px;
  width: 123px;
  height: 32px;
  /* content/00 */
  background: #ffffff;
  /* CTA/03 */
  border: 1px solid #5d5fef;
  border-radius: 4px;
  top: 50%;
}
</style>