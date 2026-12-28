<script setup lang="ts">
    import icons from '@/../public/icons';
    import Servers from './Servers';
</script>

<template>
    <aside class="sidebar">
        <img class="logo" :src="icons['logo']"/>
        <Servers/>
    </aside>
</template>

<style scoped>
    .sidebar{
        width: 100px;
        height: 100vh;
        background-color: var(--preset-color-black-1);
        display: flex;
        flex-direction: column;
        gap: 15px;
        padding: 25px 0px;
        flex-shrink: 0;
        grid-column: 1/2;
        grid-row: 1/3;
    }

    .logo{
        width: 40px;
        object-fit: contain;
        filter: invert(100%);
        align-self: center;
    }
</style>