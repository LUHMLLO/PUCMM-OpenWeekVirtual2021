<template>
    <RoomsLayout>
        <router-link :to="$route.name+'/lobby'" class="p-absolute top left w-100 h-100"></router-link>      
    </RoomsLayout>
</template>

<script>
export default {
    name:'Exterior',
}
</script>