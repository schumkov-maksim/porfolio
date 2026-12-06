<script setup lang="ts">
import { useStore } from "~/store/store";

const store = useStore();
</script>

<template>
  <ul class="social-links">
    <li v-for="item in store.socialLinks" :key="item.url">
      <NuxtLink :to="item.url" external>
        {{ item.name }} <span aria-hidden="true">↗</span>
      </NuxtLink>
    </li>
  </ul>
</template>

<style scoped>
.social-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.social-links a {
  display: flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 0.4rem;
  border-radius: 0.55rem;
  color: var(--accent);
  font-weight: 700;
}

.social-links a:hover {
  text-decoration: underline;
  text-underline-offset: 0.2em;
}
</style>
