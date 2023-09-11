import { defineComponent } from 'vue'

export default defineComponent ({
    name: 'createCharacterization'
    , props: {
        id: Number
    }
    , components : {
        risksSelector: () => import('@/components/Modules/HealthTracker/V2/Common/Selectors/Risks/Risks.vue')
        , diagnosticsSelector: () => import('@/components/Modules/HealthTracker/V2/Common/Selectors/Diagnostics/Diagnostics.vue')
    }
    , data: () => ({
        processing: false
        , send: {
            // employee: this.id
             diagnostic: 0
            , risk: 0
            , is_it_investigated: false
        }
        , file: {
            name: ''
            , size: ''
        }
        , selected_investigation: null
    })
    , computed: {
        optionsInInvestigation () {
            return [
                {
                    name: 'Si'
                    , value: true
                }
                , {
                    name: 'No'
                    , value: false
                }
            ]
        }
        , showIsInvestigation () {
            return this.selected_investigation ? (this.selected_investigation.value) : false
        }
        , detailsFile () {
            return (this.file.name !== '' && this.file.size !== '')
        }
    }
    , methods: {
        setDiagnostics ({ children: { id } }) {
            this.send.diagnostic = id
        }
        , setRisks ({ children: { id } }) {
            this.send.risk = id
        }
        , fileChange() {
            const pdf = document.querySelector('#pdf')
            this.file.name = pdf.files[0].name
            this.file.size = this.getFileSize(pdf.files[0].size)
        }
    }
})