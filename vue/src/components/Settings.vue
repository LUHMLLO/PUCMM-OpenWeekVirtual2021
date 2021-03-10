<template>
  <div class="p-fixed inset w-100 h-100 z-index-11 d-flex justify-center" v-if="settingsState">
    <div class="cursor-pointer p-fixed w-100 h-100 inset bg-black opacity-80 z-index-1" @click="toggleSettings" />

    <div class="container m-y-auto z-index-11">
      <div class="bg-white h-100 w-100 depth-6 p-50"></div>
    </div>
  </div>
</template>
