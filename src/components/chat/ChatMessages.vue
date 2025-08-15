<template>
     <div ref="chatRef" class="flex-1 overflow-y-auto p-4">
      <div class="flex flex-col space-y-2">
        <!-- Messages go here -->
       <ChatBubble
       v-for="message in messages" 
       key="message.id"
       :is-mine="message.isMine" 
       :message="message.message"
       :image="message.image" />
        
      </div>
    </div>
</template>

<script setup lang="ts">
import type { ChatMessage } from '@/interfaces/chat-interface';
import ChatBubble from './ChatBubble.vue';
import { ref, watch } from 'vue';

interface Props{
    messages: ChatMessage[]
}


const props = defineProps<Props>();
const chatRef = ref<HTMLDivElement| null>(null);


// Función para ir al final del chat
const scrollToBottom = () => {
  setTimeout(() => {
    chatRef.value?.scrollTo({
      top: chatRef.value.scrollHeight,
      behavior: 'smooth'
    });
  }, 50); // pequeño delay para que Vue renderice antes
};

// Observa cambios en messages
watch(() => props.messages, scrollToBottom, { deep: true });

// Si tienes una función de envío, la llamas así:
const sendMessage = (newMessage: ChatMessage) => {
  props.messages.push(newMessage); // o el método que uses
  scrollToBottom(); // desplazarte al final inmediatamente
};


</script>