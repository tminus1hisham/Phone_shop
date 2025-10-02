<script setup>
import { RouterView } from 'vue-router'
import Navbar from './components/Navbar.vue'; // import the NavBar
</script>


<template>
 <v-app>
   <Navbar/>
      <v-main>
        <RouterView />   
      </v-main>
 </v-app>
</template>