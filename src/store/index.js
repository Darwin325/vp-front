import Vue from 'vue'
import Vuex from 'vuex'

import modCore from './modCore/index'
import modEditLetter from './modEditLetter/index'


Vue.use(Vuex)

export default new Vuex.Store({
  modules: {
    modCore: modCore,
    modEditLetter: modEditLetter,
  }
})
