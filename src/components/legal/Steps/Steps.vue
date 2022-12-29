<template>
    <div class="bullet">
        <hr :style="cssProps"/>
        <div v-for="(v, index) in list" :key="index" :class="[step === index && 'active']">
            <IconCirculeCheck v-if="step > index" class="shadow"/>
            <IconCirculeUser v-if="step <= index && v.icon === 'user'"/>
            <IconCirculeDocument v-if="step <= index && v.icon === 'litigio'"/>
            <IconCirculeControl v-if="step <= index && v.icon === 'controls'"/>
            <IconCirculeUpdate v-if="step <= index && v.icon === 'update'"/>
            <IconCirculeRisk v-if="step <= index && v.icon === 'risk'"/>
            <IconCirculeDefendant v-if="step <= index && v.icon === 'defendants'"/>
            <Typography :text="v.title" variant="label" :class="[step > index && 'done']" />
        </div>
    </div>
</template>
<script src="@/controllers/componentHooks/steps/index.js"></script>
<style  lang="scss" src="./Steps.scss">

</style>