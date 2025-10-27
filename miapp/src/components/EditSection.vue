<!-- src/components/EditSection.vue -->
<template>
  <div class="wrapper">
    <h3>Editar {{ type === 'category' ? 'Categoría' : 'Producto' }}</h3>

    <select :style="inputStyle" v-model="selectedId">
      <option value="">Seleccione uno</option>
      <option v-for="item in items" :key="item.id" :value="item.id">
        {{ item.nombre }}
      </option>
    </select>

    <template v-if="selectedId">
      <input
        type="text"
        name="name"
        placeholder="Nombre"
        v-model="formData.name"
        :style="inputStyle"
      />

      <template v-if="type === 'category'">
        <input
          type="text"
          name="description"
          placeholder="Descripción"
          v-model="formData.description"
          :style="inputStyle"
        />
      </template>

      <template v-else>
        <input
          type="number"
          name="quantity"
          placeholder="Cantidad"
          v-model.number="formData.quantity"
          :style="inputStyle"
        />
        <input
          type="number"
          name="price"
          placeholder="Precio"
          v-model.number="formData.price"
          :style="inputStyle"
        />
      </template>

      <button :style="buttonStyle" @click="handleUpdate">
        Aceptar
      </button>
    </template>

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
import { ref, reactive, onMounted, watch } from 'vue';
import { IonToast } from '@ionic/vue';
import { getCategorias, updateCategoria } from '@/services/categoriesService';
import { getProductos, updateProducto } from '@/services/productsService';

type Kind = 'category' | 'product';

const props = defineProps<{
  type: Kind;
  onUpdated?: () => void; // compat con tu API actual
}>();

const emit = defineEmits<{
  (e: 'updated'): void; // evento estándar Vue
}>();

const items = ref<any[]>([]);
const selectedId = ref<string>('');
const formData = reactive<any>({});

// Toast
const showToast = ref(false);
const toastMessage = ref('');
const toastColor = ref<'success' | 'danger'>('success');

async function loadItems() {
  const res = props.type === 'category' ? await getCategorias() : await getProductos();
  items.value = res.data ?? [];
}

// Al montar y cuando cambie el tipo, recargar
onMounted(loadItems);
watch(() => props.type, async () => {
  selectedId.value = '';
  resetForm();
  await loadItems();
});

// Cuando cambia la selección, precargar el formulario
watch(selectedId, (id) => {
  resetForm();
  if (!id) return;
  const item = items.value.find((i) => i.id === id);
  if (!item) return;

  if (props.type === 'category') {
    formData.name = item.nombre ?? '';
    formData.description = item.descripcion ?? '';
  } else {
    formData.name = item.nombre ?? '';
    formData.quantity = item.cantidad ?? 0;
    formData.price = item.precio ?? 0;
  }
});

function resetForm() {
  for (const k of Object.keys(formData)) delete (formData as any)[k];
}

async function handleUpdate() {
  if (!selectedId.value) return;
  try {
    if (props.type === 'category') {
      await updateCategoria(selectedId.value, {
        nombre: formData.name,
        descripcion: formData.description,
      });
    } else {
      await updateProducto(selectedId.value, {
        nombre: formData.name,
        cantidad: Number(formData.quantity),
        precio: Number(formData.price),
      });
    }

    toastMessage.value = `${props.type === 'category' ? 'Categoría' : 'Producto'} actualizada/o correctamente`;
    toastColor.value = 'success';
    showToast.value = true;

    props.onUpdated?.();
    emit('updated');

    selectedId.value = '';
    resetForm();
    await loadItems();
  } catch (e) {
    toastMessage.value = 'Error al actualizar. Verifica la conexión con el servidor.';
    toastColor.value = 'danger';
    showToast.value = true;
  }
}

// Estilos inline equivalentes
const inputStyle = {
  width: '100%',
  padding: '8px',
  borderRadius: '8px',
  border: '1px solid #ccc',
  marginBottom: '10px',
};

const buttonStyle = {
  backgroundColor: '#9b9b9b',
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
