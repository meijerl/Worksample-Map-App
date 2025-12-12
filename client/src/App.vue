<template>
  <div id="app">
    <header>
      <h1>Map Location App</h1>
    </header>

    <main>
      <div class="map-section">
        <MapView />
      </div>

      <div class="history-section">
        <LocationHistory />
      </div>
    </main>
  </div>
</template>

<script>
import MapView from './components/MapView.vue'
import LocationHistory from './components/LocationHistory.vue'

export default {
  name: 'App',
  components: {
    MapView,
    LocationHistory
  }
}
</script>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
  background: #e8e8e8;
}

#app {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

header {
  text-align: center;
  margin-bottom: 20px;
}

header h1 {
  margin: 0;
  color: #333;
}

main {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 20px;
}

.map-section {
  min-height: 500px;
}

@media (max-width: 900px) {
  main {
    grid-template-columns: 1fr;
  }

  .history-section {
    order: 2;
  }
}
</style>
