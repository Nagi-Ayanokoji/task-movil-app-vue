<!-- src/components/CreateForm.vue -->
<template>
  <div class="wrapper">
    <h3>Crear {{ type === 'category' ? 'Categoría' : 'Producto' }}</h3>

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
      <select
        name="categoryId"
        v-model="formData.categoryId"
        :style="inputStyle"
      >
        <option value="">Seleccione categoría</option>
        <option
          v-for="cat in categorias"
          :key="cat.id"
          :value="cat.id"
        >
          {{ cat.nombre }}
        </option>
      </select>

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

    <button :style="buttonStyle" @click="handleSubmit">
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
import { reactive, ref } from 'vue';
import { IonToast } from '@ionic/vue';
import { createCategoria } from '@/services/categoriesService';
import { createProducto } from '@/services/productsService';

type Kind = 'category' | 'product';

interface Categoria {
  id: string;
  nombre: string;
}

const props = defineProps<{
  type: Kind;
  categorias?: Categoria[];
  onCreated?: () => void; // conservamos compatibilidad con tu API actual
}>();

const emit = defineEmits<{
  (e: 'created'): void; // además emitimos un evento estándar en Vue
}>();

const formData = reactive<any>({});
const showToast = ref(false);
const toastMessage = ref('');
const toastColor = ref<'success' | 'danger'>('success');

async function handleSubmit() {
  try {
    if (props.type === 'category') {
      await createCategoria({
        nombre: formData.name,
        descripcion: formData.description,
      });
      toastMessage.value = 'Categoría creada exitosamente';
    } else {
      if (!formData.categoryId) {
        toastMessage.value = 'Debes seleccionar una categoría';
        toastColor.value = 'danger';
        showToast.value = true;
        return;
      }
      await createProducto({
        nombre: formData.name,
        cantidad: Number(formData.quantity),
        precio: Number(formData.price),
        categoryId: formData.categoryId,
      });
      toastMessage.value = 'Producto creado exitosamente';
    }

    toastColor.value = 'success';
    showToast.value = true;

    // Limpiar formulario
    for (const k of Object.keys(formData)) delete formData[k];

    // Callbacks
    props.onCreated?.();
    emit('created');
  } catch (e) {
    toastMessage.value = 'Error al crear. Verifica la conexión con el servidor.';
    toastColor.value = 'danger';
    showToast.value = true;
  }
}

// Estilos inline equivalentes a tu versión React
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
  text-align: left;
}
</style>
