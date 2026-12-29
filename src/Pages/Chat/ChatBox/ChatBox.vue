<script setup lang="ts">
    import EnterMessage from './EnterMessage';
    import UserTypingNotification from './UserTypingNotification';
    import DisplayMessages from './DisplayMessages';
</script>

<template>
    <section class="chat">
        <DisplayMessages/>
        <UserTypingNotification/>
        <EnterMessage/>
    </section>
</template>

<style scoped>
    .chat{
        width: 100%;
        height: calc(100vh - 164.8px);
        padding: 25px;
        display: flex;
        flex-direction: column;
        grid-column: 3/4;
        grid-row: 2/3;
        gap: 10px;
    }

</style>


