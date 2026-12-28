<script setup lang="ts">
    import Participators from './Participators';
</script>

<template>
    <section class="event">
        <div class="event_details">
            <p class="event_date">
                Tonight
            </p>
            <div class="divider"/>
            <p class="event_time">
                In 45 Min
            </p>
        </div>
        <Participators/>
    </section>
</template>

<style scoped>
    .event{
        width: 100%;
        height: fit-content;
        background-color: var(--preset-color-green-7);
        border-radius: 5px;
        padding: 10px;
        display: flex;
        gap: 15px;
        align-items: center;
        justify-content: space-between;
        grid-column: 1/4;
        grid-row: 2/3;
    }

    .event_details{
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 15px;
    }

    .event_date{
        color: white;
        margin: 0px;
        background-color: var(--preset-color-green-2);
        border-radius: 5px;
        padding: 5px;
        font-family: var(--preset-font-family-2);
        font-size: var(--preset-text-5-font-size);
        font-weight: var(--preset-text-5-font-weight);
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
    }

    .divider{
        width: 1px;
        height: 25px;
        background-color: var(--preset-color-green-8);
    }
    
    .event_time{
        font-family: var(--preset-font-family-2);
        font-size: var(--preset-text-5-font-size);
        font-weight: var(--preset-text-5-font-weight);
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
        color: var(--preset-color-black-1);
        margin: 0px;
    }
</style>