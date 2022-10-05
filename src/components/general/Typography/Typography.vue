<template>
    <p :style="cssProps">{{ text }}<slot></slot></p>
</template>

<script src="@/controllers/componentHooks/typography/index.js"></script>
<style scoped src="./Typography.css">
</style>