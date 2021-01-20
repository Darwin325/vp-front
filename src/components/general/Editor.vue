<template>
  <div class="component-editor">
    <div class="form-group row">
      <div class="col-md-12">
        <div class="document-editor__toolbar"></div>
        <div class="document-editor__editable-container">
          <div class="header">
            <img src="@/assets/images/demo/header-bavaria.png" alt="" />
          </div>
          <ckeditor
            :editor="editor"
            :config="editorConfig"
            v-model="value"
            @ready="onReady"
            :disabled="disabled"
          ></ckeditor>

          <div class="footer">
            <img src="@/assets/images/demo/footer-bavaria.png" alt="" />
          </div>
          <button
            class="btn btn-outline-info mt-4 float-right"
            @click="download"
          >
            Descargar PDF
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapActions } from "vuex";
import DecoupledEditor from "@ckeditor/ckeditor5-build-decoupled-document";
import serverConfig from "../../services/config";

export default {
  name: "Editor",
  components: {},
  props: {
    value: {
      type: String,
      required: true,
    },
    disabled: {
      type: Boolean,
      required: false,
      default: false
    },
  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
      editor: DecoupledEditor,
      editorConfig: {
        removePlugins: ["Link", "BlockQuote", "ImageUpload", "MediaEmbed"],
      },
    };
  },
  watch: {
    value() {
      this.$emit("input", this.value);
    },
  },
  mounted() {},
  updated() {},
  computed: {
    ...mapState("modProcessEmployee", ["process"]),
  },
  methods: {
    ...mapActions("modProcessEmployee", ["actGeneratePDF"]),
    async download() {
      let response = await this.actGeneratePDF({
        text: this.value.template,
      });
      if (response.data.file) {
        window.open(
          this.serverPath +
            "/api/v1/proceReports/file/download?file=" +
            response.data.file
        );
      }
    },
    onReady(editor) {
      const toolbarContainer = document.querySelector(
        ".document-editor__toolbar"
      );
      toolbarContainer.appendChild(editor.ui.view.toolbar.element);
      //console.log(Array.from( editor.ui.componentFactory.names()));
    },
  },
};
</script>



<style scoped>
.header img {
  width: 100%;
  border: 1px hsl(0, 0%, 82.7%) solid;
}

.footer img {
  width: 100%;
  border: 1px hsl(0, 0%, 82.7%) solid;
}
.document-editor {
  border: 1px solid var(--ck-color-base-border);
  border-radius: var(--ck-border-radius);

  /* Set vertical boundaries for the document editor. */
  max-height: 700px;

  /* This element is a flex container for easier rendering. */
  display: flex;
  flex-flow: column nowrap;
}

.document-editor__toolbar {
  /* Make sure the toolbar container is always above the editable. */
  z-index: 1;

  /* Create the illusion of the toolbar floating over the editable. */
  box-shadow: 0 0 5px hsla(0, 0%, 0%, 0.2);

  /* Use the CKEditor CSS variables to keep the UI consistent. */
  border-bottom: 1px solid var(--ck-color-toolbar-border);
}

/* Adjust the look of the toolbar inside the container. */
.document-editor__toolbar .ck-toolbar {
  border: 0;
  border-radius: 0;
}

/* Make the editable container look like the inside of a native word processor application. */
.document-editor__editable-container {
  padding: calc(2 * var(--ck-spacing-large));
  background: var(--ck-color-base-foreground);

  /* Make it possible to scroll the "page" of the edited content. */
  overflow-y: scroll;
}

.document-editor__editable-container .ck-editor__editable {
  /* Set the dimensions of the "page". */
  /* width: 15.8cm;
    min-height: 21cm; */

  /*height: 29.7cm;
  min-height: 29.7cm; */
  width: 100%;
  height: 21cm;
  min-height: 21cm;

  /* Keep the "page" off the boundaries of the container. */
  padding: 0cm 10%;

  border: 1px hsl(0, 0%, 82.7%) solid;
  border-radius: var(--ck-border-radius);
  background: white;

  /* The "page" should cast a slight shadow (3D illusion). */
  box-shadow: 0 0 5px hsla(0, 0%, 0%, 0.1);

  /* Center the "page". */
  margin: 0 auto;
}

/* Set the default font for the "page" of the content. */
.document-editor .ck-content,
.document-editor .ck-heading-dropdown .ck-list .ck-button__label {
  font: 16px/1.6 "Helvetica Neue", Helvetica, Arial, sans-serif;
}

/* Adjust the headings dropdown to host some larger heading styles. */
.document-editor .ck-heading-dropdown .ck-list .ck-button__label {
  line-height: calc(
    1.7 * var(--ck-line-height-base) * var(--ck-font-size-base)
  );
  min-width: 6em;
}

/* Scale down all heading previews because they are way too big to be presented in the UI.
Preserve the relative scale, though. */
.document-editor
  .ck-heading-dropdown
  .ck-list
  .ck-button:not(.ck-heading_paragraph)
  .ck-button__label {
  transform: scale(0.8);
  transform-origin: left;
}

/* Set the styles for "Heading 1". */
.document-editor .ck-content h2,
.document-editor .ck-heading-dropdown .ck-heading_heading1 .ck-button__label {
  font-size: 2.18em;
  font-weight: normal;
}

.document-editor .ck-content h2 {
  line-height: 1.37em;
  padding-top: 0.342em;
  margin-bottom: 0.142em;
}

/* Set the styles for "Heading 2". */
.document-editor .ck-content h3,
.document-editor .ck-heading-dropdown .ck-heading_heading2 .ck-button__label {
  font-size: 1.75em;
  font-weight: normal;
  color: hsl(203, 100%, 50%);
}

.document-editor
  .ck-heading-dropdown
  .ck-heading_heading2.ck-on
  .ck-button__label {
  color: var(--ck-color-list-button-on-text);
}

/* Set the styles for "Heading 2". */
.document-editor .ck-content h3 {
  line-height: 1.86em;
  padding-top: 0.171em;
  margin-bottom: 0.357em;
}

/* Set the styles for "Heading 3". */
.document-editor .ck-content h4,
.document-editor .ck-heading-dropdown .ck-heading_heading3 .ck-button__label {
  font-size: 1.31em;
  font-weight: bold;
}

.document-editor .ck-content h4 {
  line-height: 1.24em;
  padding-top: 0.286em;
  margin-bottom: 0.952em;
}

/* Set the styles for "Paragraph". */
.document-editor .ck-content p {
  font-size: 1em;
  line-height: 1.63em;
  padding-top: 0.5em;
  margin-bottom: 1.13em;
}

/* Make the block quoted text serif with some additional spacing. */
.document-editor .ck-content blockquote {
  font-family: Georgia, serif;
  margin-left: calc(2 * var(--ck-spacing-large));
  margin-right: calc(2 * var(--ck-spacing-large));
}

.btn-outline-info {
  color: #1c3a4e !important;
  border-color: #1c3a4e !important;
  font-size: 14px;
  line-height: 21px;
}

.btn-outline-info:hover {
  background-color: #1c3a4e !important;
  color: #fff !important;
}

/* Small devices (landscape phones, 576px and up) */
@media (min-width: 576px) {
}

/* Medium devices (tablets, 768px and up) */
@media (min-width: 768px) {
}

/* Large devices (desktops, 992px and up) */
@media (min-width: 992px) {
}

/* Extra large devices (large desktops, 1200px and up)*/
@media (min-width: 1200px) {
}
</style>


















