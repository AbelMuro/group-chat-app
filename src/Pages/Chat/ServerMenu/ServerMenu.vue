<script setup lang="ts">
    import SearchBar from './SearchBar';
    import Channels from './Channels';
</script>

<template>
    <menu class="menu">
        <header class="menu_header">
            <div class="server_icon" />
            <h1 class="server_name">
                Lockside Runners
            </h1>
            <p class="server_members">
                12 members
            </p>
        </header>
        <SearchBar/>
        <Channels/>
    </menu>
</template>

<style scoped>
    .menu{
        width: 300px;
        height: 100vh;
        padding: 10px;
        margin: 0px;
        display: flex;
        flex-direction: column;
        gap: 15px;
        background-color: var(--preset-color-green-1);
    }

    .menu_header{
        width: 100%;
        display: grid;
        grid-template-columns: auto 1fr;
        padding: 10px;
        column-gap: 10px;
        row-gap: 0px;
    }

    .server_icon{
        width: 45px;
        height: 45px;
        background-color: var(--preset-color-yellow-1);
        border-radius: 10px;
        grid-column: 1/2;
        grid-row: 1/3;
        align-self: center;
        
    }

    .server_name{
        font-family: var(--preset-font-family-2);
        font-size: var(--preset-text-4-font-size);
        font-weight: var(--preset-text-4-font-weight);
        line-height: var(--preset-text-4-line-height);
        letter-spacing: var(--preset-text-4-letter-spacing);
        color: var(--preset-color-white-1);
        grid-column: 2/3;
        grid-row: 1/2;
        margin: 0px;
    }

    .server_members{
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-5-font-size);
        font-weight: var(--preset-text-5-font-weight);
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
        margin: 0px;
        color: var(--preset-color-white-2);
    }
</style>