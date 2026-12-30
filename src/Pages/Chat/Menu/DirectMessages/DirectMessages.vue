<script setup lang="ts">
    import Message from './Message';
</script>

<template>
    <ul class="direct_messages">
        <li class="messages_title">
            DIRECT MESSAGES
        </li>
        <Message :sender="'Fran Whitlock'" imageUrl="''" :notifications="3" id="fran"/>
    </ul>
</template>

<style scoped>
    .direct_messages{
        width: 100%;
        display: flex;
        flex-direction: column;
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
</style>