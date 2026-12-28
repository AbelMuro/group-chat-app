<script setup lang="ts">
    import {motion} from 'motion-v';


</script>

<template>
    <section class="typing">
        <motion.div class="dots">
            <motion.div 
                class="dot" 
                :initial="{y: 0}"
                :animate="{y: [5, 0, -5, 0,  5]}"
                :transition="{repeat: Infinity, repeatType: 'loop'}"
                />
            <motion.div 
                class="dot"
                :initial="{y: 0}"
                :animate="{y: [5, 0, -5, 0,  5]}"
                :transition="{repeat: Infinity, repeatType: 'loop', delay: 0.2}"
                />
            <motion.div 
                class="dot"
                :initial="{y: 0}"
                :animate="{y: [5, 0, -5, 0,  5]}"
                :transition="{repeat: Infinity, repeatType: 'loop', delay: 0.4}"
                />
        </motion.div>
        <p class="user_typing">
            Gareth Pryce is Typing ...
        </p>
    </section>
</template>

<style scoped>
    .typing{
        width: fit-content;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 15px;
    }

    .dots{
        width: 60px;
        height: 25px;
        border-radius: 15px;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 5px;
        background-color: var(--preset-color-green-7);
    }

    .dot{
        width: 8px;
        height: 8px;
        border-radius: 100%;
        background-color: var(--preset-color-green-4);
    }

    .user_typing{
        color: var(--preset-color-grey-2);
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-6-font-size);
        font-weight: var(--preset-text-6-font-weight);
        line-height: var(--preset-text-6-line-height);
        letter-spacing: var(--preset-text-6-letter-spacing);
        margin: 0px;
    }
</style>