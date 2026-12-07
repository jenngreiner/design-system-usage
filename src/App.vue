<template>
  <v-app>
    <!-- Top App Bar -->
    <v-app-bar>
      <template #prepend>
        <v-app-bar-nav-icon aria-label="Toggle navigation" @click="drawer = !drawer"></v-app-bar-nav-icon>
      </template>

      <v-app-bar-title>{{ xs ? 'Usage Guide' : 'Design System Usage Guide' }}</v-app-bar-title>

      <v-spacer></v-spacer>

      <!-- On phones the family dropdown moves into the drawer to leave room for the title. -->
      <DsThemeSwitcher class="mr-3" :show-family="!xs" />
    </v-app-bar>

    <!-- Left Navigation Drawer: pinned open on desktop, slides over the page on small screens. -->
    <v-navigation-drawer v-model="drawer" :permanent="mdAndUp" :temporary="!mdAndUp" width="220">
      <v-list nav density="compact">
        <v-list-item v-for="item in navItems" :key="item.target" :title="item.title" :prepend-icon="item.icon"
          @click="scrollToSection(item.target)"></v-list-item>
      </v-list>

      <template v-if="xs" #append>
        <div class="pa-3">
          <DsThemeSwitcher :show-mode="false" family-width="100%" />
        </div>
      </template>
    </v-navigation-drawer>

    <!-- Main Page Content -->
    <v-main>
      <div class="content">
        <section id="alerts">
          <AlertContainer />
        </section>

        <section id="buttons">
          <ButtonContainer />
        </section>

        <section id="colors">
          <ColorGuide />
        </section>

        <section id="cards">
          <CardContainer />
        </section>
      </div>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useDisplay } from 'vuetify'
import AlertContainer from './containers/AlertContainer.vue'
import ButtonContainer from './containers/ButtonContainer.vue'
import ColorGuide from './containers/ColorGuide.vue'
import CardContainer from './containers/CardContainer.vue'

const { mdAndUp, xs } = useDisplay()

// Open by default on desktop, closed on small screens.
const drawer = ref(mdAndUp.value)
watch(mdAndUp, wide => { drawer.value = wide })

const navItems = [
  { title: 'Alerts', icon: 'mdi-alert', target: 'alerts' },
  { title: 'Buttons', icon: 'mdi-gesture-tap-button', target: 'buttons' },
  { title: 'Colors', icon: 'mdi-palette', target: 'colors' },
  { title: 'Cards', icon: 'mdi-card-outline', target: 'cards' },
]

const scrollToSection = (id: string) => {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
  // On small screens the drawer covers the page, so close it after picking a section.
  if (!mdAndUp.value) drawer.value = false
}
</script>

<style scoped>
.content {
  padding: 1rem;
}

section {
  margin-bottom: 3rem;
  /* Stop below the fixed app bar when the drawer scrolls to a section. */
  scroll-margin-top: 80px;
}
</style>
