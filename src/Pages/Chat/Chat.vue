<script setup lang="ts">
    import Sidebar from './Sidebar';
    import Menu from './Menu';
    import HeaderBar from './HeaderBar';
</script>

<template>
    <section class="container">
        <Sidebar/>
        <Menu/>
        <HeaderBar/>
    </section>
</template>

<style scoped>
    .container{
        display: flex;
        width: 100%;
        height: 100vh;
    }
</style>