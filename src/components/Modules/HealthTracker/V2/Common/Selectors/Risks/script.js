import { defineComponent } from 'vue'
import { mapGetters, mapActions } from 'vuex'
export default defineComponent ({
    name: 'risks'
    , data: () => ({
        processing: false
        , parent: {}
        , children: {}
    })
    , computed: {
        ...mapGetters('healthTrackerCommonSelectorRisks', [
            'getRisksGetter'
        ])
        , getChildren () {
            return this.parent.lists || []
        }
    }
    , watch: {
        children: {
            handler () {
                this.$emit('change:risks', { parent: this.parent, children: this.children })
            }
            , deep: true
        }
    }
    , beforeMount () {
        this.getData()
    }
    , methods: {
        ...mapActions('healthTrackerCommonSelectorRisks', [
            'getRisksAction'
        ])
        , async getData () {
            this.processing = true
            await this.getRisksAction().finally(() => this.processing = false)
        }
    }
})