<script setup lang="ts">
import { useStore } from "~/store/store_beruf";

const { study } = useStore();
</script>

<template>
  <ol class="cv-list">
    <li v-for="item in study" :key="item.id" class="cv-entry">
      <div>
        <p class="cv-date">{{ item.date }}</p>
        <p class="cv-type">{{ item.description }}</p>
      </div>
      <div class="cv-details">
        <h3>{{ item.stelle }}</h3>
        <p>{{ item.institution }}</p>
      </div>
    </li>
  </ol>
</template>
