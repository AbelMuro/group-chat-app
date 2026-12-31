<script setup lang="ts">
    import {watch} from 'vue';
    import {useServerStore} from '@/Store';
    import { storeToRefs } from 'pinia';
    import {Channel} from '../../../../../Common/Types';
    import icons from './icons';

    const {permission, name, notifications, channelId : currentChannelId} = defineProps<Channel>();
    const store = useServerStore();
    const {channelId} = storeToRefs(store);
    const {updateChannelId} = store;

    const handleClick = () => {
        updateChannelId(currentChannelId);
    }


</script>

<template>
    <li>
        <button class="channel" @click="handleClick" :style="channelId === currentChannelId? {backgroundColor: 'var(--preset-color-green-selected)'} : {}">
            <img class="admin" :src="icons['lock']" v-if="permission === 'admin'"/>
            <span class="permission" v-else>
                #
            </span>
            {{name}}
            <div class="notification" v-if="notifications !== 0">
                {{notifications}}
            </div>
        </button>
    </li>
</template>

<style scoped>
    .channel{
        width: 100%;
        height: fit-content;
        padding: 10px 15px 10px 20px;
        border-radius: 10px;
        display: grid;
        grid-template-columns: auto auto 1fr;
        align-items: center;
        column-gap: 15px;
        border: none;
        text-align: left;
        background-color: transparent;
        color: var(--preset-color-white-1);
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-5-font-size);
        font-weight: 500;
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
        cursor: pointer;
    }

    .channel:hover{
        background-color: var(--preset-color-green-3);
    }

    .channel:active{
        background-color: var(--preset-color-green-4);
    }

    .permission{
        font-family: var(--preset-font-family-2);
    }

    .admin{
        width: 15px;
        object-fit: contain;
    }

    .notification{
        min-width: 20px;
        width: fit-content;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 20px;
        border-radius: 100%;
        background-color: var(--preset-color-yellow-1);
        color: var(--preset-color-black-1);
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-5-font-size);
        font-weight: 400;
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
        justify-self: end;
    }

</style>