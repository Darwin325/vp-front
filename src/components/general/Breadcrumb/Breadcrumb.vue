
<template>
  <nav class="breadcrumb" aria-label="breadcrumb">
    <a v-for="(v, index) in items" :key="index" :class="[v.active && 'active']" @click="$router.push(v.link)"><Typography :text="v.name" variant="labelBold" /></a>
  </nav>
</template>
<script src="@/controllers/componentHooks/breadcrumb/index.js"></script>

<style scoped lang="scss" src="./Breadcrumb.scss">

</style>
