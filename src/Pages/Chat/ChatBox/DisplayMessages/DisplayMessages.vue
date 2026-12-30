<script setup lang="ts">
    import {ref} from 'vue';
    import {Messages, Message as MessageType} from '@/Common/Types';
    import Message from './Message';

    const lastUnreadMessageId = ref<string>('');

    const messages : Messages = [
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
    ];

    messages.forEach((message : MessageType) => {
        if(!message.read)
            lastUnreadMessageId.value = message.id;
    });

</script>

<template>
    <section class="messages">
        <Message v-for="({id, name, datePosted, message, read}) in messages" 
            v-model="lastUnreadMessageId"        
            :id="id" 
            :name="name" 
            :datePosted="datePosted" 
            :message="message" 
            :read="read"
            />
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

    .new_message{
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .new_line{
        width: 95%;
        height: 3px;
        border-radius: 10px;
        background-color: var(--preset-color-yellow-1);
        border: none;
        padding: 0px;
        margin: 0px;
    }

    .new{
        padding: 5px;
        border-radius: 10px;
        color: var(--preset-color-black-1);        
        background-color: var(--preset-color-yellow-1);  
        font-family: var(--preset-font-family-2);
        font-size: var(--preset-text-5-font-size);
        font-weight: 500;
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
    }
    
</style>