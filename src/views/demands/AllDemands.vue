<template>
  <div id="page-alldemands" class="d-flex">
    <MainBarMenu />
    <div class="layout-content container-fluid">
      <HeadingUser />
      <div class="row mt-3 mt-md-5">
        <div class="col-12 col-md-8">
          <h2 class="mt-0 mt-md-3 mt-lg-4">Solicitudes</h2>
        </div>
        <!-- .col -->
        <div class="col-12 col-md-4 text-left text-lg-right">
          <div class="cont-search d-flex flex-column align-items-start align-items-md-end">
            <label for="filter d-block">Busca una solicitud por ID, nombre o cédula</label>
            <div class="cont-input d-flex">
              <input
                type="text"
                class="input-text"
                v-model="datatable.filter"
                placeholder="Introduce tu búsqueda..."
                @keydown="$event.stopImmediatePropagation()"
              />
              <button class="d-flex align-items-center px-3">
                <span>Buscar</span>
                <span class="icon icon-search ml-3"></span>
              </button>
            </div>
          </div>
        </div>
        <!-- .col -->
      </div>
      <!-- .row -->
      <div class="data-table row mt-4 mt-md-5">
        <div class="col-12">
          <div class="table-responsive">
            <datatable
              :columns="datatable.columns"
              :data="datatable.rows"
              :filter="datatable.filter"
              :per-page="datatable.perPage"
              :page="datatable.page"
            >
              <template scope="{ row }">
                <tr @click="funcion(row)">
                  <!--template>
                    <datatable-cell v-for="(column, j) in columns" :key="j" :column="column" :row="row"></datatable-cell>
                  </template-->
                </tr>
              </template> 

            </datatable>
            <div class="cont-no-data" v-show="datatable.rows.length <= 0">
              <div class="col-12 col-md-8 col-lg-7 mx-auto mt-3">
                <img src="@/assets/images/demands/user-mail.svg" alt="user email" width="100%" />
              </div>
            </div>
          </div>
        </div>
        <!-- .col-12 -->
        <div class="col-12 col-md-6 text-left cont-pagintation">
          <p
            class="text-1"
          >Mostrando {{datatable.page}} - {{datatable.perPage}} de {{countAllDemands}} Solicitudes</p>
        </div>
        <!-- .col -->
        <div class="col-12 col-md-6 cont-pagintation text-left text-md-right">
          <datatable-pager v-model="datatable.page" type="abbreviated"></datatable-pager>
        </div>
      </div>
      <!-- .row -->
      <div class="mb-menu"></div>
    </div>
    <!-- .layout-content -->
  </div>
  <!-- #page-alldemands -->
</template>

<script>
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";

export default {
  name: "AllDemands",
  components: {
    MainBarMenu,
    HeadingUser,
  },
  data() {
    return {
      datatable: {
        filter: "",
        perPage: 10,
        page: 1,
        columns: [
          {
            label: "ID Solicitud",
            //field: "idBase",
            align: "center",
            headerClass: "theading",
            representedAs: ({ idBase }) =>
              `<a href="/${idBase.link}">${idBase.id}</a>`,
              //`<button onclick="this.funcion">${idBase.id}</button>`,
            interpolate: true,            
          },
          {
            label: "Fecha de Solicitud",
            field: "dateDemand",
            align: "center",
            headerClass: "theading",
          },
          {
            label: "Tiquetes",
            align: "left",
            headerClass: "theading",
            representedAs: ({ ticketStatus }) =>
              `<span class="icon icon-${ticketStatus.icon}"></span> ${ticketStatus.text}`,
            interpolate: true,
          },
          {
            label: "Fecha de permisos",
            field: "permitDate",
            align: "center",
            headerClass: "theading",
          },
          {
            label: "Estado",
            align: "left",
            headerClass: "theading",
            representedAs: ({ status }) =>
              `<span class="icon icon-${status.icon}"></span> ${status.text}`,
            interpolate: true,
          },
        ],
        rows: [
          {
            idBase: {
              id: "PS0001",
              link: "approval",
            },
            //idBase: "PS0001", 
            dateDemand: "25 Sept 2020",
            ticketStatus: {
              icon: "circle-clock",
              text: "Pendiente",
            },
            permitDate: "25 Sept 2020 - 25 Oct 2020",
            status: {
              icon: "eye",
              text: "En revisión",
            },
          },
          /*{
            id: "PS0002",
            dateDemand: "25 Sept 2020",
            ticketStatus: {
              icon: "circle-check",
              text: "Aprobado",
            },
            permitDate: "25 Sept 2020 - 25 Oct 2020",
            status: {
              icon: "circle-clock",
              text: "Pendiente",
            },
          },
          {
            id: "PS0003",
            dateDemand: "25 Sept 2020",
            ticketStatus: {
              icon: "circle-na",
              text: "N/A",
            },
            permitDate: "25 Sept 2020 - 25 Oct 2020",
            status: {
              icon: "circle-check",
              text: "Cerrado",
            },
          },
          {
            id: "PS0001",
            dateDemand: "25 Sept 2020",
            ticketStatus: {
              icon: "circle-clock",
              text: "Pendiente",
            },
            permitDate: "25 Sept 2020 - 25 Oct 2020",
            status: {
              icon: "eye",
              text: "En revisión",
            },
          },
          {
            id: "PS0002",
            dateDemand: "25 Sept 2020",
            ticketStatus: {
              icon: "circle-check",
              text: "Aprobado",
            },
            permitDate: "25 Sept 2020 - 25 Oct 2020",
            status: {
              icon: "circle-clock",
              text: "Pendiente",
            },
          },
          {
            id: "PS0003",
            dateDemand: "25 Sept 2020",
            ticketStatus: {
              icon: "circle-na",
              text: "N/A",
            },
            permitDate: "25 Sept 2020 - 25 Oct 2020",
            status: {
              icon: "circle-check",
              text: "Cerrado",
            },
          },
          {
            id: "PS0001",
            dateDemand: "25 Sept 2020",
            ticketStatus: {
              icon: "circle-clock",
              text: "Pendiente",
            },
            permitDate: "25 Sept 2020 - 25 Oct 2020",
            status: {
              icon: "eye",
              text: "En revisión",
            },
          },
          {
            id: "PS0002",
            dateDemand: "25 Sept 2020",
            ticketStatus: {
              icon: "circle-check",
              text: "Aprobado",
            },
            permitDate: "25 Sept 2020 - 25 Oct 2020",
            status: {
              icon: "circle-clock",
              text: "Pendiente",
            },
          },
          {
            id: "PS0003",
            dateDemand: "25 Sept 2020",
            ticketStatus: {
              icon: "circle-na",
              text: "N/A",
            },
            permitDate: "25 Sept 2020 - 25 Oct 2020",
            status: {
              icon: "circle-check",
              text: "Cerrado",
            },
          },
          {
            id: "PS0001",
            dateDemand: "25 Sept 2020",
            ticketStatus: {
              icon: "circle-clock",
              text: "Pendiente",
            },
            permitDate: "25 Sept 2020 - 25 Oct 2020",
            status: {
              icon: "eye",
              text: "En revisión",
            },
          },
          {
            id: "PS0002",
            dateDemand: "25 Sept 2020",
            ticketStatus: {
              icon: "circle-check",
              text: "Aprobado",
            },
            permitDate: "25 Sept 2020 - 25 Oct 2020",
            status: {
              icon: "circle-clock",
              text: "Pendiente",
            },
          },
          {
            id: "PS0003",
            dateDemand: "25 Sept 2020",
            ticketStatus: {
              icon: "circle-na",
              text: "N/A",
            },
            permitDate: "25 Sept 2020 - 25 Oct 2020",
            status: {
              icon: "circle-check",
              text: "Cerrado",
            },
          },
          {
            id: "PS0001",
            dateDemand: "25 Sept 2020",
            ticketStatus: {
              icon: "circle-clock",
              text: "Pendiente",
            },
            permitDate: "25 Sept 2020 - 25 Oct 2020",
            status: {
              icon: "eye",
              text: "En revisión",
            },
          },
          {
            id: "PS0002",
            dateDemand: "25 Sept 2020",
            ticketStatus: {
              icon: "circle-check",
              text: "Aprobado",
            },
            permitDate: "25 Sept 2020 - 25 Oct 2020",
            status: {
              icon: "circle-clock",
              text: "Pendiente",
            },
          },
          {
            id: "PS0003",
            dateDemand: "25 Sept 2020",
            ticketStatus: {
              icon: "circle-na",
              text: "N/A",
            },
            permitDate: "25 Sept 2020 - 25 Oct 2020",
            status: {
              icon: "circle-check",
              text: "Cerrado",
            },
          },*/
        ],
      },
    };
  },  
  methods: {
    funcion(row) {
      // 'record' will be the row data from items
      // `index` will be the visible row number (available in the v-model 'shownItems')      
      //this.$router.push({ path: '/details/:recordId' })
      alert('si entro: '+row);
      //this.$router.push({ path: '/inforequest' })
    }
  },
  computed: {
    countAllDemands() {
      return this.datatable.rows.length;
    },
  },
};
</script>

<style lang="scss">
#page-alldemands {
  .data-table {
    tr {
      th {
        &:nth-child(1) {
          min-width: 120px;
        }
        &:nth-child(2) {
          min-width: 170px;
        }
        &:nth-child(3) {
          min-width: 110px;
        }
        &:nth-child(4) {
          min-width: 210px;
        }
        &:nth-child(5) {
          min-width: 110px;
        }
      }
    }
  }
}
</style>

<style lang="scss" scoped>
#page-alldemands {
  .cont-search {
    label {
      font-size: 11px;
      color: #454545;
    }
    .cont-input {
      background: #1c3a4e;
      border-radius: 4px;
      padding: 1px;
      width: fit-content;
      float: left;

      .input-text {
        padding: 8px;
        min-width: 160px;
        border-radius: 4px;
        font-style: italic;
        font-weight: 300;
        font-size: 12px;
        color: #bbbbbb;
        border: 0 none;
        &:focus {
          outline: none;
        }
      }
      button {
        background: transparent;
        border: 0 none;
        color: #ffffff;
      }

      @media (min-width: 768px) {
        float: right;
      }
    }
  }
}
</style>