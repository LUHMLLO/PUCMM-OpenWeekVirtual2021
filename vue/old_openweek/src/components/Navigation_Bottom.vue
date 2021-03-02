<template>
  <div id="bottom_navigation" class="w-100 p-fixed bottom left">
    <div class="w-100 m-x-auto overflow-hidden d-flex content-center justify-evenly depth-6" :class="[theme.secondary_background]">
      
        <router-link to="/calendario" class="p-x-0 p-y-16 d-inline-flex text-center align-center">
            <small class="font-sm font-bold uppercase">Calendario</small>
        </router-link>
        <router-link to="/conferencias" class="p-x-0 p-y-16 d-inline-flex text-center align-center">
            <small class="font-sm font-bold uppercase">Conferencias</small>
        </router-link>
        <router-link to="/eventos" class="p-x-0 p-y-16 d-inline-flex text-center align-center">
            <small class="font-sm font-bold uppercase">Eventos</small>
        </router-link>
        <router-link to="/facultades" class="p-x-0 p-y-16 d-inline-flex text-center align-center">
            <small class="font-sm font-bold uppercase">Facultades</small>
        </router-link>
    </div>
  </div>
</template>
