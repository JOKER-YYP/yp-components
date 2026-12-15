import Vue from 'vue'
import YpUI from 'yp-ui'
import 'yp-ui/dist/index.css'
import App from './App.vue'

Vue.use(YpUI)

new Vue({
  render: (h) => h(App),
}).$mount('#app')
