<script setup lang="ts">
    import {ref, watch} from 'vue';
    import {useChatSearchStore} from '@/Store';
    import {storeToRefs} from 'pinia';
    import {Messages, Message as MessageType} from '@/Common/Types';
    import Message from './Message';

    const lastUnreadMessageId = ref<string>('');
    const store = useChatSearchStore();
    const {search} = storeToRefs(store);
    const allMessages = ref<Messages>([
            {
                id: "d",
                name: "Dele Ayedemi",
                datePosted: "17:10",
                message: "From the summer, when we still had the light",
                read: false,
            },
            {
                id: "dw",
                name: "Some Gy",
                datePosted: "17:09",
                message: "From the summer, when we still had the light",
                read: false,
            },
            {
                id: "dwal",
                name: "Dele Ayawdedemi",
                datePosted: "17:08",
                message: "From the summer, when we still had the light",
                read: true,
            },
            {
                id: "dwalb",
                name: "Delawde Aayedemi",
                datePosted: "17:07",
                message: "From the summer, when we still had the light",
                read: true,
            },
            {
                id: "dwalb2",
                name: "Delawdawe Ayedemi",
                datePosted: "17:06",
                message: "From the summer, when we still had the light",
                read: true,
            },
            {
                id: "dwalb2i",
                name: "Dele Ayedawddemi",
                datePosted: "17:05",
                message: "From the summer, when we still had the light",
                read: true,
            },
            {
                id: "dwalb2ilb",
                name: "Deawdale Ayedemi",
                datePosted: "17:04",
                message: "From the summer, when we still had the light",
                read: true,
            },
    ]);

    const searchedMessages = ref<Messages>(allMessages.value);


    allMessages.value.forEach((message : MessageType) => {
        if(!message.read)
            lastUnreadMessageId.value = message.id;
    });

    watch(search, (search) => {
        console.log(search);
        if(!search){
            searchedMessages.value = allMessages.value;
            return;
        }

        searchedMessages.value = allMessages.value.filter((message : MessageType) => {
            const name = message.name.toLowerCase();
            const messageContent = message.message.toLowerCase();
            const datePosted = message.datePosted.toLowerCase();

            return name.startsWith(search.toLowerCase()) || messageContent.startsWith(search.toLowerCase()) || datePosted.startsWith(search.toLowerCase());
        })

    }, {immediate: true, flush: 'post'})

</script>

<template>
    <section class="messages">
        <Message v-for="({id, name, datePosted, message, read}) in searchedMessages" 
            v-model="lastUnreadMessageId"        
            :id="id" 
            :name="name" 
            :datePosted="datePosted" 
            :message="message" 
            :read="read"
            />

        <div class="no_messages" v-if="searchedMessages.length === 0">
            There are no messages to display.
        </div>
    </section>
</template>

<style scoped>
    .messages{
        width: 100%;
        height: calc(100vh - 164.8px - 180px);
        flex-shrink: 0;
        display: flex;
        flex-direction: column-reverse;
        justify-content: end;
        gap: 15px;
        overflow: auto;
        scrollbar-width: 14px;
        scrollbar-color: var(--preset-color-green-4) transparent;        
    }

    .messages::-webkit-scrollbar{
        width: 10px;
        background-color: transparent;
    }

    .messages::-webkit-scrollbar-thumb{       
        background-color: var(--preset-color-green-4);
        border-radius: 10px;
    }

    .no_messages{
        width: 100%;
        height: 500px;
        color: var(--preset-color-black-1);
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-4-font-size);
        font-weight: var(--preset-text-4-font-weight);
        line-height: var(--preset-text-4-line-height);
        letter-spacing: var(--preset-text-4-letter-spacing);
        display: flex;
        justify-content: center;
        align-items: center;
    }
    
</style>