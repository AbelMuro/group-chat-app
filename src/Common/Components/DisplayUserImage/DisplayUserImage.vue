<script setup lang="ts">
    type Props = {
        dimensions: string
    };

    const {dimensions} = defineProps<Props>();
</script>

<template>
    <div class="message_sender_image" :style="{width: dimensions, height: dimensions}">
        <div class="online"/>
    </div>
</template>

<style scoped>
    .online{
        width: 10px;
        height: 10px;
        border-radius: 100%;
        background-color: var(--preset-color-green-6);
        border: 2px solid black;
        position: absolute;
        bottom: -1px;
        right: -1px;
    }

    .message_sender_image{
        position: relative;
        background-color: blue;
        border-radius: 8px;
    }

</style>

