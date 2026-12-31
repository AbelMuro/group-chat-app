<script setup lang="ts">
    import {watch} from 'vue';
    import {useMenuSearchStore} from '@/Store';
    import { storeToRefs } from 'pinia';
    import icons from './icons';

    const store = useMenuSearchStore();
    const {search} = storeToRefs(store);
    const {updateSearch} = store;

    watch(search, (newSearch) => {
        updateSearch(newSearch);
    }, {flush: 'post'})

</script>

<template>
    <search class="search">
        <input type="text" class="search_input" placeholder="Search Lockside Runners" v-model="search"/>
        <img class="search_icon" :src="icons['search']"/>
    </search>
</template>

<style scoped>
    .search{
        width: 100%;
        position: relative;
        padding: 0px 10px;
    }

    .search_input{
        border: none;
        width: 100%;
        height: 40px;
        border-radius: 5px;
        padding: 5px 5px 5px 45px;
        background-color: var(--preset-color-green-1);
        border: 1px solid transparent;
        color: var(--preset-color-white-1);
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-5-font-size);
        font-weight: var(--preset-text-5-font-weight);
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
    }

    .search_input:focus{
        outline: none;
        border-color: var(--preset-color-green-3);
    }

    .search_input::placeholder{
        color: var(--preset-color-white-2);
    }

    .search_icon{
        width: 25px;
        object-fit: contain;
        position: absolute;
        top: 0;
        bottom: 0;
        left: 20px;
        margin: auto;
    }
</style>