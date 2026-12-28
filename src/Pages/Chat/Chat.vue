<script setup lang="ts">
    import Sidebar from './Sidebar';
    import Menu from './Menu';
    import HeaderBar from './HeaderBar';
    import ChatBox from './ChatBox';
</script>

<template>
    <section class="container">
        <Sidebar/>
        <Menu/>
        <HeaderBar/>
        <ChatBox/>
    </section>
</template>

<style scoped>
    .container{
        display: grid;
        grid-template-columns: auto auto 1fr;
        width: 100%;
        height: 100vh;
    }
</style>