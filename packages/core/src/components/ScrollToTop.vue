<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';

const isVisible = ref(false);

function updateVisibility() {
	isVisible.value = window.scrollY > 400;
}

function scrollToTop() {
	window.scrollTo({ top: 0, behavior: 'smooth' });
}

onMounted(() => {
	updateVisibility();
	window.addEventListener('scroll', updateVisibility, { passive: true });
});

onUnmounted(() => {
	window.removeEventListener('scroll', updateVisibility);
});
</script>

<template>
	<button
		v-if="isVisible"
		class="scroll-to-top"
		type="button"
		aria-label="Palaa sivun alkuun"
		@click="scrollToTop"
	>
		↑
	</button>
</template>
