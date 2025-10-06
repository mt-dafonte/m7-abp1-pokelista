<script setup>

const props = defineProps({
  pokemon: {
    type: Object,
    required: true
  }
})

</script>

<template>
 
  <v-card class="mx-auto my-2 d-flex flex-column bg-white" max-width="344" hover variant="outlined" height="100%" >
    <v-img :src="pokemon.image" :alt="pokemon.name" height="200" />
    <v-card-title>{{ pokemon.name }}</v-card-title>
    <v-card-subtitle>Tipo: {{ pokemon.type }}</v-card-subtitle>
    <v-card-text class="flex-grow-1">Descripción: {{ pokemon.description }}</v-card-text>
  </v-card>

</template>

<style scoped></style>
