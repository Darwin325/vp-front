import { defineComponent } from 'vue'

export default defineComponent ({
    name: 'Traceability'
    , props: {
        createdAt: {
            type: String
            , required: false
            , default:  '< No date >'
        }
        , name: {
            type: String
            , required: false
            , default: '< Solicitante >'
        }
    }
    , beforeMount() {
        console.log('todo esta ok')
    }
})