<template>
  <div class="row">
    <div class="col-12">
      <div class="cont-heading d-flex justify-content-between align-items-center">
        <h1 class="text-uppercase mb-0">Virtual Partner</h1>
        <div class="cont-user-info ml-3">
          <div class="cont-txt">
            <p class="name text-capitalize mb-0">diego franco</p>
            <p class="desc text-upercase mb-0">SINALTRAEMSICOL</p>
          </div>
          <div class="cont-symbol"></div>
        </div>
        <!-- .cont-user-info -->
      </div>
      <!-- .cont-heading -->
    </div>
    <!-- .col -->
  </div>
  <!-- .row -->
</template>

<script>
export default {
  name: "HeadingUser",
};
</script>

<style lang="scss" scoped>
.cont-heading {
  .cont-user-info {
    .cont-txt {
      .name {
        color: #1c3a4e;
        font-weight: 500;
        font-size: 12px;
      }

      .desc {
        color: #454545;
        font-size: 10px;
      }
    }
  }
}
</style>