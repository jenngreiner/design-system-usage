<template>
    <h2 class="text-h4 mb-4">Cards</h2>
    <div class="d-flex flex-wrap ga-2">
        <DsProjectCard title="Project" description="description text" max-width="45%"
            image="https://cdn.vuetifyjs.com/images/cards/docks.jpg"></DsProjectCard>
        <DsProjectCard orientation="horizontal" title="Project" description="description text"
            image="https://cdn.vuetifyjs.com/images/cards/docks.jpg"></DsProjectCard>
    </div>

</template>

<script setup lang="ts">
import { DsProjectCard } from "vuetify-design-system"
</script>
