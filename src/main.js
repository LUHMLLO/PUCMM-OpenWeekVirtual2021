import Vue from 'vue'
import App from './App.vue'
import './registerServiceWorker'
import router from './router/router'
import store from './store'
import VueApollo from 'vue-apollo'
import apolloClient from "./graphql/apollo";
import "./theme";


import './components/export'
import './layouts/export'


Vue.use(VueApollo)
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
