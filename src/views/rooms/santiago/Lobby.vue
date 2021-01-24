<template>
    <RoomsLayout>

        <router-link to="/santiago/auditorio-1" class="bg-red p-absolute top left vw-margin-top-12 vw-margin-left-34 vw-9 vh-15 z-index-12">
            <div class="h-100 w-100 text-align-center d-flex flex-center">
                <span class="margin-auto">Auditorio1</span>
            </div>
        </router-link>

        <router-link to="/santiago/auditorio-2" class="padding-25 bg-red p-absolute top right vw-margin-top-12 vw-margin-right-34 vw-9 vh-15 z-index-12">
            <div class="h-100 w-100 text-align-center d-flex flex-center">
                <span class="margin-auto">Auditorio2</span>
            </div>
        </router-link>

        <router-link to="/santiago/facultades" class="padding-25 bg-red p-absolute top left vw-margin-top-29 vw-margin-left-34 vw-9 vh-15 z-index-12">
            <div class="h-100 w-100 text-align-center d-flex flex-center">
                <span class="margin-auto">Facultades</span>
            </div>
        </router-link>
        <router-link to="/santiago/exhibicion-2" class="padding-25 bg-red p-absolute top right vw-margin-top-29 vw-margin-right-34 vw-9 vh-15 z-index-12">
            <div class="h-100 w-100 text-align-center d-flex flex-center">
                <span class="margin-auto">Exhibicion</span>
            </div>
        </router-link>

    </RoomsLayout>
</template>

<script>
export default {
    name:'Lobby',
}
</script>