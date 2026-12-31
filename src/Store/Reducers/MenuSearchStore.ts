import {defineStore} from 'pinia';

type InitialState = {
    search: string
}

const useMenuSearchStore = defineStore('menu-search', {
    state: () : InitialState => ({search: ''}),
    actions: {
        updateSearch(action: string) {
            this.search = action;
        }
    }
});

export default useMenuSearchStore;