<template>
  <div id="page-Templateletter" class="d-flex">    
    <div class="layout-content container-fluid">
      <!--HeadingUser /-->      
      <div class="page-Templateletter py-3">
        <div class="container">                      
          <div class="row">
            <div class="col-12">
              <img align="center" width="520" height="100" 
                :src="serverPath+'/'+template.data.header_img"
              >
            </div> 
          </div>
          <div class="row">
            <div class="col-12">
              <p class="p3"><br>
                Ciudad, fechas<br>
                Sres. <br>
                Bavaria S.A<br>                
                <br>
                Nombre Business Partner
                Cargo Business Partner
                {{template.data.legalContext}}
              </p>
            </div>
          </div>
          <div class="row">
            <div class="col-6">
              <img align="center" width="250" height="100" 
                :src="serverPath+'/'+template.data.signature1"
              >
            </div>
            <div class="col-6">
              <img align="center" width="250" height="100" 
                :src="serverPath+'/'+template.data.signature2"
              >
            </div>
          </div>
          <div class="row">
            <div class="col-6">
              <p class="p3">{{template.data.name1}}</p>
            </div>
            <div class="col-6">
              <p class="p3">{{template.data.name2}}</p>
            </div>
          </div>
          <div class="row">
            <div class="col-6">
              <p class="p3">{{template.data.position1}}</p>
            </div>
            <div class="col-6">
              <p class="p3">{{template.data.position2}}</p>
            </div>
          </div>
          <div class="row">
            <div class="col-12">
              <img align="center" width="520" height="100" 
              :src="serverPath+'/'+template.data.footer_img"
              >
            </div>
          </div>
        </div>          
      <!-- .layout-content -->
      </div>
    </div>
  </div>
  <!-- #page-request -->
</template>

<script>
import { mapActions, mapState } from "vuex";
import serverConfig from "./../../services/config";

export default {
  name: "TemplateLetter",
  components: {  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
    };
  },
  beforeMount() {
    this.actGetTemplate();
  }, 
  computed: {
    ...mapState("modEditLetter", ["template"]), 
  },
  methods: {
    ...mapActions("modEditLetter", [
      "actGetTemplate",
    ]),   
  },
};
</script>

<style lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Open+Sans&display=swap');
.page-letter {
  .p2 {
    font-family: "Open Sans";
    font-style: normal;
    font-weight: bold;
    font-size: 10px;
    line-height: 16px;
    color: #303030;
    padding-left: 5%;
    text-align: right;
    vertical-align: bottom;
    text-decoration: underline;
  }
  .p3 {
    font-family: "Open Sans";
    font-style: normal;
    font-weight: normal;
    font-size: 12px;
    line-height: 18px;
    color: #454545;
  }
}
</style>