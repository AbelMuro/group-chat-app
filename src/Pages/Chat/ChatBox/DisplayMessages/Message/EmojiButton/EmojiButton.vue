<script setup lang="ts">
    import {motion, AnimatePresence} from 'motion-v';
    import {ref, onMounted, onBeforeUnmount} from 'vue';
    import icons from '../icons';
    import {Emojis} from '@/Common/Types';

    type Props = {
        handleEmojis: (emojiId: string) => void
    }

    const open = ref<boolean>(false);
    const emojis = defineModel<Emojis>();
    const {handleEmojis} = defineProps<Props>();

    const handleOpen = () => {
        open.value = !open.value;
    }

    const handleClick = (e: MouseEvent) => {
        const target = e.target as HTMLElement;

        if(!target.classList.contains('emoji_button') && 
           !target.classList.contains('emoji_smile') &&
           !target.classList.contains('dialog') &&
           !target.classList.contains('dialog_button'))
                open.value = false;
    }


    onMounted(() => {
        document.addEventListener('click', handleClick)
    })

    onBeforeUnmount(() => {
        document.removeEventListener('click', handleClick);
    })

</script>

<template>
    <button class="emoji_button"  @click="handleOpen">  
        <img class="emoji_smile" :src="icons['smile']"/>
        <AnimatePresence>
            <motion.dialog 
                class="dialog" 
                :open="true" 
                v-if="open"
                :initial="{scale: 0}"
                :animate="{scale: 1}"
                :exit="{scale: 0}"
                >
                <button class="dialog_button" v-for="([key, value]) in Object.entries(icons)" @click="() => handleEmojis(key)">
                    <img :src="value"/>
                </button>
            </motion.dialog>
        </AnimatePresence>
    </button>
</template>

<style scoped>
    .emoji_button{
        width: fit-content;
        height: 23px;
        padding: 3px 5px;
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 35px;
        background-color: transparent;
        border: 1px solid var(--preset-color-grey-2);
        cursor: pointer;
        position: relative;
    }

    .emoji_smile{
        width: 15px;
        object-fit: contain;
    }

    .dialog{
        width: fit-content;
        height: fit-content;
        padding: 15px;
        border-radius: 25px;
        border: 1px solid var(--preset-color-grey-2);
        background-color: var(--preset-color-white-1);
        display: grid;
        grid-template-columns: repeat(10, auto);
        gap: 5px;
        position: absolute;
        bottom: 30px;
        right: -100px
    }

    .dialog_button{
        background-color: transparent;
        border: none;
        padding: 0px;
        cursor: pointer;
    }

    .dialog_button > img{
        width: 25px;
        object-fit: contain;
    }

</style>