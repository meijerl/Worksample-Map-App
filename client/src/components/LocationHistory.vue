<template>
  <div class="history-container">
    <h2>Saved Locations</h2>

    <div v-if="loading" class="loading">Loading...</div>

    <div v-else-if="error" class="error">{{ error }}</div>

    <div v-else-if="locations.length === 0" class="empty">
      No saved locations yet. Click on the map to select and save a location.
    </div>

    <ul v-else class="location-list">
      <li v-for="location in locations" :key="location.id" class="location-item">
        <div class="location-details">
          <p class="address">{{ location.address }}</p>
          <p class="coordinates">
            {{ location.latitude.toFixed(6) }}, {{ location.longitude.toFixed(6) }}
          </p>
          <p class="date">Saved: {{ formatDate(location.created_at) }}</p>
        </div>
        <button @click="deleteLocation(location.id)" class="delete-btn" title="Delete">
          &times;
        </button>
      </li>
    </ul>
  </div>
</template>

<script>
import { computed, onMounted } from 'vue'
import { useStore } from 'vuex'

export default {
  name: 'LocationHistory',
  setup() {
    const store = useStore()

    const locations = computed(() => store.getters.allLocations)
    const loading = computed(() => store.getters.isLoading)
    const error = computed(() => store.getters.error)

    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleString()
    }

    const deleteLocation = async (id) => {
      if (confirm('Are you sure you want to delete this location?')) {
        try {
          await store.dispatch('deleteLocation', id)
        } catch (error) {
          console.error('Failed to delete location:', error)
        }
      }
    }

    onMounted(() => {
      store.dispatch('fetchLocations')
    })

    return {
      locations,
      loading,
      error,
      formatDate,
      deleteLocation
    }
  }
}
</script>

<style scoped>
.history-container {
  padding: 20px;
  background: #f5f5f5;
  border-radius: 8px;
  max-height: 400px;
  overflow-y: auto;
}

h2 {
  margin: 0 0 15px 0;
  color: #333;
}

.loading, .error, .empty {
  text-align: center;
  padding: 20px;
  color: #666;
}

.error {
  color: #d32f2f;
}

.location-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.location-item {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  background: white;
  padding: 15px;
  margin-bottom: 10px;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.location-details {
  flex: 1;
}

.address {
  margin: 0 0 5px 0;
  font-weight: 500;
  word-break: break-word;
}

.coordinates {
  margin: 0 0 5px 0;
  font-size: 13px;
  color: #666;
  font-family: monospace;
}

.date {
  margin: 0;
  font-size: 12px;
  color: #999;
}

.delete-btn {
  background: none;
  border: none;
  color: #d32f2f;
  font-size: 24px;
  cursor: pointer;
  padding: 0 5px;
  line-height: 1;
}

.delete-btn:hover {
  color: #b71c1c;
}
</style>
