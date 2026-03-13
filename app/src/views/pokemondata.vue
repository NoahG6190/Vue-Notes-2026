<template>
    <div>
        <h2>{{ pokemon.name }}</h2>
       <h2>{{ pokemon.types }}</h2>
       <img :src="pokemon.sprites.front_default" alt="Pokemon sprite" />
    </div>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
async function getPokemon(id){
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
 const data = await response.json()
 pokemon.value = data
}
onMounted(() => {
    getPokemon(route.params.id)
})
const pokemon=ref({})
</script>

<style  scoped>

</style>