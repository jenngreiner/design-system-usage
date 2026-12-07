<template>
    <v-card :color="color" class="flex-1-1 text-break" min-width="220">
        <v-card-title>{{ name }}</v-card-title>
        <v-card-text>Token: {{ token }}</v-card-text>
        <v-card-text>Value: {{ value }}</v-card-text>
        <v-card-text>Theme Var: {{ themeVar }}</v-card-text>
        <v-card-text v-if="color" class="pt-0">
            <DsContrastBadge :color="color" size="small" />
        </v-card-text>
    </v-card>
</template>
<script lang="ts" setup>
defineProps({
    color: String,
    name: String,
    token: String,
    value: String,
    themeVar: String,
})
</script>
