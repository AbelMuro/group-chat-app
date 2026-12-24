<script setup lang="ts">
    import ServersSidebar from './ServersSidebar';
    import ServerMenu from './ServerMenu';
</script>

<template>
    <section class="container">
        <ServersSidebar/>
        <ServerMenu/>
    </section>
</template>

<style scoped>
    .container{
        display: flex;
        width: 100%;
        height: 100vh;
    }
</style>