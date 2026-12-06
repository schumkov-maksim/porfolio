<script setup lang="ts">
import MenuListe from "~/components/MenuListe.vue";
import SozialList from "~/components/sozial/SozialList.vue";
</script>

<template>
  <div class="site">
    <a class="skip-link" href="#main-content">Zum Inhalt</a>

    <header class="site-header">
      <MenuListe class="site-wrap header-inner" />
    </header>

    <main id="main-content" class="site-wrap site-main" tabindex="-1">
      <slot />
    </main>

    <footer class="site-footer">
      <div class="site-wrap footer-inner">
        <p>Maksim Shumkov <span>· Frontend Developer</span></p>
        <SozialList />
      </div>
    </footer>
  </div>
</template>
