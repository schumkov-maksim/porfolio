<script setup lang="ts">
type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string;
  image: string;
  width: number;
  height: number;
  url: string;
};

defineProps<{ projects: Project[] }>();
</script>

<template>
  <ul class="project-grid">
    <li v-for="item in projects" :id="item.id" :key="item.id">
      <NuxtLink :to="item.url" external target="_blank" rel="noopener noreferrer" class="project-card">
        <NuxtImg
          :src="item.image"
          :width="item.width"
          :height="item.height"
          sizes="350px 479:540px 639:48vw 927:32vw 1199:400px"
          format="webp"
          quality="78"
          loading="lazy"
          alt=""
          class="project-image"
        />
        <div class="project-caption">
          <div class="project-details">
            <h2>{{ item.title }}</h2>
            <p>{{ item.description }}</p>
            <p class="project-technologies">{{ item.technologies }}</p>
          </div>
          <span class="project-arrow" aria-hidden="true">↗</span>
        </div>
        <span class="sr-only"> (öffnet in einem neuen Tab)</span>
      </NuxtLink>
    </li>
  </ul>
</template>

<style scoped>
.project-grid {
  display: grid;
  gap: clamp(0.9rem, 2.4vw, 1.65rem);
}

.project-grid li,
.project-card {
  min-width: 0;
}

.project-card {
  display: flex;
  height: 100%;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius-card);
  background: var(--surface);
  color: var(--ink);
  transition: box-shadow 160ms ease, border-color 160ms ease;
}

.project-card:hover,
.project-grid li:target .project-card {
  border-color: #829991;
  box-shadow: 0 0.75rem 1.5rem #182f2910;
}

.project-image {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1.8;
  border-bottom: 1px solid var(--line);
  background: var(--tint);
  object-fit: cover;
  object-position: top;
}

.project-caption {
  display: grid;
  flex: 1;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 0.75rem;
  padding: clamp(0.95rem, 2vw, 1.4rem);
}

.project-details {
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: 0.45rem;
}

.project-details h2 {
  font-size: clamp(1.14rem, 2vw, 1.45rem);
  font-weight: 730;
  line-height: 1.18;
  letter-spacing: -0.025em;
}

.project-details p {
  color: var(--muted);
  font-size: 0.95rem;
  line-height: 1.45;
}

.project-details .project-technologies {
  margin-top: 0.2rem;
  color: var(--accent);
  font-size: 0.85rem;
  font-weight: 650;
}

.project-card:hover .project-arrow {
  background: var(--accent);
  border-color: var(--accent);
  color: white;
}

@media (min-width: 40rem) {
  .project-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 58rem) {
  .project-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
