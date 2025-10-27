<!-- src/components/ListSection.vue -->
<template>
  <div class="box">
    <h3 class="title">
      Listado de {{ type === 'category' ? 'categorías' : 'productos' }}
    </h3>

    <div v-for="item in items" :key="item.id" class="item">
      <strong>{{ item.nombre }}</strong>
      <template v-if="type === 'category'">
        - {{ item.descripcion }}
      </template>
      <template v-else>
        ({{ item.cantidad }} unidades - ${{ item.precio }})
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { getCategorias } from '@/services/categoriesService';
import { getProductos } from '@/services/productsService';

type Kind = 'category' | 'product';

const props = defineProps<{
  type: Kind;
  refresh?: boolean;
}>();

const items = ref<any[]>([]);

async function loadItems() {
  const res = props.type === 'category' ? await getCategorias() : await getProductos();
  items.value = res.data ?? [];
}

onMounted(loadItems);
watch([() => props.type, () => props.refresh], loadItems);
</script>

<style scoped>
.box {
  background: #fff;
  border-radius: 12px;
  padding: 12px;
  width: 100%;
  max-width: 320px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}
.title {
  margin-bottom: 10px;
}
.item {
  margin-bottom: 8px;
}
</style>
