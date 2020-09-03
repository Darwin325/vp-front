import Vue from 'vue'
import App from './App.vue'
import './registerServiceWorker'
import router from './router'
/*import store from './store'
import axios from 'axios'
import VueAxios from 'vue-axios'
import VueCurrencyFilter from 'vue-currency-filter'*/
//import VuePageTransition from 'vue-page-transition'

//bootstrap , IconsPlugin
import { BootstrapVue } from 'bootstrap-vue'
//Styles
import '@/assets/scss/app.scss'
//import 'bootstrap/dist/css/bootstrap.css'
//import 'bootstrap-vue/dist/bootstrap-vue.css'

//general css
//import '@/assets/css/general.css'

//fonts css
//import '@/assets/css/fonts.css'
//icons
//import '@/assets/css/icons-aux.css'
//import '@/assets/icomoon/style.css'

//load axios
//Vue.use(VueAxios, axios)

//transition efects to change view
//Vue.use(VuePageTransition)

// Install BootstrapVue
Vue.use(BootstrapVue)

// Optionally install the BootstrapVue icon components plugin
//Vue.use(IconsPlugin)

// Currency Pipe
/*Vue.use(VueCurrencyFilter, {
  symbol: '$',
  thousandsSeparator: '.',
  fractionCount: 0,
  fractionSeparator: ',',
  symbolPosition: 'front',
  symbolSpacing: true
})*/

//Vue.config.productionTip = false

new Vue({
  router,
  //store,
  render: h => h(App),
}).$mount('#app')
