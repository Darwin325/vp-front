<template>
  <div id="page-profile" class="d-flex">
    <MainBarMenuV2 v-if="user.core_role_id > 10 && user.core_role_id < 21" />
    <MainBarMenu v-if="user.core_role_id < 11 && user.core_role_id > 0" />
    <div class="header-top">
      <div class="container-fluid">
        <HeadingUser />
      </div>
    </div>
    <div class="layout-content container-fluid div1 mt-5">
      <div class="row col-12 col-md-8 col-lg-8 col-xl-8 mx-auto mt-5" align="center">
        <form action="#" class="form-approval mt-0 mb-0 mb-md-0">
          <div class="row col-12  align-items-center">
            <b-card-group deck>
              <b-card
                header="Tu perfil"
                header-tag="header"
                footer-tag="footer"
                title="Verifica que tu información está correcta:"
              >
                <b-card-text>
                  <table border="0" width="100%">
                    <tr>
                      <td><p class="p1">Nombre:</p></td>
                      <td>
                        <p class="p3">{{ this.user.name }}</p>
                      </td>
                    </tr>
                    <tr>
                      <td><p class="p1">Cargo:</p></td>
                      <td>
                        <p class="p3">{{ this.user.position }}</p>
                      </td>
                    </tr>
                    <tr>
                      <td><p class="p1">Rol en Virtual Partner:</p></td>
                      <td>
                        <p class="p3">{{ this.user.core_role_name }}</p>
                      </td>
                    </tr>
                    <tr>
                      <td><p class="p1">Vinculado desde:</p></td>
                      <td>
                        <p class="p3">
                          {{ this.user.created_at.substring(0, 10) }}
                        </p>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <p class="p1">Firma:</p>
                      </td>
                      <td>
                        <!-- + '?rand=' + this.rand -->
                        <img
                          v-show="this.signature && url === null"
                          align="center"
                          width="475"
                          height="100"
                          :src="
                            serverPath + this.signature + '?rand=' + this.rand
                          "
                          @error="imageLoadError"
                          onerror="this.style.display='none'"
                        />
                        <div id="preview">
                          <img
                            v-if="url"
                            align="center"
                            width="475"
                            height="100"
                            :src="url"
                            @error="imageLoadError"
                            onerror="this.style.display='none'"
                          />
                        </div>
                        <label class="custom-file-upload">
                          <input
                            type="file"
                            id="idsignature"
                            name="signature"
                            @change="uploadSignature"
                          />
                          <p class="p2">Cargar firma</p>
                        </label>
                      </td>
                    </tr>
                    <tr>
                      <td colspan="2" align="center">
                        <div class="form-group mt-5">
                          <router-link to="/pwdchange">
                            <b-button
                              class="button-decoration-none"
                              v-b-modal.modal-1
                              >Cambiar contraseña actual</b-button
                            >
                          </router-link>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td colspan="2" align="center">
                        <div class="form-group mt-1">
                          <b-button
                            class="button-decoration-none"
                            v-b-modal.modal-1
                            >Reportar inconsistencia de datos</b-button
                          >
                        </div>
                      </td>
                    </tr>
                  </table>
                </b-card-text>
              </b-card>
            </b-card-group>
            <b-modal id="modal-1" title="Enviar mensaje">
              <p class="my-4">
                Este mensaje le llegará al administrador de VirtualPartner
              </p>
              <textarea v-model="mensaje"></textarea><br />
              <div v-if="!loadingOn">
                <button
                  v-on:click="sendMsj"
                  type="button"
                  class="btn btn-darkblue-1"
                >
                  Enviar
                </button>
              </div>
              <div v-else-if="loadingOn" class="spinner-border" role="status">
                <span class="sr-only">Loading...</span>
              </div>
              <br />
              <div v-show="flagMsj" class="alert alert-success" role="alert">
                Mensaje enviado con éxito.
              </div>
            </b-modal>
          </div>
        </form>
        <!-- .col -->
      </div>
      <!-- .row -->
      <div class="mb-menu"></div>
    </div>
    <!-- .layout-content -->
    <b-modal id="modal-signature-success" hide-footer centered>
      <div class="col-12 d-flex flex-column align-items-center">
        <p>Firma cargada exitosamente</p>
        <button
          class="mt-5 mb-5 col-6 btn btn-success"
          @click="$bvModal.hide('modal-signature-success')"
        >
          Entendido
        </button>
      </div>
    </b-modal>

    <b-modal id="modal-signature-fail" hide-footer centered>
      <div class="col-12 d-flex flex-column align-items-center">
        <p>Firma no fue cargada con éxito</p>
        <button
            class="mt-5 mb-5 col-6 btn btn-success"
            @click="$bvModal.hide('modal-signature-fail')"
        >
          Entendido
        </button>
      </div>
    </b-modal>
  </div>
  <!-- #page-alldemands -->
</template>

<script>
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";
import MainBarMenuV2 from "../../components/layouts/MainBarMenuV2.vue";
import { mapActions, mapState } from "vuex";
import serverConfig from "./../../services/config";

export default {
  name: "ProfileAdmin",
  components: {
    MainBarMenu,
    HeadingUser,
    MainBarMenuV2
  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
      flagMsj: false,
      error: {
        flag: false,
        class: "", //is-invalid
        message: ""
      },
      mensaje: "",
      signature: "",
      profileUser: [],
      oneDay: "",
      fechaIni: "",
      fechaFin: "",
      estado: [],
      rand: 1,
      url: null
    };
  },
  beforeMount() {
    this.signature = this.user.signature;
    this.actGetProfile(this.user.id)
      .then(() => {
        this.profileUser = this.profile.data;
      })
      .catch(response => {
        this.error.flag = true;
        this.error.class = "is-invalid";
        this.error.message = "No se pudo conectar al servicio: " + response;
      });
  },
  computed: {
    ...mapState("modCore", ["user", "profile", "loadingOn"])
  },
  methods: {
    ...mapActions("modCore", [
      "actGetProfile",
      "actSaveSignature",
      "actSendMsjAdmin"
    ]),

    uploadSignature(e) {
      var formData = new FormData();
      var validator = "#idsignature";
      var file = document.querySelector(validator);
      formData.append("signature", file.files[0]);
      this.actSaveSignature(formData).then(response => {
        if (response.message === true) {
          this.showModalSignatureSuccess();
        } else {
          this.showModalSignatureFail();
        }
      });

      const image = e.target.files[0];
      this.url = URL.createObjectURL(image);

      //let date = new Date();
      //this.rand = date;
    },

    sendMsj() {
      this.flagMsj = false;
      this.actSendMsjAdmin({ message: this.mensaje }).then(() => {
        this.flagMsj = true;
      });
    },

    imageLoadError(event) {
      event.target.src = "";
    },

    showModalSignatureSuccess() {
      this.$root.$emit("bv::show::modal", "modal-signature-success");
    },

    showModalSignatureFail() {
      this.$root.$emit("bv::show::modal", "modal-signature-fail");
    }
  }
};
</script>

<style lang="scss">
#page-profile {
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
#page-profile {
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
  .button1 {
    background: #e9ecee;
    color: #1c3a4e;
    //border-radius: 50px;
    height: 24px;
    font-size: 12px;
    text-align: right !important;
    padding-left: 5%;
    padding-right: 5%;
    &:hover {
      background: darken(#cddce6, 5);
    }
  }

  .div1 {
    border: 0px solid black;
    margin-top: 0px;
    margin-bottom: 0px;
    margin-right: 40px;
    margin-left: 40px;
  }
  .tabla1 {
    border-radius: 5px;
    border: 3px solid #e9ecee;
    border-color: #e9ecee;
    background: #e9ecee;
    -moz-border-radius: 6px;
    border-collapse: separate;
    border-spacing: 0px;
    width: 90%;
    align-self: center;
  }
  .td1 {
    background: #e9ecee;
    color: #1c3a4e;
    font-family: "Open Sans";
    font-weight: bold;
    font-size: 12px;
    line-height: 19px;
    padding-left: 1%;
    padding-right: 1%;
    width: 100px;
    text-align: center;
  }
  .td2 {
    background: #e9ecee;
    color: #1c3a4e;
    font-family: "Open Sans";
    font-weight: normal;
    font-style: normal;
    font-size: 13px;
    line-height: 14px;
    //width: 50px;
    text-align: left;
    padding-left: 4%;
    padding-right: 4%;
  }
  .td3 {
    background: #ffffff;
    color: #1c3a4e;
    font-family: "Open Sans";
    font-weight: normal;
    font-style: normal;
    font-size: 13px;
    line-height: 80px;
    //width: 50px;
    text-align: center;
    padding-left: 4%;
    padding-right: 4%;
  }
  .td4 {
    background: #1c3a4e;
    color: #ffffff;
    font-family: "Open Sans";
    font-weight: bold;
    font-size: 12px;
    line-height: 25px;
    padding-left: 1%;
    padding-right: 1%;
    width: 100px;
    text-align: center;
  }
  .p1 {
    font-family: "Open Sans";
    font-style: normal;
    color: #454545;
    font-size: 16px;
    font-weight: bold;
    line-height: 20px;
    text-align: right !important;
    padding: 1%;
    margin: 1%;
  }
  .p2 {
    font-family: "Open Sans";
    font-style: normal;
    //font-weight: 600;
    font-size: 10px;
    line-height: 15px;
    color: #454545;
    text-align: left !important;
  }
  .p3 {
    font-family: "Open Sans";
    font-style: normal;
    color: #454545;
    font-size: 14px;
    line-height: 20px;
    text-align: left !important;
    padding: 1%;
    margin: 1%;
  }
  .collapsed > .when-opened,
  :not(.collapsed) > .when-closed {
    display: none;
  }
  .centerImg1 {
    width: 16px;
    height: 16px;
    top: 100%;
    float: right;
  }
  .leftImg1 {
    width: 16px;
    height: 16px;
    vertical-align: middle;
  }
  .custom-file-upload {
    border: 1px solid #ccc;
    display: inline-block;
    padding: 1px 12px;
    cursor: pointer;
  }
  input[type="file"] {
    display: none;
  }

  #preview {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  #preview img {
    max-width: 100%;
    max-height: 500px;
  }
}
</style>
