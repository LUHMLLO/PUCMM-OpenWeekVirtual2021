<template>
    <RoomsLayout>

        <div class="padding-25 bg-red p-absolute top left vw-margin-top-23 vw-margin-left-5 vw-21 vh-15 z-index-12"></div>

        <div class="padding-25 bg-red p-absolute top right vw-margin-top-24 vw-margin-right-6 vw-20 vh-15 z-index-12"></div>

        <router-link :to="$route.name+'/lobby'" class="padding-25 bg-red p-absolute bottom right vw-margin-right-15 vw-7 vh-20 z-index-12"></router-link>

    </RoomsLayout>
</template>

<script>
export default {
    name:'Exterior',
}
</script>