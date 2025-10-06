<script setup>
import PokeCard from './PokeCard.vue'

const props = defineProps({
    pokemones: {
        type: Array,
        required: true
    }
})
</script>

<template>
     
  <v-container>
    <v-row class="my-4" align="stretch" dense>
      <v-col
        v-for="pokemon in pokemones"
        :key="pokemon.id"
        cols="12"  
        sm="6"     
        md="4"     
        lg="3"      
      >
        <PokeCard :pokemon="pokemon" />
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped></style>