import {defineStore} from 'pinia';

const useServerStore = defineStore('server', {
    state: () => ({server: ''}),
    actions: {
        updateServer(action) {
            this.server = action;
        }
    }
});

export default useServerStore;