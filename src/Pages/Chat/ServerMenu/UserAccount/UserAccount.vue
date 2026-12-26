<script setup lang="ts">
    import DisplayUserImage from '@/Common/Components/DisplayUserImage';
</script>

<template>
    <article class="user">
        <div class="user_image">
            <DisplayUserImage dimensions="40px"/>
        </div>
        <h2 class="user_name">
            Ines Duarte
        </h2>
        <p class="user_status">
            Tapering for Sunday
        </p>
    </article>
</template>

<style scoped>
    .user{
        width: 100%;
        height: 70px;
        padding: 10px;
        border-top: 1px solid var(--preset-color-white-3);
        display: grid;
        grid-template-columns: auto 1fr;
        column-gap: 15px;
        row-gap: 0px
    }

    .user_image{
        grid-column: 1/2;
        grid-row: 1/3;
        align-self: center;
        justify-self: center;
    }

    .user_name{
        margin: 0px;
        color: var(--preset-color-white-1);
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-5-font-size);
        font-weight: 600;
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
        grid-column: 2/3;
        grid-row: 1/2;
    }

    .user_status{
        margin: 0px;
        color: var(--preset-color-white-2);
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-5-font-size);
        font-weight: 400;
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
        grid-column: 2/3;
        grid-row: 2/3;
    }
</style>
