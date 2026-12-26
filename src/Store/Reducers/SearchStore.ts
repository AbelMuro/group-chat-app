import {defineStore} from 'pinia';

type InitialState = {
    search: string
}

const useSearchStore = defineStore('search', {
    state: () : InitialState => ({search: ''}),
    actions: {
        updateSearch(action: string) {
            this.search = action;
        }
    }
});

export default useSearchStore;