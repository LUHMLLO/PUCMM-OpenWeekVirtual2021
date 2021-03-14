<template>
  <div class="fill-wrapper z-index-11">
    <svg
      id="Stand-color-layer"
      class="fill-wrapper"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
      viewBox="0 0 3840 2160"
    >
      <defs>
        <linearGradient id="Degradado_sin_nombre_12" x1="95.71" y1="672.16" x2="2888.71" y2="672.16" gradientUnits="userSpaceOnUse">
          <stop offset="0.47" stop-color="#ffea00" />
          <stop offset="0.6" stop-color="#f7dc00" />
          <stop offset="0.85" stop-color="#e2b800" />
          <stop offset="1" stop-color="#d4a000" />
        </linearGradient>
      </defs>
      <rect id="Fondo" class="cls-1 fill-wrapper" width="100%" height="100%" />
      <path
        id="TopGradiente"
        class="cls-2"
        d="M2802.28,485.75l-1383.11,2.82-1258,4.75c-34.62,1.87-65.47,5.25-65.47,15.25V707.7c0,6.87,10.41,11.52,21.87,15.18l130.13,39.69c26.56,0,55,0,83,.07L185.83,718.1c-12-4.6,16-5,45.88-5.53l2544-5c20.6.17,46,4,40,8L2626.35,833.8c-11.92,6.32-30.33,9.41-54.21,9.77H894.58l37.42,15H2509.78c82.88-.88,142.43-6.75,167.57-20l203-116.74c8.32-5.26,8.32-7.26,8.32-15.26v-197C2888.71,492.57,2839.94,486.69,2802.28,485.75Z"
      />
      <g id="Cuerpo">
        <path
          class="cls-3 fill-wrapper"
          d="M3558.71,755.57H3005.4c-105,1.62-160.69,11-230.69,53v.5c-70.26,34.81-97.55,67.5-212.86,67.5H1521.71v259.86H1058.29c-66.51,0-143.18-10.52-217.32-20.68-68.7-9.42-133.58-18.32-185.83-18.32H95.86v6H655.14c51.84,0,116.52,8.87,185,18.26,74.34,10.2,151.22,20.74,218.14,20.74h463.42v248H1071c-59.43,0-129.89,9-204.49,18.44-90.58,11.51-193.25,24.56-298.65,24.56h-472v6h472c105.78,0,208.65-13.08,299.41-24.61,74.4-9.46,144.68-18.39,203.73-18.39h450.71V1619l-77,68.79v30.82l1330,2-1481-2-11,8,1492,2v.07l40.94,23s59.06,30,185.06,30h581.06c9.94,0,29.75-2.34,36.94-8v-1009C3602.64,758.09,3581.62,756,3558.71,755.57Z"
        />
        <rect class="cls-3 fill-wrapper" x="815.71" y="1716.57" width="100%" height="0" />
      </g>
      <g id="TopRayas">
        <polygon class="cls-3 fill-wrapper"  
        points="2427.44 486.52 2328.42 708.45 2287.39 708.53 2386.4 486.6 2427.44 486.52" />
        <path
          class="cls-3 fill-wrapper"
          d="M2888.71,509.57v197c0,8,0,10-8.32,15.26l-203,116.74c-25.14,13.25-84.69,19.12-167.57,20h-62.2l-21.53-15h146.09c23.88-.36,42.29-3.45,54.21-9.77l189.36-118.23c6-4-19.4-7.83-40-8l-432.27.85,99-221.93,359.82-.74C2839.94,486.69,2888.71,492.57,2888.71,509.57Z"
        />
      </g>
    </svg>
  </div>
</template>

<style>
.cls-1 {
  fill: red;
}
.cls-2 {
  fill: url(#Degradado_sin_nombre_12);
}
.cls-3 {
  fill: blue;
}
.fill-wrapper {
  position: absolute !important;
  top: 0 !important;
  right: 0 !important;
  bottom: 0 !important;
  left: 0 !important;
  width: 100% !important;
  height: 100% !important;
  margin: auto !important;
  overflow: hidden;
  object-fit: cover !important;
}
</style>
