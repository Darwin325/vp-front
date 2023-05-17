import {
    getTypeAbsenteeismService
    ,getAbsenceSenderService
    ,getEmployeesService
} from '@/services/health-tracker/absenteeism/V2/information-management/graphics/service'

const state = () => ({
    typesAbsenteeism: []
    ,absenceSenders: []
    ,typesAbsenteeismEmployees: []
})

const mutations = {
    SET_TYPE_ABSENTEEISM (state, typesAbsenteeism)
    {
        state.typesAbsenteeism = typesAbsenteeism
    }
    ,SET_ABSENCE_SENDER (state, absenceSenders)
    {
        state.absenceSenders = absenceSenders
    }
    ,SET_TYPE_ABSENTEEISM_EMPLOYEES (state, employees)
    {
        state.typesAbsenteeismEmployees = employees
    }
}

const actions = {
    async getTypeAbsenteeismStore ({ commit }, data = {})
    {
        const { result } = await getTypeAbsenteeismService(data)
        commit('SET_TYPE_ABSENTEEISM', result)
    }
    ,async getAbsenceSenderStore ({ commit }, data = {})
    {
        const { result } = await getAbsenceSenderService(data)
        commit('SET_ABSENCE_SENDER', result)
    }
    ,async getEmployeesStore ({ commit }, { data = {}, type = ''})
    {
       const values = {
           'type-of-absenteeism' : 'SET_TYPE_ABSENTEEISM_EMPLOYEES'
       }
       if (
           values[type]
       ) {
            data.type = type
            const { result } = await getEmployeesService(data)
            commit(values[type], result)
       }
    }
}
const getters = {
    getTypesAbsenteeism : (state) => { return state.typesAbsenteeism }
    ,getAbsenceSenders : (state) => { return state.absenceSenders }
    ,getTypesAbsenteeismEmployees : (state) => { return state.typesAbsenteeismEmployees }
}

export default {
    namespaced: true,
    state,
    getters,
    mutations,
    actions
}