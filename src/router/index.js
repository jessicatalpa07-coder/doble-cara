import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import MonView from '../views/MonView.vue'

export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'inici', component: HomeView },
    // La mateixa vista serveix per als dos móns: només canvia la variant.
    { path: '/blava', name: 'blava', component: MonView, props: { variant: 'blanca' } },
    { path: '/vermella', name: 'vermella', component: MonView, props: { variant: 'negra' } },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})