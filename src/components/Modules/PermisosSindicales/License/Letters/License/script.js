import { defineComponent } from 'vue'

export default defineComponent ({
    name: 'license'
    , props: { id: Number }
    , computed: {
        headerImg () {
            return this.backendPath.concat('/storage/petitioner_templates/header_1.png')
        }
    }
})