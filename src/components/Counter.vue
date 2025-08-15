<template>
    <section>
        <h1>counter: {{ count }}</h1>
        <h2>Square: {{ SquareCounter }}</h2>
        <h3>{{ text }}</h3>
       
        <div>
            <button @click="count++">incrementar</button>
            <button @click="decrement">Decrementar</button>
        </div>

    </section>

</template>

<script lang="ts" setup>
import { useCounter } from '@/Composables/useCounter';


const {count,SquareCounter,decrement} = useCounter(10)

interface Props{
    value:number;
    text:string;
}

const props = defineProps<Props>();





</script>

<style scoped>

</style>