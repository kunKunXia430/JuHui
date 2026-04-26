import { createApp } from 'vue'
import App from './App.vue'
import './style.css'
import pinia from './src/store/index.ts'
import router from './src/router/index.ts'

const app = createApp(App)

app.use(pinia)
app.use(router)

app.mount('#app')
