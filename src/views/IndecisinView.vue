<!-- Fuente: https://tailwindcomponents.com/component/chat-layout -->
<template>
  <div class="bg-gray-100 h-screen flex flex-col max-w-lg mx-auto">
    <div class="bg-blue-500 p-4 text-white flex justify-between items-center">
      <span>chat 🟢</span>
    </div>
        <div class="w-full text-center mb-2 mt-4 text-gray-600 text-sm">
      ¡Bienvenido! Haz una pregunta que termine con un signo de interrogación (?) y la IA te responderá con sí, no o tal vez.
    </div>

   <ChatMessages :messages = message />

    <MessageBox  @send-message="onMessage($event)" />
  </div>
</template>

<script setup lang="ts">
import ChatMessages from '@/components/chat/ChatMessages.vue';
import MessageBox from '@/components/chat/MessageBox.vue';
import { useChat } from '@/Composables/useChat';
import type { ChatMessage } from '@/interfaces/chat-interface';
import { ref } from 'vue';


 const {message,onMessage} = useChat();


</script>


<style scoped>
.typing-dots {
  display: inline-block;
  width: 32px;
  text-align: center;
}
.typing-dots span {
  display: inline-block;
  width: 6px;
  height: 6px;
  margin: 0 2px;
  background: #888;
  border-radius: 50%;
  animation: blink 1.4s infinite both;
}
.typing-dots span:nth-child(2) {
  animation-delay: 0.2s;
}
.typing-dots span:nth-child(3) {
  animation-delay: 0.4s;
}
@keyframes blink {
  0%, 80%, 100% { opacity: 0.2; }
  40% { opacity: 1; }
}
</style>