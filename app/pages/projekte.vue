<script setup lang="ts">
import Portfolio from "~/components/Info/Portfolio.vue";
import { useStore } from "~/store/store";

const store = useStore();

useSeoMeta({
  title: "Projekte · Maksim Shumkov",
  description: "Frontend-Projekte von Maksim Shumkov: ein Kanban-Board mit Nuxt, eine Quiz-App mit React und ein Website-Template für Carsharing.",
});
</script>

<template>
  <div>
    <header class="page-lead">
      <h1>Projekte</h1>
      <p>Ein Kanban-Board, eine Quiz-App und ein Website-Template für Carsharing.</p>
    </header>

    <Portfolio :projects="store.portfolio" />
  </div>
</template>
