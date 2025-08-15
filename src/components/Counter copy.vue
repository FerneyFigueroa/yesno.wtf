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
import { computed, ref } from 'vue';


// const props= defineProps({
//     value:{type:Number, required:true}
// })

///codigo mas ligero

interface Props{
    value:number;
    text:string;
}
// const props = defineProps<{
//     value:number;
// }>();

const props = defineProps<Props>();

const count = ref(props.value);
const SquareCounter = computed(() => count.value * count.value);

const decrement = ()=>{
    count.value--
}




</script>

<style scoped>

</style>