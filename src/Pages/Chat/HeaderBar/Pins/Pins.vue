<script setup lang="ts">
    import icons from './icons';
</script>

<template>
    <button class="pins">
        <img class="pins_icon" :src="icons['pin']">
        1
    </button>
</template>

<style scoped>
    .pins{
        background-color: transparent;
        border: none;
        padding: 0px;
        display: flex;
        justify-content: center;
        align-items: center;
        color: var(--preset-color-grey-2);
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-5-font-size);
        font-weight: 400;
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
    }

    .pins_icon{
        width: 15px;
        object-fit: contain;
    }
</style>