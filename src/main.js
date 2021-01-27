import Vue from 'vue'
import App from './App.vue'
import './registerServiceWorker'
import router from './router/router'
import store from './store'

import './components/export'
import './layouts/export'

import axios from "axios";
Vue.prototype.$axios = axios


import VueApollo from 'vue-apollo'
Vue.use(VueApollo)
import apolloClient from "./graphql/apollo";
const apolloProvider = new VueApollo({
  defaultClient: apolloClient,
})


Vue.config.productionTip = false
new Vue({
  router,
  store,
  apolloProvider,
  render: h => h(App)
}).$mount('#app')
