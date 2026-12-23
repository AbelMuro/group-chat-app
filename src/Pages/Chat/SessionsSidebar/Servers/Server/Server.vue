<script setup lang="ts">
    import { computed } from 'vue';

    type Props = {
        name: string,
        time: string
    }
    type State = {
        server: string
    }
    const {name, time} = defineProps<Props>();
    const server = defineModel<State>();
    const selectedImageStyles = computed(() => {
        return server.value === name ? {borderColor: 'var(--preset-color-yellow-1)'} : {};
    })
    const selectedTitleStyles = computed(() => {
        return server.value === name ? {color: 'var(--preset-color-yellow-1)'} : {}
    })

    const handleServer = () => {
        server.value = name;
    }
</script>

<template>
    <article class="server" @click="handleServer">
        <div class="selected_line"/>
        <div class="server_image" :style="selectedImageStyles">
        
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
        display: flex;
        flex-direction: column;
        gap: 5px;
        align-items: center;
        cursor: pointer;
    }

    .server_image{
        width: 50px;
        height: 50px;
        border-radius: 15px;
        background-color: green;
        border: 2px solid transparent;
        background-clip: content-box;
        padding: 3px;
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
        width: 3px;
        height: 6px;
        border-top-right-radius: 4px;
        border-bottom-right-radius: 4px;
        color: var(--preset-color-white-1);
    }
</style>