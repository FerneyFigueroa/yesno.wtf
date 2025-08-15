import { sleep } from "@/helpers/sleep";
import type { ChatMessage } from "@/interfaces/chat-interface";
import type { YesnoteResponse } from "@/interfaces/yes-not";
import { ref } from "vue";

export const useChat = () => {
    const getResponse = async () => {
        const resp = await fetch('https://yesno.wtf/api');
        const data = (await resp.json()) as YesnoteResponse;
        return data;
    }

    const message = ref<ChatMessage[]>([




        // {
        //     id: new Date().getTime(),
        //     message: 'hola ferney',
        //     isMine: true,

        // },
        // {
        //     id: new Date().getTime(),
        //     message: 'nono',
        //     isMine: false,
        //     image: 'https://yesno.wtf/assets/yes/3-422e51268d64d78241720a7de52fe121.gif'
        // }



    ]);

    const onMessage = async (text: string) => {

        if (text.length === 0) return;
        // Emitir el mensaje al componente padre
         // Mensaje del usuario
        message.value.push({
            id: new Date().getTime(),
            isMine: true,
            message: text,
        })
        // evaluar si termina?
        if (!text.endsWith('?')) return;

          // Mensaje temporal "escribiendo..."
        const typingId = new Date().getTime() + 1;
        message.value.push({
            id: typingId,
            isMine: false,
            message: '...',
        });
        // Simular un retraso de respuesta
        await sleep(1.6)
      
        const { answer, image } = await getResponse();

        // Quitar el mensaje "escribiendo..."
        message.value = message.value.filter(m => m.id !== typingId);


        // Emitir el mensaje al componente padre
        message.value.push({
            id: new Date().getTime(),
            isMine: false,
            message: answer,
            image: image
        })

    }

    return {
        message,
        onMessage
    }
}