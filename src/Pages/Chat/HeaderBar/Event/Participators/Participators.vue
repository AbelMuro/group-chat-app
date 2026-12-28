<script setup lang="ts">
    import {ref} from 'vue';
    import icons from './icons';
    import {motion} from 'motion-v';

    const going = ref<boolean>(false);

    const handleGoing = () => {
        going.value = !going.value;
    }

</script>

<template>
    <motion.section class="participators" layout>
        <motion.div class="participators_users" layout>
            <div class="users_icon"/>
            <div class="users_icon"/>
            <div class="users_icon"/>
        </motion.div>
        <motion.p class="participators_going" layout>
            11 going
        </motion.p>
        <motion.button layout class="participators_button" @click="handleGoing" :style="going ? {backgroundColor: 'var(--preset-color-green-2)'} : {}">
            <motion.img 
                layout 
                class="check_icon" 
                :src="icons['check']" 
                :initial="{scale: 0, opacity: 0, rotate: '0deg'}"
                :animate="{scale: 1, opacity: 1, rotate: '360deg'}"
                :transition="{delay: 0.2}"
                v-if="going"/>
            <motion.span layout>I'm going</motion.span>
        </motion.button>
    </motion.section>
</template>

<style scoped>
    .participators{
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
    }

    .participators_users{
        position: relative;
        width: 60px;
        height: 30px;
    }

    .users_icon{
        width: 25px;
        height: 25px;
        border-radius: 7px;
        top: 0;
        bottom: 0;
        margin: auto;
        position: absolute;
    }

    .users_icon:nth-of-type(1){
        left: 0px;
        z-index: var(--third-layer);
        background-color: green;
    }

    .users_icon:nth-of-type(2){
        left: 17px;
        z-index: var(--fourth-layer);
        background-color: blue;
    }

    .users_icon:nth-of-type(3){
        left: 35px;
        z-index: var(--fifth-layer);
        background-color: red;
    }

    .participators_going{
        font-family: var(--preset-font-family-2);
        font-size: var(--preset-text-5-font-size);
        font-weight: var(--preset-text-5-font-weight);
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
        color: var(--preset-color-black-1);
        margin: 0px;    
    }

    .participators_button{
        width: fit-content;
        height: 30px;
        border-radius: 5px;
        padding: 0px 10px;
        background-color: var(--preset-color-green-4);
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-5-font-size);
        font-weight: 400;
        line-height: var(--preset-text-5-line-height);
        color: var(--preset-color-white-1);
        border: none;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 10px;
        cursor: pointer;
    }   

    .check_icon{
        width: 15px;
        object-fit: contain;    
    }
</style>