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
        <div class="col-12 col-md-4">
          <div class="cont-search text-left text-lg-right">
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
      <div class="row mt-4 mt-md-5">
        <div class="col-12">
          <div class="data-table table-responsive">
            <datatable
              :columns="datatable.columns"
              :data="datatable.rows"
              :filter="datatable.filter"
              :per-page="10"
            ></datatable>
          </div>
        </div>
        <!-- .col-12 -->
      </div>
      <!-- .row -->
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
        columns: [
          {
            label: "ID Solicitud",
            field: "id",
            align: "center",
            headerClass: "theading",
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
        ],
      },
    };
  },
};
</script>

<style lang="scss" scoped>
#page-alldemands {
  .cont-search {
    label {
      font-size: 12px;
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