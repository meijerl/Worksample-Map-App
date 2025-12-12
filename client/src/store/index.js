import { createStore } from 'vuex'

const API_BASE = '/api'

export default createStore({
  state: {
    locations: [],
    loading: false,
    error: null
  },

  mutations: {
    SET_LOCATIONS(state, locations) {
      state.locations = locations
    },
    ADD_LOCATION(state, location) {
      state.locations.unshift(location)
    },
    REMOVE_LOCATION(state, id) {
      state.locations = state.locations.filter(loc => loc.id !== id)
    },
    SET_LOADING(state, loading) {
      state.loading = loading
    },
    SET_ERROR(state, error) {
      state.error = error
    }
  },

  actions: {
    async fetchLocations({ commit }) {
      commit('SET_LOADING', true)
      commit('SET_ERROR', null)
      try {
        const response = await fetch(`${API_BASE}/locations`)
        if (!response.ok) throw new Error('Failed to fetch locations')
        const locations = await response.json()
        commit('SET_LOCATIONS', locations)
      } catch (error) {
        commit('SET_ERROR', error.message)
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async saveLocation({ commit }, locationData) {
      commit('SET_LOADING', true)
      commit('SET_ERROR', null)
      try {
        const response = await fetch(`${API_BASE}/locations`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(locationData)
        })
        if (!response.ok) throw new Error('Failed to save location')
        const newLocation = await response.json()
        commit('ADD_LOCATION', newLocation)
        return newLocation
      } catch (error) {
        commit('SET_ERROR', error.message)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async deleteLocation({ commit }, id) {
      commit('SET_LOADING', true)
      commit('SET_ERROR', null)
      try {
        const response = await fetch(`${API_BASE}/locations/${id}`, {
          method: 'DELETE'
        })
        if (!response.ok) throw new Error('Failed to delete location')
        commit('REMOVE_LOCATION', id)
      } catch (error) {
        commit('SET_ERROR', error.message)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    }
  },

  getters: {
    allLocations: state => state.locations,
    isLoading: state => state.loading,
    error: state => state.error
  }
})
