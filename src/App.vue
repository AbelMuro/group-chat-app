<script setup lang="ts">
    import Chat from './Pages/Chat';

    /* 
        this is where i left off, i need to finish the <Announcement/> components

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
        --preset-color-black-1: #131418ff;
        --preset-color-black-2: #0e1e19ff;

        --preset-color-green-1: #113e2aff;
        --preset-color-green-2: #1f4a36;
        --preset-color-green-3: #256347;
        --preset-color-green-4: #1e724c;
        --preset-color-green-5: #237b53;
        --preset-color-green-6: #40e57fff;
        --preset-color-green-selected: #2e5b46ff;
        

        --preset-color-yellow-1: #fdde01;

        --preset-color-grey-1: rgb(65, 65, 65);
        --preset-color-grey-2: rgb(147, 147, 147);
        --preset-color-grey-3: #989a99ff;
        --preset-color-grey-4: #ebedecff;


        --preset-color-white-1: #fefeff;
        --preset-color-white-2: #92b8a6;
        --preset-color-white-3: #2a5541ff;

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
        --preset-text-3-line-height: 3rem;
        --preset-text-3-letter-spacing: 0px;

        --preset-text-4-font-size: 1.6rem;
        --preset-text-4-font-weight: 300;
        --preset-text-4-line-height: 1.8rem;
        --preset-text-4-letter-spacing: 0px;

        --preset-text-5-font-size: 1rem;
        --preset-text-5-font-weight: 300;
        --preset-text-5-line-height: 1.1rem;
        --preset-text-5-letter-spacing: 0px;

        --preset-text-6-font-size: 0.7rem;
        --preset-text-6-font-weight: 300;
        --preset-text-6-line-height: 1rem;
        --preset-text-6-letter-spacing: 0px;

        --first-layer: 1;
        --second-layer: 25;
        --third-layer: 50;
        --fourth-layer: 75;
        --fifth-layer: 100;

    }
</style>