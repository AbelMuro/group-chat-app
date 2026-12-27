<script setup lang="ts">
    import icons from './icons';
</script>

<template>
    <div class="users">
        <img class="users_icon" :src="icons['users']">
        12
    </div>
</template>

<style scoped>
    .users{
        height: fit-content;
        display: flex;
        gap: 5px;
        align-items: center;
        justify-content: center;
        color: var(--preset-color-grey-2);
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-5-font-size);
        font-weight: 400;
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
    }

    .users_icon{
        width: 15px;
        object-fit: contain;
    }
</style>