import {
    getLicense
} from '@/services/modules/permisos-sindicales/v2/licenses/service'

const state = () => ({
    license: {}
    , processing_license: true
})

const mutations = {
    SET_LICENSE (state, data = {}) {
        state.license = data
    }
    , SET_PROCESSING_LICENSE (state, value = true) {
        state.processing_license = value
    }
}

const actions = {
    async getLicenseAction ({ commit }, { id = 0 }) {
        commit('SET_PROCESSING_LICENSE', true)
        const { result } = await getLicense(id).finally(() => commit('SET_PROCESSING_LICENSE', false))
        commit('SET_LICENSE', result)
    }
}

const getters = {
    getLicenseGetter: (state) => state.license
    , getProcessingLicense: (state) => state.processing_license
}

export default {
    namespaced: true
    , state
    , getters
    , mutations
    , actions
}