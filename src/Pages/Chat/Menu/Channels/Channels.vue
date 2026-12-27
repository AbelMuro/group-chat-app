<script setup lang="ts">
    import Channel from './Channel';
</script>

<template>
    <ul class="channels">
        <li class="channels_title">
            CHANNELS
        </li>
        <Channel name="thursday-run" role="user" :notifications="1" id="thursday"/>
    </ul>
</template>

<style scoped>
    .channels{
        width: 100%;
        display: flex;
        flex-direction: column;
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
</style>