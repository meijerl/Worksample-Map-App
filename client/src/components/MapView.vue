<template>
  <div class="map-container">
    <div id="map" ref="mapContainer"></div>
    <div v-if="selectedLocation" class="location-info">
      <h3>Selected Location</h3>
      <p><strong>Address:</strong> {{ selectedLocation.address }}</p>
      <p><strong>Coordinates:</strong> {{ selectedLocation.latitude.toFixed(6) }}, {{ selectedLocation.longitude.toFixed(6) }}</p>
      <button @click="saveSelectedLocation" :disabled="loading" class="save-btn">
        {{ loading ? 'Saving...' : 'Save Location' }}
      </button>
    </div>
    <div v-else class="instruction">
      Click on the map to select a location
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue'
import { useStore } from 'vuex'
import L from 'leaflet'

export default {
  name: 'MapView',
  setup() {
    const store = useStore()
    const mapContainer = ref(null)
    const selectedLocation = ref(null)
    let map = null
    let marker = null

    const loading = computed(() => store.getters.isLoading)

    const initMap = () => {
      map = L.map('map').setView([52.3676, 4.9041], 13) // Amsterdam as default

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map)

      map.on('click', handleMapClick)
    }

    const handleMapClick = async (e) => {
      const { lat, lng } = e.latlng

      if (marker) {
        marker.setLatLng([lat, lng])
      } else {
        marker = L.marker([lat, lng]).addTo(map)
      }

      // Reverse geocoding using Nominatim
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
        )
        const data = await response.json()

        selectedLocation.value = {
          address: data.display_name || `${lat.toFixed(6)}, ${lng.toFixed(6)}`,
          latitude: lat,
          longitude: lng
        }
      } catch (error) {
        selectedLocation.value = {
          address: `${lat.toFixed(6)}, ${lng.toFixed(6)}`,
          latitude: lat,
          longitude: lng
        }
      }
    }

    const saveSelectedLocation = async () => {
      if (!selectedLocation.value) return

      try {
        await store.dispatch('saveLocation', selectedLocation.value)
        selectedLocation.value = null
        if (marker) {
          map.removeLayer(marker)
          marker = null
        }
      } catch (error) {
        console.error('Failed to save location:', error)
      }
    }

    onMounted(() => {
      initMap()
    })

    return {
      mapContainer,
      selectedLocation,
      loading,
      saveSelectedLocation
    }
  }
}
</script>

<style scoped>
.map-container {
  position: relative;
  width: 100%;
  height: 500px;
}

#map {
  width: 100%;
  height: 100%;
  border-radius: 8px;
}

.location-info {
  position: absolute;
  bottom: 20px;
  left: 20px;
  background: white;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  max-width: 350px;
  z-index: 1000;
}

.location-info h3 {
  margin: 0 0 10px 0;
  color: #333;
}

.location-info p {
  margin: 5px 0;
  font-size: 14px;
  word-break: break-word;
}

.save-btn {
  margin-top: 10px;
  padding: 10px 20px;
  background: #4CAF50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  width: 100%;
}

.save-btn:hover:not(:disabled) {
  background: #45a049;
}

.save-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.instruction {
  position: absolute;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 10px 20px;
  border-radius: 4px;
  z-index: 1000;
}
</style>
