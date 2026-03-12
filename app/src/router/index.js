import { createRouter, createWebHistory } from 'vue-router'
import CookieClicker from '@/views/CookieClicker.vue'
import pokemoncard from '@/views/pokemoncard.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: CookieClicker,
    },
    {
      path: '/pkmn/:id',
      name: 'pokemon-detail',
      component: PokemonCard,
    },
  ],
})

export default router
