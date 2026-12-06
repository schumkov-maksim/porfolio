<template>
  <section aria-labelledby="expertise">
    <h2 id="expertise" class="profile-heading">Schwerpunkte</h2>
    <ul class="expertise-list">
      <li>Frontend-Entwicklung mit Vue, Nuxt und TypeScript</li>
      <li>Website-Templates und Backend-Entwicklung für TYPO3 und WordPress</li>
      <li>Technische Suchmaschinenoptimierung und SEO-Audits</li>
    </ul>
  </section>
</template>

<style scoped>
.expertise-list {
  display: grid;
  gap: 0.45rem;
  padding-left: 1.15rem;
  color: var(--muted);
  list-style: disc;
}

.expertise-list li::marker {
  color: var(--accent);
}
</style>
