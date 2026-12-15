<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';

interface LightboxImage {
	element: HTMLElement;
	src: string;
	alt: string;
}

const images = ref<LightboxImage[]>([]);
const currentIndex = ref(-1);
const isOpen = computed(() => currentIndex.value >= 0);
const currentImage = computed(() => images.value[currentIndex.value]);

function open(index: number) {
	currentIndex.value = index;
	document.body.classList.add('lightbox-open');
}

function close() {
	currentIndex.value = -1;
	document.body.classList.remove('lightbox-open');
}

function showPrevious() {
	if (images.value.length > 1) {
		currentIndex.value = (currentIndex.value - 1 + images.value.length) % images.value.length;
	}
}

function showNext() {
	if (images.value.length > 1) {
		currentIndex.value = (currentIndex.value + 1) % images.value.length;
	}
}

function handleKeydown(event: KeyboardEvent) {
	if (!isOpen.value) {
		return;
	}
	if (event.key === 'Escape') close();
	if (event.key === 'ArrowLeft') showPrevious();
	if (event.key === 'ArrowRight') showNext();
}

onMounted(() => {
	images.value = [...document.querySelectorAll<HTMLElement>('main img, main [data-lightbox-src]')]
		.map((element) => ({
			element,
			src: element instanceof HTMLImageElement
				? element.currentSrc || element.src
				: element.dataset.lightboxSrc || '',
			alt: element instanceof HTMLImageElement
				? element.alt
				: element.dataset.lightboxAlt || '',
		}))
		.filter((image) => image.src);

	images.value.forEach((image, index) => {
		image.element.classList.add('lightbox-image');
		image.element.addEventListener('click', (event) => {
			event.preventDefault();
			open(index);
		});
	});
	document.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
	document.removeEventListener('keydown', handleKeydown);
	document.body.classList.remove('lightbox-open');
});
</script>

<template>
	<Teleport to="body">
		<div
			v-if="isOpen"
			class="lightbox"
			role="dialog"
			aria-modal="true"
			:aria-label="currentImage?.alt || 'Image'"
			@click.self="close"
		>
			<button class="lightbox-close" type="button" aria-label="Close image" @click="close">
				<span class="material-symbols-outlined" aria-hidden="true">close</span>
			</button>
			<button
				v-if="images.length > 1"
				class="lightbox-previous"
				type="button"
				aria-label="Previous image"
				@click="showPrevious"
			>
				<span class="material-symbols-outlined" aria-hidden="true">arrow_back</span>
			</button>
			<figure class="lightbox-content">
				<img v-if="currentImage" :src="currentImage.src" :alt="currentImage.alt" />
				<figcaption v-if="currentImage?.alt">{{ currentImage.alt }}</figcaption>
			</figure>
			<button
				v-if="images.length > 1"
				class="lightbox-next"
				type="button"
				aria-label="Next image"
				@click="showNext"
			>
				<span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
			</button>
		</div>
	</Teleport>
</template>
