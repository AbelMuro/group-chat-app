<script setup lang="ts">
    import {Emojis} from '@/Common/Types';
    import icons from '../icons';

    type Props = {
        handleEmojis: (emojiId: string) => void
    }

    const emojis = defineModel<Emojis>();
    const {handleEmojis} = defineProps<Props>();

</script>

<template>
    <button class="emoji" v-for="({name, quantity}) in emojis" @click="() => handleEmojis(name)">
        <img :src="icons[name]"/>
        {{quantity}}
    </button>
</template>

<style scoped>
    .emoji{
        width: fit-content;
        height: 23px;
        padding: 3px 9px;
        background-color: transparent;
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 15px;
        gap: 5px;
        border: 1px solid var(--preset-color-grey-2);
        cursor: pointer;
        color: var(--preset-color-black-1);
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-5-font-size);
        font-weight: 400;
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
    }

    .emoji > img{
        width: 15px;
        object-fit: contain;
    }
</style>