<script setup lang="ts">
    import DisplayUserImage from '@/Common/Components/DisplayUserImage';
    import { DirectMessage } from '../../../../../Common/Types';
    import {useServerStore} from '@/Store';
    import { storeToRefs } from 'pinia';

    const {name, unreadMessages, userId, channelId : currentChannelId} = defineProps<DirectMessage>();
    const store = useServerStore();
    const {channelId} = storeToRefs(store);
    const {updateChannelId} = store;

    const handleClick = () => {
        updateChannelId(currentChannelId);
    }

</script>

<template>
    <li>
        <button class="message" @click="handleClick" :style="currentChannelId === channelId ? {backgroundColor: 'var(--preset-color-green-selected)'} : {}">
            <DisplayUserImage :dimensions="'25px'"/>
            <p class="message_sender_name">
                {{name}}
            </p>
            <div class="notification" v-if="unreadMessages !== 0">
                {{unreadMessages}}
            </div>
        </button>
    </li>
</template>

<style scoped>
    .message{
        width: 100%;
        display: grid;
        grid-template-columns: auto auto 1fr;
        padding: 10px 15px 10px 10px;
        align-items: center;
        background-color: transparent;
        column-gap: 10px;
        border-radius: 10px;
        cursor: pointer;
        border: none;
    }

    .message:hover{
        background-color: var(--preset-color-green-3);
    }

    .message:active{
        background-color: var(--preset-color-green-4)
    }

    .message_sender_name{
        color: var(--preset-color-white-1);
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-5-font-size);
        font-weight: 400;
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
        margin: 0px;
    }

    .notification{
        min-width: 20px;
        width: auto;
        height: 20px;
        border-radius: 100%;
        background-color: var(--preset-color-yellow-1);
        display: flex;
        justify-content: center;
        align-items: center;
        justify-self: end;
    }
</style>