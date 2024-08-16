<template>
    <div :class="['p-0 d-flex', col ? 'col-' + col : 'col-12', value && value.length > 0 ? 'active' : '']">
        <b-form-datepicker locale="es" size="lg" :id="'abi-'+name" :name="name" class="form-datepicker mb-2"
            :placeholder="label" v-on="$listeners" :max="max" :min="min" :value="value"
            :date-format-options="{ year: 'numeric', month: '2-digit', day: '2-digit' }" :disabled="disabled">
        </b-form-datepicker>
        <label class="label_datepicker">{{ label }}<span v-if="required" class="text-danger">*</span></label>
        <p :class="['message', errors && !!errors[name] && 'error', !errors[name] && information && 'infromation']"
            :title="errors[name] || information" v-if="(errors && !!errors[name]) || information">
            {{ errors && errors[name] ? errors[name] : information && information}}
        </p>
    </div>
</template>
<script src="@/controllers/componentHooks/inputs/date/index.js"></script>
<style src="./Date.css">
</style>