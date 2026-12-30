<script setup lang="ts">
    import { computed } from 'vue';
    import { storeToRefs } from 'pinia';
    import {useServerStore} from '@/Store';
    import {motion} from 'motion-v';

    type Props = {
        name: string,
        time: string
    }
    const {name, time} = defineProps<Props>();
    const store = useServerStore();
    const {serverId} = storeToRefs(store);
    const {updateServer} = store;

    const selectedImageStyles = computed(() => {
        return serverId.value === name ? {borderColor: 'var(--preset-color-yellow-1)'} : {};
    })
    const selectedTitleStyles = computed(() => {
        return serverId.value === name ? {color: 'var(--preset-color-yellow-1)'} : {}
    })

    const handleServer = () => {
       updateServer(name);
    }
</script>

<template>
    <article class="server" @click="handleServer">
        <motion.div v-if="serverId === name" class="selected_line" layoutId="line"/> 
        <div class="server_image" :style="selectedImageStyles">
            <div v-if="false" class="dot"/> 
        </div>
        <p class="server_title" :style="selectedTitleStyles">
            {{name}}
        </p>
        <p class="server_time">
            {{time}}
        </p>
    </article>
</template>

<style scoped>
    .server{
        width: 100%;
        height: fit-content;
        display: flex;
        flex-direction: column;
        gap: 5px;
        align-items: center;
        cursor: pointer;
        position: relative;
    }

    .server_image{
        width: 50px;
        height: 50px;
        border-radius: 15px;
        background-color: green;
        border: 2px solid transparent;
        background-clip: content-box;
        padding: 3px;
        position: relative;
    }

    .server_title{
        font-family: var(--preset-font-family-2);
        font-size: var(--preset-text-5-font-size);
        font-weight: var(--preset-text-5-font-weight);
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
        color: var(--preset-color-white-1);   
        margin: 0px;
        text-transform: uppercase;
    }

    .server_time{
        font-family: var(--preset-font-family-2);
        font-size: var(--preset-text-5-font-size);
        font-weight: var(--preset-text-5-font-weight);
        letter-spacing: var(--preset-text-5-letter-spacing);
        line-height: var(--preset-text-5-line-height);
        color: var(--preset-color-grey-2);
        margin: 0px;
    }

    .selected_line{
        width: 5px;
        height: 37px;
        border-top-right-radius: 4px;
        border-bottom-right-radius: 4px;
        background-color: var(--preset-color-white-1);
        position: absolute;
        top: 7px;
        left: 0px;
        z-index: var(--fourth-layer);
    }

    .dot{
        width: 12px;
        height: 12px;
        border-radius: 100%;
        background-color: var(--preset-color-white-1);
        border: 3px solid black;
        position: absolute;
        top: 0px;
        right: 0px;
    }
</style>