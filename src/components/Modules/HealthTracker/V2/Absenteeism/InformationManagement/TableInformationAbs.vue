<template>
  <div id="TableInfoAbs">
    <div class="content-table">
      <b-row>
        <b-col cols="12" class="m-auto">
          <table id="my-table" :items="items" :per-page="perPage">
            <tr>
                <td>
                    Nombre
                </td>
              <td align="center">
                  Días
              </td>
              <td align="center">
                Origen
              </td>
            </tr>
            <tr>
              <td>
                Gonzalez Sánchez Flores
              </td>
              <td align="center">
                5
              </td>
              <td align="center">
                Origen
              </td>
            </tr>
            <tr>
              <td>
                Hernández Cruz Marcela
              </td>
              <td align="center">
                5
              </td>
              <td align="center">
                Origen
              </td>
            </tr>
            <tr>
              <td>
                Hernández Cruz Marcela
              </td>
              <td align="center">
                5
              </td>
              <td align="center">
                Origen
              </td>
            </tr>
          </table>
        </b-col>
        <b-col cols="10" class="m-auto">
          <div class="overflow-auto my-4 ">
            <b-pagination
                v-model="currentPage"
                :total-rows="rows"
                :per-page="perPage"
                aria-controls="my-table"
            ></b-pagination>

          </div>
        </b-col>
      </b-row>
    </div>
  </div>
</template>

<script>
export default {
  components: {},
  data() {
    return {
      rows: 10,
      perPage: 1,
      currentPage: 5
    }
  }
}
</script>

<style lang="scss">
#TableInfoAbs {
  .content-table{
      table{
        width: 100%;
        tr{
          td{
            color:#000000;
            font-weight: 600;
          }
        }
      }
    .pagination {
      justify-content: center;
    }
    button.page-link{
      color: #B0BEC5 !important;
      border: 0;
    }
    .page-item.active .page-link{
      background-color: transparent !important;
      border-color: transparent !important;;
      color: #1719DA !important;
    }
  }
}
</style>