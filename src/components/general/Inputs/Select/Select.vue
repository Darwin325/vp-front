<template>
  <div
    :class="[
      'p-0',
      col ? 'col-' + col : 'col-12',
      'abi-multiselect',
      selected && (selected.length > 0 || typeof selected === 'object')
        ? 'active'
        : '',
    ]"
  >
    <multiselect
      v-model="selected"
      tag-placeholder="Add this as new tag"
      placeholder=""
      label="name"
      track-by="id"
      :options="options"
      :multiple="multiple"
      :taggable="multiple"
      :disabled="disabled"
      @tag="addTag"
      v-on="$listeners"
      @select="onSelect"
      @remove="onRemove"
    >
    </multiselect>
    <label class="typo__label"
      >{{ label }}<span v-if="required" class="text-danger">*</span></label
    >
    <p
      :class="[
        'message',
        errors && !!errors[name] && 'error',
        !errors[name] && information && 'infromation',
      ]"
      :title="errors[name] || information"
      v-if="(errors && !!errors[name]) || information"
    >
      {{ errors && errors[name] ? errors[name] : information && information }}
    </p>
  </div>
</template>
<script src="@/controllers/componentHooks/inputs/select/index.js"></script>
<style src="./Select.css"></style>
