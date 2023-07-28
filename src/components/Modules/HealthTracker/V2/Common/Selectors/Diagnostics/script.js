import { defineComponent } from 'vue'
import { mapGetters, mapActions } from 'vuex'

export default defineComponent ({
    name: 'diagnostics'
    , data: () => ({
        processing_parents: false
        , processing_children: false
        , search_parent: ''
        , search_children: ''
        , parent: {}
        , children: {}
        , processing_search_parent: false
        , processing_search_children: false
    })
    , computed: {
        ...mapGetters('modOhAnalyst', [
            'getGroupsDiagnostics'
            , 'getDiagnostics'
        ])
    }
    , watch: {
        processing_search_parent (value) {
            if (!value) this.getData(this.search_parent)
        }
        , processing_search_children (value) {
            if (!value) this.getDataChildren(this.search_children, this.parent.id || 0)
        }
        , parent: {
            handler () {
                this.getDataChildren(this.search_children, this.parent.id || 0)
            }
            , deep: true
        }
        , children: {
            handler () {
                this.$emit('change:diagnostics', { parent: this.parent, children: this.children })
            }
            , deep: true
        }
    }
    , beforeMount () {
        this.getData()
    }
    , methods: {
        ...mapActions('modOhAnalyst', [
            'actGetGroupsDiagnostics'
            , 'actGetDiagnostics'
        ])
        , async getDataChildren (search = '', parent_id = 0) {
            if (parent_id === 0) return
            this.processing_children = true
            await this.actGetDiagnostics({ search, group: parent_id }).finally(() => this.processing_children = false)
        }
        , async getData (search = '') {
            this.processing_parents = true
            await this.actGetGroupsDiagnostics(search).finally(() => this.processing_parents = false)
        }
        , searchParent (value) {
            if (!value) return
            this.search_parent = value
            this.processing_search_parent = true
            setTimeout(() => {
                this.processing_search_parent = false
            }, 3000)
        }
        , searchChildren (value) {
            if (!value) return
            this.search_children = value
            this.processing_search_children = true
            setTimeout(() => {
                this.processing_search_children = false
            }, 3000)
        }
    }
})