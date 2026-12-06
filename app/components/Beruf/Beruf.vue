<script setup lang="ts">
import { useStore } from "~/store/store_beruf";

const { beruf } = useStore();
</script>

<template>
  <ol class="cv-list">
    <li v-for="item in beruf" :key="item.id" class="cv-entry">
      <p class="cv-date">{{ item.date }}</p>
      <div class="cv-details">
        <h3>{{ item.stelle }}</h3>
        <p class="cv-organization">{{ item.firma }}</p>
        <p>{{ item.beschreibung }}</p>
      </div>
    </li>
  </ol>
</template>
