<template>
  <div id="ColorHueDiv" />
</template>

<style scoped>
#ColorHueDiv {
  object-fit: cover !important;
  width: 86.2% !important;
  height: 98.5% !important;

  position: absolute !important;
  margin: 0 0 0 auto !important;
  padding: 0 0 0 0 !important;
  top: 0.34vw !important;
  right: 7vw !important;
  bottom: 0 !important;
  left: 0 !important;

  transform: scale(1.17) !important;
  z-index: -1;
}

#ColorHueDiv {
  background: red !important;
  mask: url(#standcolorMask);
  -webkit-mask-box-image: url("") !important;
}
</style>
