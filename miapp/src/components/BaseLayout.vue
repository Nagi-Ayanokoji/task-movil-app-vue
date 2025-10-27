<!-- src/components/BaseLayout.vue -->
<template>
  <IonPage>
    <IonContent :fullscreen="true">
      <div class="app-bg">
        <div class="card">
          <div class="scroll">
            <h1 v-if="title" class="title">{{ title }}</h1>
            <!-- Equivalente a {children} -->
            <slot />
          </div>

          <div class="tabbar">
            <!-- Botón Home (Categories) -->
            <div
              class="tab-btn"
              :class="{ active: activeTab === 'categories' }"
              @click="handleTabClick('categories')"
            >
              <IonIcon :icon="homeOutline" class="icon" />
            </div>

            <!-- Botón Gestión (Products) -->
            <div
              class="tab-btn"
              :class="{ active: activeTab === 'products' }"
              @click="handleTabClick('products')"
            >
              <IonIcon :icon="personOutline" class="icon" />
            </div>
          </div>
        </div>
      </div>
    </IonContent>
  </IonPage>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { IonPage, IonContent, IonIcon } from '@ionic/vue';
import { homeOutline, personOutline } from 'ionicons/icons';

defineProps<{
  title?: string;
}>();

const router = useRouter();
const route = useRoute();

// Detecta la pestaña activa según la ruta actual (equivalente al useEffect con useLocation)
const activeTab = computed<'categories' | 'products'>(() => {
  if (route.path === '/' || route.path === '/categories') return 'categories';
  if (route.path.includes('/products')) return 'products';
  return 'categories';
});

function handleTabClick(tab: 'categories' | 'products') {
  if (tab === 'categories') router.push('/categories');
  else router.push('/products');
}
</script>

<style scoped>
.app-bg {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #c8c2bdff;
}

.card {
  width: 100%;
  max-width: 400px;
  height: 90vh;
  background: #f9e4d1ff;
  border-radius: 24px;
  box-shadow: 0 8px 20px rgba(26, 25, 25, 0.2);
  display: flex;
  flex-direction: column;
  padding: 20px;
}

.scroll {
  flex: 1;
  overflow-y: auto;
}

.title {
  color: #1b1b1b;
  text-align: center;
  font-family: 'Outfit', sans-serif;
  font-size: 2rem;
  margin-bottom: 20px;
  font-weight: 700;
}

.tabbar {
  background-color: #9b9b9b;
  border-radius: 40px;
  padding: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0 auto;
  width: 90%;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
}

.tab-btn {
  flex: 1;
  border-radius: 40px;
  padding: 8px 0;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: background 0.3s ease;
  cursor: pointer;
  background: transparent;
}

.tab-btn.active {
  background-color: #e39a87;
}

.icon {
  color: #fff;
  font-size: 24px;
}
</style>
