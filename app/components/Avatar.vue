<script setup lang="ts">
import { useStore } from "~/store/store";

const store = useStore();
</script>

<template>
  <div class="profile-person">
    <NuxtImg
      src="/img/cat.jpg"
      width="144"
      height="144"
      fit="cover"
      alt=""
    />
    <div>
      <p class="person-name">Maksim Shumkov</p>
      <p>Frontend Developer</p>
      <p>{{ store.info.Standort }}</p>
    </div>
  </div>
</template>

<style scoped>
.profile-person {
  display: grid;
  justify-items: center;
  text-align: center;
  gap: 0.9rem;
  color: var(--muted);
}

.profile-person img {
  max-width: 100%;
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 1rem;
}

.person-name {
  margin-bottom: 0.25rem;
  color: var(--ink);
  font-size: 1.2rem;
  font-weight: 730;
  line-height: 1.2;
}
</style>
