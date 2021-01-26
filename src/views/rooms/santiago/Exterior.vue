<template>
    <RoomsLayout>
        <router-link :to="$route.name+'/lobby'" class="p-absolute top left w-100 h-100 bg-transparent"></router-link>

        
        <div class="overflow-hidden p-absolute top left vw-margin-top-21 vw-margin-left-2 vw-21 wh-10 z-index-12">
            <div class="image-wrapper">
                <img src="../../../assets/banners/CYMxatdUEAAx0rU.jpg" alt="">
            </div>
        </div>
        <div class="overflow-hidden p-absolute top right vw-margin-top-21 vw-margin-right-2 vw-21 wh-10 z-index-12">
            <div class="image-wrapper">
                <img src="../../../assets/banners/Screenshot 2021-01-25 203302.png" alt="">
            </div>
        </div>

    </RoomsLayout>
</template>

<script>
export default {
    name:'Exterior',
}
</script>