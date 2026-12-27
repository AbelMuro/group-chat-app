<script setup lang="ts">
    import Search from './Search';
    import OnlineUsers from './OnlineUsers';
    import Pins from './Pins';
    import Announcement from './Announcement';
</script>

<template>
    <header class="header">
        <h1 class="header_title">
            <span>#</span> 
            thursday-run 
        </h1>   
        <h3 class="header_desc">
            Every Thursday, every pace. The route goes up by 5pm
        </h3>
        <section class="header_misc">
            <Search/>
            <OnlineUsers/>
            <Pins/>
        </section>
        <Announcement/>
        <div class="header_data">

        </div>
    </header>
</template>

<style scoped>
     .header{
        width: 100%;
        height: 150px;
        padding: 25px;
        background-color: white;
        border-bottom: 1px solid var(--preset-color-grey-4);
        display: grid;
        grid-template-columns: auto 1fr auto;
        align-content: start;
        gap: 15px;
    }

    .header_title{
        width: 100%;
        height: fit-content;
        margin: 0px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px
    }

    .header_title{
        color: var(--preset-color-black-2);
        font-family: var(--preset-font-family-2);
        font-size: var(--preset-text-3-font-size);
        font-weight: var(--preset-text-3-font-weight);
        line-height: var(--preset-text-3-line-height);
        letter-spacing: var(--preset-text-3-letter-spacing);
    }

    .header_title > span{
        color: var(--preset-color-green-1);
    }

    .header_desc{
        margin: 0px;
        color: var(--preset-color-grey-3);
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-5-font-size);
        font-weight: 400;
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
        grid-column: 2/3;
        grid-row: 1/2;
        align-self: center;
    }

    .header_misc{
        width: 100px;
        height: fit-content;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 20px;
        grid-column: 3/4;
        grid-row: 1/2;
        align-self: center;
    }

    .header_data{
        grid-column: 1/4;
        grid-row: 2/3;
    }

</style>