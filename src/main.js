import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

// importar vuetify y estilos
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

// crear la instancia de vuetify
const vuetify = createVuetify({
  components,
  directives,
})

// crear y montar la app con vuetify
const app = createApp(App)
app.use(vuetify)
app.mount('#app')