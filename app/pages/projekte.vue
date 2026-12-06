<script setup lang="ts">
import Portfolio from "~/components/Info/Portfolio.vue";
import { useStore } from "~/store/store";

const store = useStore();

useSeoMeta({
  title: "Projekte · Maksim Shumkov",
  description: "Frontend-Projekte von Maksim Shumkov, darunter Website-Templates für TYPO3 und WordPress sowie eine Quiz-App mit React.",
});
</script>

<template>
  <div>
    <header class="page-lead">
      <h1>Projekte</h1>
      <p>Website-Templates, öffentliche Websites und Webanwendungen aus meiner Frontend-Arbeit.</p>
    </header>

    <Portfolio :projects="store.portfolio" />
  </div>
</template>
