<!-- src/pages/Products.vue -->
<template>
  <BaseLayout title="Gestión de Productos">
    <p class="intro">
      Desde aquí puedes listar, crear, editar y eliminar productos.
    </p>

    <div class="decor-line"></div>

    <CrudButtons type="product" :categorias="categorias" />
  </BaseLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import BaseLayout from '@/components/BaseLayout.vue';
import CrudButtons from '@/components/CrudButtons.vue';
import { getCategorias } from '@/services/categoriesService';

const categorias = ref<any[]>([]);

onMounted(async () => {
  const res = await getCategorias();
  categorias.value = res.data ?? [];
});
</script>

<style scoped>
.intro {
  text-align: justify;
  color: #333;
  margin-bottom: 16px;
}
.decor-line {
  height: 3px;
  width: 100%;
  background-color: #d6a77a;
  border-radius: 4px;
  margin-bottom: 20px;
}
</style>
