<script setup lang="ts">
    import icons from './icons';
</script>

<template>
    <button class="search">
        <img class="search_icon" :src="icons['magnifyingGlass']"/>
    </button>
</template>

<style scoped>
    .search{
        background-color: transparent;
        border: none;
        padding: 0px;
    }

    .search_icon{
        width: 15px;
        object-fit: contain;
    }
</style>