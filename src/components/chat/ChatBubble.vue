<template>
  <!-- Mensaje mío -->
  <div v-if="isMine" class="flex justify-end mb-2">
    <div
      class="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-2 rounded-2xl rounded-br-sm max-w-[75%] shadow-md animate-fadeIn"
    >
      <p class="text-sm whitespace-pre-line break-words">
        {{ message }}
      </p>
      <img
        v-if="image"
        :src="image"
        alt=""
        class="w-52 h-52 object-cover rounded-lg mt-2 border"
      />
    </div>
  </div>

  <!-- Mensaje recibido -->
  <div v-else class="flex justify-start mb-2">
    <div
      class="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl rounded-bl-sm max-w-[75%] shadow-sm animate-fadeIn"
    >
      <p class="text-sm whitespace-pre-line break-words animate-fadeIn">
        {{ message }}
      </p>
      <img
        v-if="image"
        :src="image"
        alt=""
        class="w-52 h-52 object-cover rounded-lg mt-2 border"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
interface Props {
  message: string
  isMine: boolean
  image?: string
}
defineProps<Props>()
</script>

<style scoped>
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.26s ease-out;
}
</style>
