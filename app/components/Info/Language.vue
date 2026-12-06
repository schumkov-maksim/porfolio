<script setup lang="ts">
import { useStore } from "~/store/store";

const store = useStore();
</script>

<template>
  <section aria-labelledby="languages">
    <h2 id="languages" class="profile-heading">Sprachen</h2>
    <dl class="language-list">
      <div v-for="(value, key) in store.language" :key="key">
        <dt>{{ key }}</dt>
        <dd>{{ value }} %</dd>
      </div>
    </dl>
  </section>
</template>

<style scoped>
.language-list {
  display: grid;
  gap: 0.35rem;
  color: var(--muted);
  font-size: 0.95rem;
}

.language-list > div {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
}

.language-list dd {
  font-variant-numeric: tabular-nums;
}
</style>
