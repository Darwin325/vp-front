<template>
    <div :class="['p-0', col ? 'col-' + col : 'col-12']">
        <textarea placeholder=" " :disabled="disabled" v-on="$listeners" :id="'abi-'+name" :name="name"
            :class="[errors && !!errors[name] && 'has-error']" :rows="rows" :value="value"></textarea>
        <label>{{ label }}<span v-if="required" class="text-danger">*</span></label>
        <span class="focus-border">
            <i></i>
        </span>
        <p :class="['message', errors && !!errors[name] && 'error', !errors[name] && information && 'infromation']"
            :title="errors[name] || information" v-if="(errors && !!errors[name]) || information">
            {{ errors && errors[name] ? errors[name] : information && information}}
        </p>
    </div>
</template>
<script src="@/controllers/componentHooks/inputs/textarea/index.js"></script>
<style scoped src="./Textarea.css">

</style>