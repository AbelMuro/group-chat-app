<script setup lang="ts">
    import EmojiButton from './EmojiButton';
    import DisplayEmojis from './DisplayEmojis';
    import {useIntersectionObserver} from '@/Common/Hooks';
    import {ref} from 'vue';
    import type {Emojis, Emoji, Message} from '../../../../../Common/Types';


    const {id, name, datePosted, message, read} = defineProps<Message>();
    const lastUnreadMessageId = defineModel<string>();
    const emojis = ref<Emojis>([]);
    const target = useIntersectionObserver((entries : Array<IntersectionObserverEntry>) => {
        entries.forEach((entry : any) => {
            if(read) 
                return;
            else if(entry.isIntersecting){
                console.log('in viewport')
            }
            else{
            
            }
        })
    }, {threshold: 0.5});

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
            emojis.value.push({name: emojiId, quantity: 1, user: ''});
    }

    
</script>

<template>
    <article class="message" :ref="(ref) => {target = ref}">
        <div class="message_owner_image"></div>
        <h1 class="message_owner_name">
            {{name}}
        </h1>
        <p class="message_dateposted">
            {{datePosted}}
        </p>
        <p class="message_content">
           {{message}}
        </p>
        <div class="message_buttons">
            <DisplayEmojis v-model="emojis" :handleEmojis="handleEmojis"/>
            <EmojiButton v-model="emojis" :handleEmojis="handleEmojis"/>
        </div>
    </article>
    <div class="new_message" v-if="id === lastUnreadMessageId">
        <hr class="new_line"/>
        <div class="new">
            NEW
        </div>
    </div>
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

    .new_message{
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .new_line{
        width: 95%;
        height: 3px;
        border-radius: 10px;
        background-color: var(--preset-color-yellow-1);
        border: none;
        padding: 0px;
        margin: 0px;
    }

    .new{
        padding: 5px;
        border-radius: 10px;
        color: var(--preset-color-black-1);        
        background-color: var(--preset-color-yellow-1);  
        font-family: var(--preset-font-family-2);
        font-size: var(--preset-text-5-font-size);
        font-weight: 500;
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
    }
    
</style>