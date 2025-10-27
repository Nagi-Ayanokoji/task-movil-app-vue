<!-- src/components/DeleteSection.vue -->
<template>
  <div class="wrapper">
    <h3>Eliminar {{ type === 'category' ? 'Categoría' : 'Producto' }}</h3>

    <select
      :style="selectStyle"
      v-model="selectedId"
    >
      <option value="">Seleccione uno</option>
      <option v-for="item in items" :key="item.id" :value="item.id">
        {{ item.nombre }}
      </option>
    </select>

    <button
      v-if="selectedId"
      :style="buttonStyle"
      @click="handleDelete"
    >
      Aceptar
    </button>

    <!-- Toast de confirmación -->
    <IonToast
      :is-open="showToast"
      :message="toastMessage"
      :color="toastColor"
      :duration="2000"
      @didDismiss="showToast = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { IonToast } from '@ionic/vue';
import { getCategorias, deleteCategoria } from '@/services/categoriesService';
import { getProductos, deleteProducto } from '@/services/productsService';

type Kind = 'category' | 'product';

const props = defineProps<{
  type: Kind;
  onDeleted?: () => void; // compat con tu API actual
}>();

const emit = defineEmits<{
  (e: 'deleted'): void; // evento estándar Vue
}>();

const items = ref<any[]>([]);
const selectedId = ref<string>('');

const showToast = ref(false);
const toastMessage = ref('');
const toastColor = ref<'success' | 'danger'>('success');

async function loadItems() {
  const res = props.type === 'category' ? await getCategorias() : await getProductos();
  items.value = res.data ?? [];
}

onMounted(loadItems);
watch(() => props.type, async () => {
  selectedId.value = '';
  await loadItems();
});

async function handleDelete() {
  if (!selectedId.value) return;
  try {
    if (props.type === 'category') {
      await deleteCategoria(selectedId.value);
    } else {
      await deleteProducto(selectedId.value);
    }
    toastMessage.value = `${props.type === 'category' ? 'Categoría' : 'Producto'} eliminada/o correctamente`;
    toastColor.value = 'success';
    showToast.value = true;

    // limpiar selección, recargar listado y notificar
    selectedId.value = '';
    await loadItems();
    props.onDeleted?.();
    emit('deleted');
  } catch (e) {
    toastMessage.value = 'Error al eliminar. Verifica la conexión con el servidor.';
    toastColor.value = 'danger';
    showToast.value = true;
  }
}

// estilos inline equivalentes a tu versión React
const selectStyle = {
  width: '100%',
  padding: '8px',
  borderRadius: '8px',
  border: '1px solid #ccc',
  marginBottom: '10px',
};

const buttonStyle = {
  backgroundColor: '#c85b5b',
  color: '#fff',
  border: 'none',
  padding: '8px 16px',
  borderRadius: '8px',
  cursor: 'pointer',
};
</script>

<style scoped>
.wrapper {
  width: 100%;
  max-width: 300px;
}
</style>
