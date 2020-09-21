import Vue from 'vue'
import App from './App.vue'
import './registerServiceWorker'
import router from './router'
import VCalendar from 'v-calendar';
/*import store from './store'
import axios from 'axios'
import VueAxios from 'vue-axios'
import VueCurrencyFilter from 'vue-currency-filter'*/
//import VuePageTransition from 'vue-page-transition'

//bootstrap , IconsPlugin
import { BootstrapVue } from 'bootstrap-vue'

//Datatable
import { VuejsDatatableFactory } from 'vuejs-datatable';

//Styles
import '@/assets/scss/app.scss'

//load axios
//Vue.use(VueAxios, axios)

// Install BootstrapVue
Vue.use(BootstrapVue)

//Use Datatable
Vue.use(VuejsDatatableFactory);

// Use V-Calendar
Vue.use(VCalendar, {
  componentPrefix: 'vc'  // Use <vc-calendar /> instead of <v-calendar />
  // ...other defaults
});

new Vue({
  router,
  //store,
  render: h => h(App),
}).$mount('#app')
