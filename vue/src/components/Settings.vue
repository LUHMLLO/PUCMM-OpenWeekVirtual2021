<template>
  <div class="p-fixed inset w-100 h-100 z-index-11 d-flex justify-center" v-if="settingsState">
    <div class="cursor-pointer p-fixed w-100 h-100 inset bg-black opacity-80 z-index-1" @click="toggleSettings" />
    <div class="container m-y-auto z-index-11">
      <div class="h-100 w-100 depth-6 p-50 d-flex flex-column" :class="[theme.background.primary]">
        <i class="cursor-pointer uil-multiply mt-0 mr-0 ml-auto font-xl" :class="[theme.color.primary]" @click="toggleSettings" />
        <h5 class="font-lg uppercase mb-0" :class="[theme.color.primary]">Modelo de Stand Activo</h5>

        <div class="row offset-x-16">
          <div class="col-4">
            <div class="depth-1 w-100 h-100">
              <div class="w-100 height-100">
                <div class="image-wrapper h-100">
                  <img src="@/assets/stands/expocibao/stand.jpg" class="w-100 h-100" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <h5 class="font-lg uppercase mb-0" :class="[theme.color.primary]">Modelos</h5>
        <div class="row offset-x-16">
          <div class="col-4" v-for="model in standModels" :key="model.index">
            <div class="depth-1 w-100 h-100">
              <div class="w-100 height-100">
                <div class="image-wrapper h-100">
                  <img :src="require('../assets/stands/pucmm/stand-' + model + '.png')" class="w-100 h-100" />
                </div>
              </div>
            </div>
          </div>
          <div class="col-4">
            <div class="depth-1 w-100 h-100">
              <div class="w-100 height-100">
                <div class="image-wrapper h-100">
                  <img :src="require('@/assets/stands/expocibao/stand.jpg')" class="w-100 h-100" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      standModels: [1, 2, 3, 4, 5, 6]
    };
  }
};
</script>
