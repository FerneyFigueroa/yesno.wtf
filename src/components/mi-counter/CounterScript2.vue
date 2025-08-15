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

<script lang="ts" src="./MycounterScript.ts">

</script>

<style scoped></style>