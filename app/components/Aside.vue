<script setup lang="ts">
import { useStore } from "~/store/store";
import Avatar from "./Avatar.vue";
import Language from "./Info/Language.vue";
import Skills from "./Info/Skills.vue";
import ServicesList from "./Services/ServicesList.vue";

const store = useStore();
const phoneLink = computed(() => "tel:" + store.contact.phone.replace(/[^\d+]/g, ""));
</script>

<template>
  <aside id="profil" class="profile-sidebar" aria-labelledby="profile-heading">
    <div class="section-header">
      <h1 id="profile-heading">Profil</h1>
    </div>

    <div class="profile-panel">
      <Avatar />
      <section aria-labelledby="contact-heading">
        <h2 id="contact-heading" class="profile-heading">Kontakt</h2>
        <dl class="contact-details">
          <div>
            <dt>Telefon</dt>
            <dd>
              <a v-if="store.contact.phone" :href="phoneLink">{{ store.contact.phone }}</a>
              <span v-else class="contact-placeholder">+49 …</span>
            </dd>
          </div>
          <div>
            <dt>E-Mail</dt>
            <dd>
              <a v-if="store.contact.email" :href="'mailto:' + store.contact.email">{{ store.contact.email }}</a>
              <span v-else class="contact-placeholder">name@example.com</span>
            </dd>
          </div>
        </dl>
      </section>
      <ServicesList />
      <Skills />
      <Language />
    </div>
  </aside>
</template>

<style scoped>
.profile-sidebar {
  min-width: 0;
}

.profile-panel {
  display: grid;
  gap: 1.3rem;
  padding: clamp(1.1rem, 2vw, 1.55rem);
  border: 1px solid var(--line);
  border-radius: var(--radius-card);
  background: var(--surface);
}

.profile-panel > :deep(section) {
  padding-top: 1.25rem;
  border-top: 1px solid var(--line);
}
.contact-details {
  display: grid;
  gap: 0.6rem;
}

.contact-placeholder {
  color: var(--muted);
}

.contact-details dt {
  color: var(--muted);
  font-size: 0.85rem;
}

.contact-details a {
  color: var(--accent);
  overflow-wrap: anywhere;
  text-decoration: underline;
  text-underline-offset: 0.15em;
}
</style>
