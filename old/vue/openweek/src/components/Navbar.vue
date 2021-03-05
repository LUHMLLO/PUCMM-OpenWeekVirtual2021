<template>
  <div class="navbar" :class="[theme.padding.py]">
    <div class="navbar-content container">
      <div class="navbar-section">
        <router-link :to="'/inicio/' + this.$route.params.city" class="width-250">
          <div class="image-wrapper">
            <img src="@/assets/logos/logo.png" alt="" />
          </div>
        </router-link>
      </div>
      <div class="navbar-section">
        <router-link :to="'/inicio/' + this.$route.params.city" :class="[theme.font.link]"> Inicio </router-link>
        <router-link :to="this.$route.params.city + '/conferencias'" :class="[theme.font.link]"> Conferencias </router-link>
        <router-link to="/" :class="[theme.font.link]"> Facultades </router-link>
        <router-link to="/" :class="[theme.font.link]"> Programa </router-link>
        <router-link to="/" :class="[theme.font.link]"> Vida Estudiantil </router-link>
      </div>
    </div>
  </div>
</template>
