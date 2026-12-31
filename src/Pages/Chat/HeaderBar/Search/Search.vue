<script setup lang="ts">
    import {ref, onMounted, onUnmounted} from 'vue';
    import icons from './icons';
    import Input from './Input';

    const open = ref<boolean>(false);

    const handleOpen = () => {
        open.value = !open.value;
    }

    const handleClick = (e : MouseEvent) => {
        const target = e.target as HTMLElement;

        if(!target.classList.contains('form') && 
           !target.classList.contains('input') &&
           !target.classList.contains('search') &&
           !target.classList.contains('search_icon'))
        open.value = false;
    }

    onMounted(() => {
        document.addEventListener('click', handleClick);
    });

    onUnmounted(() => {
        document.removeEventListener('click', handleClick);
    })
</script>

<template>
    <button class="search" @click="handleOpen" v-if="!open">
        <img class="search_icon" :src="icons['magnifyingGlass']"/>
    </button>
    <Input v-else/>
</template>

<style scoped>
    .search{
        background-color: transparent;
        border: none;
        padding: 0px;
        cursor: pointer;
    }

    .search_icon{
        width: 15px;
        object-fit: contain;
    }
</style>