<template>
    <h1>Cards</h1>
    <div class="d-flex ga-1">
        <DsProjectCard title="Project" description="description text" max-width="45%"
            image="https://cdn.vuetifyjs.com/images/cards/docks.jpg"></DsProjectCard>
        <DsProjectCard orientation="horizontal" title="Project" description="description text"
            image="https://cdn.vuetifyjs.com/images/cards/docks.jpg"></DsProjectCard>
    </div>

</template>

<script setup lang="ts">
import DsProjectCard from "vuetify-design-system/components/DsProjectCard.vue"
</script>
