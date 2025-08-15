<template>
    <section>
        <h1>counter: {{ count }}</h1>
        <h2>Square: {{ SquareCounter }}</h2>


        <div>
            <button @click="count++">incrementar</button>
            <button @click="decrement">Decrementar</button>
        </div>

    </section>

</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { useCounter } from '@/Composables/useCounter';

const {count,SquareCounter,decrement} = useCounter(10)

   export default  defineComponent({
    props: {
        value: { type: Number, required: true },
    },

     setup(props) {
   

    // const counter = ref(props.value);
    // const squareCounter = computed(() => counter.value * counter.value);

    return {
      count,
      SquareCounter,
      decrement,
    };
     }
     
})




</script>

<style scoped></style>