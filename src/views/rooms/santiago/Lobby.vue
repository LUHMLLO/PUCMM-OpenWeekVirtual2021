<template>
    <RoomsLayout>
         
        <router-link to="conferencias" class="overflow-hidden p-absolute top left vw-margin-top-24 vw-margin-left-4 vw-21 wh-10 z-index-12">
            <div class="h-100 w-100 text-align-center d-flex flex-center bg-red">
                <span class="margin-auto">conferencias</span>
            </div>
        </router-link>
 

        <router-link to="eventos" class="overflow-hidden p-absolute top left vw-margin-top-24 vw-margin-left-37 vw-21 wh-10 z-index-12">
            <div class="h-100 w-100 text-align-center d-flex flex-center bg-red">
                <span class="margin-auto">Eventos</span>
            </div>
        </router-link>
        
        <router-link to="facultades" class="overflow-hidden p-absolute top right vw-margin-top-24 vw-margin-right-4 vw-21 wh-10 z-index-12">
            <div class="h-100 w-100 text-align-center d-flex flex-center bg-red">
                <span class="margin-auto">Facultades</span>
            </div>
        </router-link>

    </RoomsLayout>
</template>

<script>
export default {
    name:'Lobby',
}
</script>