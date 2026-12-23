<script setup lang="ts">
    import Chat from './Pages/Chat';

    /* 
        this is where i left off, i need to dispatch an action to the useServerStore in pinia

    */
</script>

<template>
    <Chat/>
</template>

<style>
    * {
        box-sizing: border-box;
        transition: all 0.2s linear, opacity 0s, transform 0s;
    }

    body, html{
        margin: 0px;
    }


    @font-face {
        font-family: 'roboto';
        src: url('../public/fonts/Roboto.ttf') format('truetype');
    }    

    @font-face{
        font-family: 'bebas neue';
        src: url('../public/fonts/BebasNeue.ttf') format('truetype');
    }

    :root {
        --preset-color-black-1: rgb(0, 2, 19);

        --preset-color-green-1: rgb(0, 82, 0);
        --preset-color-green-2: rgb(143, 192, 143);

        --preset-color-yellow-1: rgb(206, 206, 3);

        --preset-color-grey-1: rgb(65, 65, 65);
        --preset-color-grey-2: rgb(147, 147, 147);

        --preset-color-white-1: rgb(216, 216, 216);

        --preset-font-family-1: 'roboto';
        --preset-font-family-2: 'bebas neue';
        
        --preset-text-1-font-size: 5rem;
        --preset-text-1-font-weight: 800;
        --preset-text-1-line-height: 3rem;
        --preset-text-1-letter-spacing: 0px;

        --preset-text-2-font-size: 4rem;
        --preset-text-2-font-weight: 700;
        --preset-text-2-line-height: 2.5rem;
        --preset-text-2-letter-spacing: 0px;

        --preset-text-3-font-size: 3rem;
        --preset-text-3-font-weight: 600;
        --preset-text-3-line-height: 2rem;
        --preset-text-3-letter-spacing: 0px;

        --preset-text-4-font-size: 2rem;
        --preset-text-4-font-weight: 300;
        --preset-text-4-line-height: 1.5rem;
        --preset-text-4-letter-spacing: 0px;

        --preset-text-5-font-size: 1rem;
        --preset-text-5-font-weight: 300;
        --preset-text-5-line-height: 1rem;
        --preset-text-5-letter-spacing: 0px;

        --preset-text-6-font-size: 0.7rem;
        --preset-text-6-font-weight: 300;
        --preset-text-6-line-height: 1rem;
        --preset-text-6-letter-spacing: 0px;

    }
</style>