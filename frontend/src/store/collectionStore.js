import { create } from 'zustand';
import * as api from '../api/collectionApi';

const useCollectionStore = create((set) => ({
  collections: [],
  loading: false,
  error: null,

  fetchCollections: async () => {
    set({ loading: true, error: null });

    try {
      const res = await api.getCollections();
      set({ collections: res.data });
    } catch (error) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },

  addCollection: async (data) => {
    const res = await api.createCollection(data);
    await useCollectionStore.getState().fetchCollections();
    return res.data;
  },

  editCollection: async (id, data) => {
    const res = await api.updateCollection(id, data);
    await useCollectionStore.getState().fetchCollections();
    return res.data;
  },

  removeCollection: async (id) => {
    await api.deleteCollection(id);
    set(state => ({
      collections: state.collections.filter(c => c._id !== id)
    }));
  },

  toggleRecipe: async (id, recipeId) => {
    const res = await api.toggleRecipe(id, recipeId);
    await useCollectionStore.getState().fetchCollections();
    return res.data;
  }
}));

export default useCollectionStore;