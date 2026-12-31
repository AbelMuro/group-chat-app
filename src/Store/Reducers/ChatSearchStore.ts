import {defineStore} from 'pinia';

type InitialState = {
    search: string
}

const useChatSearchStore = defineStore('chat-search', {
    state: () : InitialState => ({search: ''}),
    actions: {
        updateSearch(action: string) {
            this.search = action;
        }
    }
});

export default useChatSearchStore;