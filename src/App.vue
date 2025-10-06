<script setup>
import { ref, onMounted } from 'vue'
import PokeList from './components/PokeList.vue'

const pokemones = ref([
  {
    id: '1',
    name: 'Pikachu',
    type: 'Eléctrico',
    description: 'Cuando se enfada, este Pokémon descarga la energía que almacena en el interior de las bolsas de las mejillas.',
    image: 'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/025.png'
  },
  {
    id: '2',
    name: 'Kakuna',
    type: 'Bicho / Veneno',
    description: 'Aunque es casi incapaz de moverse, en caso de sentirse amenazado puede envenenar a los enemigos con su aguijón.',
    image: 'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/014.png'
  },
  {
    id: '3',
    name: 'Beedrill',
    type: 'Bicho / Veneno',
    description: 'Tiene tres aguijones venenosos, dos en las patas anteriores y uno en la parte baja del abdomen, con los que ataca a sus enemigos una y otra vez.',
    image: 'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/015.png'
  },
  {
    id: '4',
    name: 'Metapod',
    type: 'Bicho',
    description: 'Como en este estado solo puede endurecer su coraza, permanece inmóvil a la espera de evolucionar.',
    image: 'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/011.png'
  },
  {
    id: '5',
    name: 'Rattata',
    type: 'Normal',
    description: 'Es propenso a hincar los incisivos en cualquier cosa que se le ponga por delante. Si se ve alguno, seguramente haya cuarenta cerca.',
    image: 'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/019.png'
  },
  {
    id: '6',
    name: 'Snorlax',
    type: 'Normal',
    description: 'Este Pokémon es un glotón que lo único que hace aparte de comer es dormir. Puede ingerir hasta 400 kg de comida en un solo día.',
    image: 'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/143.png'
  },
  {
    id: '7',
    name: 'Eldegoss',
    type: 'Planta',
    description: 'Las semillas que tiene entre la pelusa son muy nutritivas. Arrastradas por el viento, devuelven la vitalidad a la flora y a otros Pokémon.',
    image: 'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/830.png'
  },
  {
    id: '8',
    name: 'Marill',
    type: 'Agua / Hada',
    description: 'Tiene un pelaje que repele el agua, por lo que está seco incluso después de bañarse.',
    image: 'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/183.png'
  }

])

onMounted(() => {
  console.log('Componente montado', 'Total pokemones: ', pokemones.value.length, 'ID pokemon: ', pokemones.value.map(p => p.id))
})
</script>

<template>

  <v-app class="app-bg">
    <v-main>
      <h1 style="background-color: #ed1b24; color: white;" class="text-h2 font-weight-bold text-center my-4 py-5 ">Lista de Pokemones</h1>
      <v-container>
        <PokeList :pokemones="pokemones" />
      </v-container>
    </v-main>
  </v-app>

</template>

<style scoped>
.app-bg {
  background-image: url('https://st2.depositphotos.com/7507618/12045/v/950/depositphotos_120454410-stock-illustration-pokeball-seamless-pattern.jpg');
  background-repeat: repeat;
  background-size: 200px 200px;
  background-position: top left;
  min-height: 100vh;
}



</style>
