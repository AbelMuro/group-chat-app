<script setup lang="ts">
    import {ref} from 'vue';
    import icons from './icons';

    const message = ref<string>('');

    const handleSubmit = (e : SubmitEvent) => {
        try{
            e.preventDefault();            
        }
        catch(error: any){
            const message = error.message;
            console.log(message);
        }

    }
</script>

<template>
    <form class="message" @submit="handleSubmit">
        <textarea v-model="message" class="message_input" placeholder="Message #thursday-run"/>
        <button class="attach_button" type="button">
            <img class="attach_icon" :src="icons['clip']"/>
        </button>

        <button class="emoji_button" type="button">
            <img class="emoji_icon" :src="icons['smile']">
        </button>
        <button class="submit">
            <img class="arrow" :src="icons['arrow']">
        </button>
    </form>
</template>

<style scoped>
    .message{
        position: relative;
    }

    .message_input{
        width: 100%;
        height: 100px;
        padding: 15px 15px 30px 15px;
        border-radius: 10px;
        border: 1px solid var(--preset-color-grey-3);
        resize: none;
        font-family: var(--preset-font-family-1);
        font-size: var(--preset-text-5-font-size);
        font-weight: var(--preset-text-5-font-weight);
        line-height: var(--preset-text-5-line-height);
        letter-spacing: var(--preset-text-5-letter-spacing);
    }

    .message_input::placeholder{
        color: var(--preset-color-grey-2);
    }

    .message_input:focus{
        outline: none;
        border-color: var(--preset-color-white-3)
    }

    .attach_button{
        background-color: transparent;
        border: none;
        padding: 0px;
        cursor: pointer;
        position: absolute;
        bottom: 15px;
        left: 15px;
    }

    .attach_icon{
        width: 20px;
        object-fit: contain;
    }

    .emoji_button{
        background-color: transparent;
        border: none;
        padding: 0px;
        cursor: pointer;
        position: absolute;
        bottom: 15px;
        left: 45px;
    }

    .emoji_icon{
        width: 20px;
        object-fit: contain;
    }

    .submit{
        width: 40px;
        height: 40px;
        border-radius: 10px;
        border: none;
        background-color: var(--preset-color-green-2);
        position: absolute;
        cursor: pointer;
        right: 15px;
        bottom: 15px;
    }

    .submit:hover{
        background-color: var(--preset-color-green-3);
    }

    .submit:active{
        background-color: var(--preset-color-green-4);
    }

    .arrow{
        width: 25px;
        object-fit: contain;
    }
</style>