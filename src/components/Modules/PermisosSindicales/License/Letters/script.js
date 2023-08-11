import { defineComponent } from 'vue'
export default defineComponent ({
    name: 'letter'
    , components: {
        // approval: () => import('../Letters/Approval/Approval.vue')
         license: () => import('../Letters/License/License.vue')
    }
    , computed: {
        downloadLicense () {
            return this.backendPath.concat(`/v2/licenses/${this.id}/download-in-pdf`)
        }
        , downloadApproval () {
            return this.backendPath.concat(`/v2/licenses/${this.id}/download-approval-in-pdf`)
        }
        , id () {
            return Number( this.$route.params.id || 0)
        }
        , htmlObject () {
            return (path) => {
                return `<object data="${path}"
                                type="application/pdf"
                                class="object" >
                             <embed src="${path}"
                                    type="application/pdf"
                                    class="object"/> 
                        </object>`
            }
        }
    }
})