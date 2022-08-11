import {
    validate
} from '../../../services/auth/service'

const state = () => ({
    error: false
})

const mutations = {
    SET_ERROR (state, value = false) {
        state.error = value
    }
}
const actions = {
    async validate_session ({ commit }) {
        const { success, error } = await validate()
        if (error) {
            commit('SET_ERROR', true)
            return localStorage.setItem('is-valid', 'false')
        }
        if (success === false) {
            commit('SET_ERROR', true)
            return localStorage.setItem('is-valid', 'false')
        }
        return localStorage.setItem('is-valid', 'true')
    }
}

const getters = {
    get_error: (state) => {
        return state.error
    },
}

export default {
    namespaced: true,
    state,
    getters,
    mutations,
    actions,
}
