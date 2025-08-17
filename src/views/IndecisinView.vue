<!-- Fuente: https://tailwindcomponents.com/component/chat-layout -->
<template>
  <div class="bg-gray-100 h-[100dvh] flex flex-col max-w-lg mx-auto min-h-0">

    <div class="bg-gradient-to-r from-blue-500 to-indigo-500 
            p-4 text-white flex justify-between items-center shadow-md">
      <span class="font-semibold">chat 🟢</span>
    </div>
         <!-- Mensaje inicial -->
    <div 
    v-if="message.length === 0" 
     class="w-full text-center mb-2 mt-4 text-green-400 text-sm">
      ¡Bienvenido! Haz una pregunta que termine con un signo de interrogación (?) y la IA te responderá con sí, no o tal vez.
    </div>

   <ChatMessages :messages = message />

   
     <!-- Input fijo abajo -->
    
      <MessageBox @send-message="onMessage($event)" />
  
  </div>
</template>

<script setup lang="ts">
import ChatMessages from '@/components/chat/ChatMessages.vue';
import MessageBox from '@/components/chat/MessageBox.vue';
import { useChat } from '@/Composables/useChat';



 const {message,onMessage} = useChat();


</script>


