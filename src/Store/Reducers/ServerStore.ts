import {defineStore} from 'pinia';

type InitialState = {
    serverId: string,
    chatId: string,
}

const useServerStore = defineStore('server', {
    state: () : InitialState => ({
        serverId: '',
        chatId: ''
    }),
    actions: {
        updateServerId(action : string) {
            this.serverId = action;
        },
        updateChatId(action : string){
            this.chatId = action;
        }
    }
});

export default useServerStore;