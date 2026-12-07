<template>
    <h1>Color Guide</h1>
    <div class="d-flex ga-1">
        <ColorCard v-for="c in colors" :key="c.key" :color="c.key" :name="c.name"
            :token="`themeFamilies.${family}.${mode}.${c.key}`" :value="palette[c.key]"
            :themeVar="`--v-theme-${c.key}`"></ColorCard>
    </div>
</template>

<script setup lang="ts">
import ColorCard from '../components/ColorCard.vue';
import { computed } from 'vue';
import { themeFamilies, useThemePreference, type ThemePalette } from 'vuetify-design-system';

defineProps<{ msg: string }>()

const colors: { key: keyof ThemePalette; name: string }[] = [
    { key: 'primary', name: 'Primary' },
    { key: 'accent', name: 'Accent' },
    { key: 'dark', name: 'Dark' },
    { key: 'light', name: 'Light' },
    { key: 'background', name: 'Background' },
]

const { family, mode } = useThemePreference();
const palette = computed(() => themeFamilies[family.value][mode.value]);
</script>

<style scoped></style>
