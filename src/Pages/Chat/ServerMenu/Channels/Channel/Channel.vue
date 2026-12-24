<script setup lang="ts">

</script>

<template>
    <li class="channel">
        <button>
            <span class="permission">
                #
            </span>
            thursday-run
            <div class="notification">
                4
            </div>
        </button>
    </li>
</template>

<style scoped>
    .channel{
        width: 100%;
    }

    .channel > button{
        width: 100%;
        height: fit-content;
        padding: 10px 20px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        gap: 15px;
        border: none;
        text-align: left;
        background-color: transparent;
        color: var(--preset-color-white-1);
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-5-font-size);
        font-weight: 500;
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
        position: relative;
        cursor: pointer;
    }

     .channel > button:hover{
        background-color: var(--preset-color-green-3);
     }

    .permission{
        font-family: var(--preset-font-family-2);
    }

    .notification{
        position: absolute;
        top: 0;
        bottom: 0;
        right: 15px;
        margin: auto;
        min-width: 20px;
        width: fit-content;
        text-align: center;
        height: 20px;
        border-radius: 100%;
        background-color: var(--preset-color-yellow-1);
        color: var(--preset-color-black-1);
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-5-font-size);
        font-weight: 400;
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
    }

</style>