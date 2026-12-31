<script setup lang="ts">
    import {ref, watch} from 'vue';
    import Channel from './Channel';
    import {Channels as ChannelsType, Channel as ChannelType} from '@/Common/Types';
    import { storeToRefs } from 'pinia';
    import {useMenuSearchStore} from '@/Store';

    const allChannels = ref<ChannelsType>([
        {
            name: 'thursday_run',
            permission: 'guest',
            notifications: 3,
            channelId: 'awdawd'
        },
        {
            name: 'race-day',
            permission: 'guest',
            notifications: 0,
            channelId: 'hrgawjbiu'
        },
        {
            name: 'routes',
            permission: 'guest',
            notifications: 3,
            channelId: '3ioubku3b'
        },
        {
            name: 'kit-swap',
            permission: 'guest',
            notifications: 0,
            channelId: '4ionesj'
        },
    ]);

    const searchedChannels = ref<ChannelsType>(allChannels.value);

    const store = useMenuSearchStore();
    const {search} = storeToRefs(store);

    watch(search, (search) => {
        if(!search)
            searchedChannels.value = allChannels.value;

        searchedChannels.value = searchedChannels.value.filter((channel : ChannelType) => {
            return channel.name.toLowerCase().startsWith(search.toLowerCase())
        })
    }, {immediate: true, flush: 'post'})
     

</script>

<template>
    <ul class="channels">
        <li class="channels_title">
            CHANNELS
        </li>
        <Channel v-for="({name, permission, notifications, channelId}) in searchedChannels" :name="name" :permission="permission" :notifications="notifications" :channelId="channelId"/>
        <p class="no_channels" v-if="searchedChannels.length === 0">
            No Channels Available
        </p>
    </ul>
</template>

<style scoped>
    .channels{
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 5px;
        list-style-type: none;
        margin: 0px;
        padding: 0px;
    }

    .channels_title{
        color: var(--preset-color-white-2);
        font-family: var(--preset-font-family-2);
        font-size: var(--preset-text-4-font-size);
        font-weight: var(--preset-text-4-font-weight);
        line-height: var(--preset-text-4-line-height);
        letter-spacing: var(--preset-text-4-letter-spacing);
        margin: 0px 0px 0px 10px;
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