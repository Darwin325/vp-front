import {
    getSetting,
    getCustomize
} from '../../../services/settings/service'

const state = () => ({
    setting: {
        load: true,
        value: null,
        national: null,
        international: null,
        many_key: false
    }
})

const mutations = {
    SET_DATA (state, { load = true,
        value = null,
        many_key = false,
        national = null,
        international = null })
    {
        state.setting = {
            load,
            value,
            national,
            international,
            many_key
        }
    }
}
const actions = {
    async getSettingOrCustomize({ commit }, key = 'No') {
        commit('SET_DATA', {})
        const values = {
            'No': getCustomize,
            'Nacional': getSetting,
            'Internacional': getSetting
        }
        if (values[key]) {
            if(key === 'No') {
                const { data: { days_without_tickets }} = await values[key]()
                return commit('SET_DATA', { load: false,
                    value: days_without_tickets
                })
            }

           const {
               data: {
                   national_tickets_days,
                   international_tickets_days
               }
           } = await values[key]()
            return commit('SET_DATA', { load: false,
                many_key: true,
                national: national_tickets_days,
                international: international_tickets_days
            })
        }
    }
}
const getters = {
    getterSetting: (state) => { return state.setting }
}

export default {
    namespaced: true,
    state,
    getters,
    mutations,
    actions,
}
