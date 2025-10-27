<template>
  <BaseLayout title="Gestión de Categorías">
    <p class="intro">Desde aquí puedes listar, crear, editar y eliminar categorías.</p>
    <div class="decor-line"></div>
    <CrudButtons type="category" />
  </BaseLayout>
</template>

<script setup lang="ts">
import BaseLayout from '@/components/BaseLayout.vue';
import CrudButtons from '@/components/CrudButtons.vue';
</script>

<style scoped>
.intro { text-align: justify; color:#333; margin-bottom:16px; }
.decor-line { height:3px; width:100%; background:#d6a77a; border-radius:4px; margin-bottom:20px; }
</style>
