<script setup lang="ts">
import Counter from './components/Counter.vue';
import CounterScript from './components/CounterScript.vue';
import CounterScript2 from './components/mi-counter/CounterScript2.vue';

</script>

<template>
      <h1 class="text-3xl font-bold underline">
    Mi primera app
  </h1>

    
    <hr>
    <Counter :value="1" text="ferner" />
    <hr>
    <CounterScript :value="2" text="ferner"/>
    <hr>
    <CounterScript2 :value="3"/>


    
</template>