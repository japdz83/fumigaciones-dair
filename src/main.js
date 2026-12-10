import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import './style.css'
import App from './App.vue'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

// import { createApp } from 'vue'
// import router from './router'
// import { createPinia } from 'pinia'
// import './style.css'
// import App from './App.vue'


// app.use(createPinia())
// app.use(router)

// createApp(App).mount('#app')