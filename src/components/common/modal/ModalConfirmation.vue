<template>
    <!-- Modal -->
      <b-modal 
        :id="modalId" 
        hide-footer 
        centered
        no-close-on-backdrop
        body-class="col-12">
            <b-row class="mx-auto">
                <b-col
                    v-if="includeLoader && processing" 
                    cols="12" 
                    class="mx-auto">
                    <loader-version2 />
                </b-col>
                <b-col
                    v-else
                    cols="12" 
                    class="mx-auto d-flex flex-column align-items-center">
                    <slot name="body">
                    </slot>
                    <button 
                        class="button-v2 primary" 
                        @click.prevent="$emit('click:accepted')">
                        <slot name="buttonText">sa
                        </slot>
                    </button>
                </b-col>
            </b-row>
      </b-modal>
    <!-- end -->
</template>

<script> 
export default {
    name: 'ModalConfirmation',
    props: {
        includeLoader: Boolean,
        processing: Boolean,
        modalId: String
    }
}
</script>