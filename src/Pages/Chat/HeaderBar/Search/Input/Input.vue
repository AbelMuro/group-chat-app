<script setup lang="ts">
    import {useChatSearchStore} from '@/Store';
    import { storeToRefs } from 'pinia';

    const store = useChatSearchStore();
    const {search} = storeToRefs(store);
    const {updateSearch} = store;

    const handleInput = (e: InputEvent) => {
        const target = e.target as HTMLInputElement;
        updateSearch(target.value);
    }

</script>

<template>
    <form class="form">
        <input type="text" class="input" :value="search" @input="handleInput"/>
    </form>
</template>

<style scoped>
    .form{
        position: relative;
    }

    .input{
        width: 100px;
        height: 30px;
        border-radius: 10px;
        border: 2px solid var(--preset-color-green-2);
        padding: 5px;
        color: var(--preset-color-black-1);
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-5-font-size);
        font-weight: var(--preset-text-5-font-weight);
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
    }

    .input:focus{
        outline: none;
    }
</style>