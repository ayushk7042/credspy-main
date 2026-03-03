import { create } from 'zustand';
import axios from 'axios';

const useCardStore = create((set, get) => ({
    cards: [],
    banks: [],
    categories: [],
    loading: false,
    error: null,
    filters: {
        category: 'all',
        bank: 'all',
        search: ''
    },

    // Actions
    setFilters: (newFilters) => set((state) => ({
        filters: { ...state.filters, ...newFilters }
    })),

    fetchData: async () => {
        set({ loading: true, error: null });
        try {
            const [cardsRes, banksRes] = await Promise.all([
                axios.get('/api/cards'),
                axios.get('/api/banks')
            ]);

            // Handle both paginated and unpaginated responses robustly
            const cardsData = Array.isArray(cardsRes.data) ? cardsRes.data : (cardsRes.data?.cards || []);
            const banksData = Array.isArray(banksRes.data) ? banksRes.data : (banksRes.data?.data || []);

            set({
                cards: cardsData,
                banks: banksData,
                loading: false
            });
        } catch (error) {
            set({ error: error.message, loading: false });
        }
    },

    getFilteredCards: () => {
        const { cards, filters } = get();
        return cards.filter(card => {
            const matchCategory = filters.category === 'all' || card.category?.name === filters.category;
            const matchBank = filters.bank === 'all' || card.bank === filters.bank;
            const matchSearch = card.title.toLowerCase().includes(filters.search.toLowerCase());
            return matchCategory && matchBank && matchSearch;
        });
    }
}));

export default useCardStore;
