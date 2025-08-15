<template>
  <div class="bg-gray-100 min-h-screen flex flex-col w-full sm:max-w-lg mx-auto">
    <div class="bg-blue-500 p-4 text-white flex justify-between items-center">
      <span>chat 🟢</span>
    </div>
    <div v-if="message.length === 0" class="w-full text-center mb-2 mt-4 text-gray-600 text-sm">
      ¡Bienvenido! Haz una pregunta que termine con un signo de interrogación (?) y la IA te responderá con sí, no o tal vez.
    </div>
    <div class="flex-1 overflow-y-auto">
      <ChatMessages :messages="message" />
    </div>
    <MessageBox @send-message="onMessage($event)" />
  </div>
</template>

<script setup lang="ts">
import ChatMessages from '@/components/chat/ChatMessages.vue';
import MessageBox from '@/components/chat/MessageBox.vue';
import { useChat } from '@/Composables/useChat';

const { message, onMessage } = useChat();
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