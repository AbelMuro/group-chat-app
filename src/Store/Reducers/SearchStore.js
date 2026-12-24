import {defineStore} from 'pinia';

const useSearchStore = defineStore('search', {
    state: () => ({search: ''}),
    actions: {
        updateSearch(action) {
            this.search = action;
        }
    }
});

export default useSearchStore;