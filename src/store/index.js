import Vue from 'vue'
import Vuex from 'vuex'

import modCore from './modCore/index'
import modEditLetter from './modEditLetter/index'
import modRequest from './modRequest/index'
import modDemands from './modDemands/index'
import modApproval from './modApproval/index'
import modSettle from './modSettle/index'
import modRightPetition from './modRightPetition/index'


Vue.use(Vuex)

export default new Vuex.Store({
  modules: {
    modCore: modCore,
    modEditLetter: modEditLetter,
    modRequest: modRequest,
    modDemands: modDemands,
    modApproval: modApproval,
    modSettle: modSettle,
    modRightPetition: modRightPetition,
  }
})

