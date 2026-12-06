<script setup lang="ts">
import { useStore } from "~/store/store";

const store = useStore();
</script>

<template>
  <nav aria-label="Hauptnavigation">
    <ul class="site-nav">
      <li v-for="item in store.menu" :key="item.url">
        <NuxtLink :to="item.url" class="nav-link" exact-active-class="nav-link-active">
          {{ item.title }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>
