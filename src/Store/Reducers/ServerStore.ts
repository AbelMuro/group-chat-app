import {defineStore} from 'pinia';

type InitialState = {
    server: string,
    chat: string
}

const useServerStore = defineStore('server', {
    state: () : InitialState => ({
        server: '',
        chat: '',
    }),
    actions: {
        updateServer(action : string) {
            this.server = action;
        },
        updateChat(action : string){
            this.chat = action;
        }
    }
});

export default useServerStore;