import {defineStore} from 'pinia';

type InitialState = {
    serverId: string,
    channelId: string,
}

const useServerStore = defineStore('server', {
    state: () : InitialState => ({
        serverId: '',
        channelId: ''
    }),
    actions: {
        updateServerId(action : string) {
            this.serverId = action;
        },
        updateChannelId(action : string){
            this.channelId = action;
        }
    }
});

export default useServerStore;