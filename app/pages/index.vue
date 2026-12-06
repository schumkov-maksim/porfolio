<script setup lang="ts">
import Profile from "~/components/Aside.vue";
import Beruf from "~/components/Beruf/Beruf.vue";
import Study from "~/components/Beruf/Study.vue";

useSeoMeta({
  title: "Maksim Shumkov · Frontend-Portfolio",
  description: "Profil, Berufsweg und Ausbildung von Maksim Shumkov, Frontend Developer mit Schwerpunkt auf Vue, Nuxt und TYPO3.",
});
</script>

<template>
  <div class="home">
    <Profile />
    <div class="career-column">
      <section id="berufsweg" aria-labelledby="career-heading">
        <header class="section-header">
          <h2 id="career-heading">Berufsweg</h2>
        </header>
        <Beruf />
      </section>

      <section id="ausbildung" aria-labelledby="education-heading">
        <header class="section-header">
          <h2 id="education-heading">Ausbildung</h2>
        </header>
        <Study />
      </section>
    </div>
  </div>
</template>

<style scoped>
.home {
  display: grid;
  align-items: start;
  gap: clamp(2rem, 4vw, 3rem);
}

.career-column {
  display: grid;
  min-width: 0;
  gap: clamp(2rem, 4vw, 3rem);
}

.career-column > section {
  min-width: 0;
  container-type: inline-size;
}

@media (min-width: 55rem) {
  .home {
    grid-template-columns: minmax(17rem, 0.9fr) minmax(0, 2.4fr);
    column-gap: clamp(1.25rem, 3vw, 2.5rem);
  }
}
</style>
