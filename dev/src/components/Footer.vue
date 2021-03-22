<template>
  <div id="footer" class="p-y-50 border-t" :class="[theme.color.accent]">
    <div class="container d-flex flex-column pb-50">
      <div class="row">
        <a
          href="https://www.facebook.com/pucmm/"
          class="width-50 height-50 sm:width-32 sm:height-32 d-flex justify-center content-center round-6 m-x-8"
          :class="[theme.background.accent]"
        >
          <i class="uil-facebook font-xl sm:font-sm icon m-auto color-baby-powder"></i>
        </a>
        <a
          href="https://twitter.com/pucmm"
          class="width-50 height-50 sm:width-32 sm:height-32 d-flex justify-center content-center round-6 m-x-8"
          :class="[theme.background.accent]"
        >
          <i class="uil-twitter font-xl sm:font-sm icon m-auto color-baby-powder"></i>
        </a>
        <a
          href="https://www.instagram.com/pucmm"
          class="width-50 height-50 sm:width-32 sm:height-32 d-flex justify-center content-center round-6 m-x-8"
          :class="[theme.background.accent]"
        >
          <i class="uil-instagram-alt font-xl sm:font-sm icon m-auto color-baby-powder"></i>
        </a>
        <a
          href="https://www.youtube.com/user/PucmmTV"
          class="width-50 height-50 sm:width-32 sm:height-32 d-flex justify-center content-center round-6 m-x-8"
          :class="[theme.background.accent]"
        >
          <i class="uil-youtube font-xl sm:font-sm icon m-auto color-baby-powder"></i>
        </a>
        <a
          href="https://do.linkedin.com/school/pontificia-universidad-catolica-madre-y-maestra/"
          class="width-50 height-50 sm:width-32 sm:height-32 d-flex justify-center content-center round-6 m-x-8"
          :class="[theme.background.accent]"
        >
          <i class="uil-linkedin font-xl sm:font-sm icon m-auto color-baby-powder"></i>
        </a>
      </div>
      <small class="m-auto pt-50" :class="[theme.color.primary]">@2010 - 2021</small>
    </div>
  </div>
</template>
