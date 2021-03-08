<template>
  <div id="navbar" class="navbar bg-white">
    <div class="navbar-content container p-y-16">
      <div class="navbar-section">
        <div class="width-250">
          <router-link to="/" class="image-wrapper">
            <img src="@/assets/logo.png" alt="logo" />
          </router-link>
        </div>
      </div>
      <ul class="navbar-section sm:d-none">
        <li class="p-16 dropdown-wrapper m-y-auto">
          <button class="font-md font-bold uppercase toggle p-0 border-none bg-transparent">conferencias</button>
          <div class="dropdown offset-l-16 mt-16 flex-column bg-white p-16 whitespace-nowrap depth-1-grey">
            <a href="#" class="font-bold uppercase flex-shrink-0 flex-grow-1 p-16 w-100 text-left">Campus de Santiago</a>
            <a href="#" class="font-bold uppercase flex-shrink-0 flex-grow-1 p-16 w-100 text-left">Campus de Santo Domingo</a>
          </div>
        </li>
        <li class="p-16 dropdown-wrapper m-y-auto">
          <button class="font-md font-bold uppercase toggle p-0 border-none bg-transparent">facultades</button>
          <div class="dropdown offset-l-16 mt-16 flex-column bg-white p-16 whitespace-nowrap depth-1-grey">
            <a href="#" class="font-bold uppercase flex-shrink-0 flex-grow-1 p-16 w-100 text-left">Ciencias Economicas y Administrativas</a>
            <a href="#" class="font-bold uppercase flex-shrink-0 flex-grow-1 p-16 w-100 text-left">Ciencias Sociales, Humanidades y Artes</a>
            <a href="#" class="font-bold uppercase flex-shrink-0 flex-grow-1 p-16 w-100 text-left">Ciencias e Ingenieria</a>
            <a href="#" class="font-bold uppercase flex-shrink-0 flex-grow-1 p-16 w-100 text-left">Ciencias de la Salud</a>
          </div>
        </li>
        <li class="p-16 dropdown-wrapper m-y-auto">
          <button class="font-md font-bold uppercase toggle p-0 border-none bg-transparent">programa</button>
          <div class="dropdown offset-l-16 mt-16 flex-column bg-white p-16 whitespace-nowrap depth-1-grey">
            <a href="#" class="font-bold uppercase flex-shrink-0 flex-grow-1 p-16 w-100 text-left">Campus de Santiago</a>
            <a href="#" class="font-bold uppercase flex-shrink-0 flex-grow-1 p-16 w-100 text-left">Campus de Santo Domingo</a>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>
