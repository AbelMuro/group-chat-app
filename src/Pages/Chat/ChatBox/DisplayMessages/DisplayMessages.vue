<script setup lang="ts">
    import Message from './Message';
</script>

<template>
    <section class="messages">
        <Message/>
    </section>
</template>

<style scoped>
    .messages{
        width: 100%;
        height: calc(100vh - 164.8px - 100px - 25px);
    }
</style>