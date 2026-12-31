<script setup lang="ts">
    import {useMenuSearchStore} from '@/Store';
    import {storeToRefs} from 'pinia';
    import {ref, watch} from 'vue';
    import DirectMessage from './DirectMessage';
    import { DirectMessages } from '../../../../Common/Types';

    const store = useMenuSearchStore();
    const {search} = storeToRefs(store);

    const allMessages = ref<DirectMessages>([
        {
            name: 'Some guy',
            unreadMessages: 1,
            userId: 'aekbfnui',
            channelId: 'wa8bik3'
        },
        {
            name: 'Fran Lock',
            unreadMessages: 0,
            userId: 'aekaefesbfnui',
            channelId: 'wa8ij9i9i3'
        },
        {
            name: 'Pancakes',
            unreadMessages: 2,
            userId: 'aekbfwwwnui',
            channelId: 'wa8b99i9ik3'
        },
        {
            name: 'Amazing',
            unreadMessages: 0,
            userId: 'aekrrrewbfnui',
            channelId: 'wa8biiioikik3'
        }
    ]);

    const searchedMessages = ref<DirectMessages>(allMessages.value);

    watch(search, (search) => {
        if(!search){
            searchedMessages.value = allMessages.value;
            return;
        }

        searchedMessages.value = searchedMessages.value.filter((message) => {
            return message.name.toLowerCase().startsWith(search.toLowerCase())
        })
    }, {immediate: true, flush: 'post'})


</script>

<template>
    <ul class="direct_messages">
        <li class="messages_title">
            DIRECT MESSAGES
        </li>
        <DirectMessage v-for="({name, unreadMessages, userId, channelId}) in searchedMessages" :name="name"  :unreadMessages="unreadMessages" :userId="userId" :channelId="channelId"/>
        <p class="no_channels" v-if="searchedMessages.length === 0">
            No Messages Available
        </p>
    </ul>
</template>

<style scoped>
    .direct_messages{
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 5px;
        list-style-type: none;
        padding: 0px;
        margin: 0px;
    }

    .messages_title{
        padding: 0px 0px 0px 10px;
        color: var(--preset-color-white-2);
        font-family: var(--preset-font-family-2);
        font-size: var(--preset-text-4-font-size);
        font-weight: var(--preset-text-4-font-weight);
        line-height: var(--preset-text-4-line-height);
        letter-spacing: var(--preset-text-4-letter-spacing);
    }

    .no_channels{
        margin: 10px 0px 10px 25px;
        color: var(--preset-color-white-1);
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-5-font-size);
        font-weight: 500;
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
    }
</style>