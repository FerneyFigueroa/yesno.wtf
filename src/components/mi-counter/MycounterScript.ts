import { useCounter } from '@/Composables/useCounter';
import { computed, defineComponent, ref } from 'vue';

export default defineComponent({

    props: {
        value: { type: Number, required: true },
    },
    
    setup(props) {
        
        const {count,SquareCounter} = useCounter(props.value)
        
        const decrement = () => {
            count.value--
        }

        return {
            count,
            SquareCounter,
            decrement

        }

    }
})

