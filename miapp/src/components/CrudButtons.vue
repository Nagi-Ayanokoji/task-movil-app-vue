<!-- src/components/CrudButtons.vue -->
<template>
  <div class="container">
    <button class="btn" @click="toggle('create')">Crear</button>
    <CreateForm
      v-if="activeAction === 'create'"
      :type="type"
      :categorias="categorias"
      @created="handleCreated"
    />

    <button class="btn" @click="toggle('list')">Consultar todo</button>
    <ListSection v-if="activeAction === 'list'" :type="type" />

    <button class="btn" @click="toggle('edit')">Editar</button>
    <EditSection v-if="activeAction === 'edit'" :type="type" />

    <button class="btn" @click="toggle('delete')">Eliminar</button>
    <DeleteSection v-if="activeAction === 'delete'" :type="type" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import CreateForm from '@/components/CreateForm.vue';
import ListSection from '@/components/ListSection.vue';
import EditSection from '@/components/EditSection.vue';
import DeleteSection from '@/components/DeleteSection.vue';

type Kind = 'category' | 'product';

interface Categoria {
  id: string;
  nombre: string;
}

defineProps<{
  type: Kind;
  categorias?: Categoria[];
}>();

const emit = defineEmits<{
  (e: 'refresh'): void; // opcional: para que el padre recargue listas si quiere
}>();

const activeAction = ref<string | null>(null);

function toggle(action: string) {
  activeAction.value = activeAction.value === action ? null : action;
}

function handleCreated() {
  // después de crear, puedes cerrar el panel o emitir refresh
  emit('refresh');
}
</script>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-top: 20px;
}

.btn {
  width: 100%;
  max-width: 300px;
  padding: 12px 16px;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  background-color: #e39a87;
  color: #fff;
  font-weight: 600;
  font-family: 'Outfit', sans-serif;
  font-size: 1rem;
  transition: all 0.3s ease;
}
.btn:active {
  transform: scale(0.98);
  opacity: 0.95;
}
</style>
