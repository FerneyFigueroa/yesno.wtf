import { computed, ref } from "vue";

export const useCounter = (initialvalue:number = 5) => {

    const count = ref(initialvalue);
    
    const SquareCounter = computed(() => count.value * count.value);
     const decrement = () => {
        count.value--
    }


    return {
        count,
        SquareCounter,
        decrement
    }
}

