
<template>
  <button :type="type" v-on="$listeners" :style="cssProps" :disabled="isDisabled">{{ !onlyIcon ? label : '' }}
    <IconPlus v-show="showIcon && icon === 'plus'" :color="colorFill" />
    <IconDelete v-show="showIcon && icon === 'delete'" :color="colorFill" />
    <IconCancel v-show="showIcon && icon === 'cancel'" :color="colorFill" />
    <IconNext v-show="showIcon && icon === 'next'" :color="colorFill" />
    <IconNext v-show="showIcon && icon === 'prev'" class="rotate-y-180" :color="colorFill" />
    <IconCheck v-show="showIcon && icon === 'check'" :color="colorFill" />
    <IconDownload v-show="showIcon && icon === 'download'" :color="colorFill" />
    <slot></slot>
  </button>
</template>
<script src="@/controllers/componentHooks/button/index.js"></script>

<style scoped src="./Button.css">
</style>
