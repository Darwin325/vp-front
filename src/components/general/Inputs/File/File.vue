<template>
    <div>
        <label :for="'abi-' + name">{{ label }}</label>
        <input type="file" :accept="accept" :class="[errors && !!errors[name] && 'has-error']" :id="'abi-' + name"
            :name="name" v-on="$listeners" />
        <p :class="['message', errors && !!errors[name] && 'error', !errors[name] && information && 'infromation']"
            :title="errors[name] || information" v-if="(errors && !!errors[name]) || information">
            {{ errors && errors[name] ? errors[name] : information && information }}
        </p>
    </div>
</template>
<script src="@/controllers/componentHooks/inputs/file/index.js"></script>
<style scoped src="./File.css">
</style>