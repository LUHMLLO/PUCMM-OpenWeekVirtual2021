<template>
  <div id="app" class="font-sans" :class="[theme.color.primary]">
    <router-view />
  </div>
</template>

<style>
#app {
  font-family: "Open Sans", sans-serif;
  -webkit-font-smoothing: antialiased !important;
  -moz-osx-font-smoothing: grayscale !important;
}
</style>
