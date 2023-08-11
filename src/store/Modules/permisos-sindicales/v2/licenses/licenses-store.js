import {
    getLicense
} from '@/services/modules/permisos-sindicales/v2/licenses/service'

const state = () => ({
    license: {}
})

const mutations = {
    SET_LICENSE (state, data = {}) {
        state.license = data
    }
}

const actions = {
    async getLicenseAction ({ commit }, { id = 0 }) {
        const { result } = await getLicense(id)
        commit('SET_LICENSE', result)
    }
}

const getters = {
    getLicenseGetter: (state) => { return state.license }
}

export default {
    namespaced: true
    , state
    , getters
    , mutations
    , actions
}