<script setup lang="ts">
    import EmojiButton from './EmojiButton';
    import DisplayEmojis from './DisplayEmojis';
    import {ref} from 'vue';
    import {Emojis, Emoji} from '@/Common/Types';

    const emojis = ref<Emojis>([]);

    const handleEmojis = (emojiId : string) : void => {
        let emojiExists = false;

        emojis.value.forEach((emoji : Emoji) => {
            if(emoji.name === emojiId){
                emojiExists = true;
                emoji.quantity += 1;
                emoji.user = '';
            }
        });

        if(!emojiExists)
            emojis.value.push({name: emojiId, quantity: 1});
    }

    
</script>

<template>
    <article class="message">
        <div class="message_owner_image"></div>
        <h1 class="message_owner_name">
            Dele Adeyemi
        </h1>
        <p class="message_dateposted">
            17:31
        </p>
        <p class="message_content">
            From the summer, when we still had the light
        </p>
        <div class="message_buttons">
            <DisplayEmojis v-model="emojis" :handleEmojis="handleEmojis"/>
            <EmojiButton v-model="emojis" :handleEmojis="handleEmojis"/>
        </div>
    </article>
</template>

<style scoped>
    .message{
        display: grid;
        grid-template-columns: auto auto 1fr;
        column-gap: 15px;
        width: 100%;
        height: fit-content;    
    }

    .message_owner_image{
        width: 50px;
        height: 50px;
        border-radius: 15px;
        background-color: blue;
        grid-column: 1/2;
        grid-row: 1/3;
    }

    .message_owner_name{
        margin: 0px;
        color: var(--preset-color-black-1);
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-5-font-size);
        font-weight: 600;
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
        grid-column: 2/3;
        grid-row: 1/2;
    }

    .message_dateposted{
        margin: 0px;
        color: var(--preset-color-grey-3);
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-5-font-size);
        font-weight: var(--preset-text-5-font-weight);
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
    }

    .message_content{
        margin: 0px;
        color: var(--preset-color-black-1);
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-5-font-size);
        font-weight: var(--preset-text-5-font-weight);
        line-height: var(--preset-text-5-line-height);
        grid-column: 2/4;
        grid-row: 2/3;
    }

    .message_buttons{
        display: flex;
        align-items: center;
        gap: 5px;
        grid-row: 3/4;
        grid-column: 2/4;
    }
</style>