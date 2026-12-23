<script setup lang="ts">
    import {ref} from 'vue';
    import Server from './Server';

    const server = ref('tonight');

</script>

<template>
    <ul class="servers">
        <Server :name="'tonight'" :time="'19:00'" v-model="server"/>
        <Server :name="'tomorrow'" :time="'21:00'" v-model="server"/>
        <Server :name="'wed'" :time="'25 nov'" v-model="server"/>
        <Server :name="'fri'" :time="'13 nov'" v-model="server"/>
        <button class="add_server">
            +
        </button>
    </ul>
</template>

<style scoped>
    .servers{
        display: flex;
        flex-direction: column;
        gap: 15px;
        margin: 0px;
        padding: 15px 0px;
        border: none;
        border-top: 1px solid var(--preset-color-grey-1)
    }

    .add_server{
        width: 50px;
        height: 50px;
        border-radius: 15px;
        border: 1px solid var(--preset-color-grey-1);
        background-color: transparent;
        align-self: center;
        color: var(--preset-color-grey-2);
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-4-font-size);
        font-weight: var(--preset-text-4-font-weight);
        line-height: var(--preset-text-4-line-height);
        letter-spacing: var(--preset-text-4-letter-spacing);
        cursor: pointer;
    }
</style>