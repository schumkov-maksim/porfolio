<script setup lang="ts">
import { useStore } from "~/store/store";

// Brand icons from SVG Logos by Gil Barbara (CC0), https://github.com/gilbarbara/logos.

const store = useStore();
const { app: { baseURL } } = useRuntimeConfig();
</script>

<template>
  <section aria-labelledby="skills">
    <h2 id="skills" class="profile-heading">Technologien</h2>
    <ul class="skill-list">
      <li v-for="skill in store.skills" :key="skill.icon">
        <img :src="`${baseURL}icons/technologies/${skill.icon}.svg`" width="18" height="18" alt="" />
        {{ skill.name }}
      </li>
    </ul>
  </section>
</template>

<style scoped>
.skill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.skill-list li {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.55rem;
  border: 1px solid var(--line);
  border-radius: 0.45rem;
  background: var(--surface);
  color: var(--ink);
  font-size: 0.85rem;
  font-weight: 620;
}

.skill-list img {
  flex: none;
  object-fit: contain;
}
</style>
