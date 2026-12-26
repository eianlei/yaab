<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { slugify } from '../lib/content-taxonomy';

interface PostCard {
	title: string;
	href: string;
	excerpt: string;
	date?: string;
	imageSrc?: string;
	categories: string[];
	tags: string[];
}

const props = defineProps<{
	posts: PostCard[];
	batchSize: number;
}>();

const visibleCount = ref(props.batchSize);
const sentinel = ref<HTMLElement>();
let observer: IntersectionObserver | undefined;

const visiblePosts = computed(() => props.posts.slice(0, visibleCount.value));
const hasMore = computed(() => visibleCount.value < props.posts.length);

function loadMore() {
	if (hasMore.value) {
		visibleCount.value = Math.min(visibleCount.value + props.batchSize, props.posts.length);
	}
}

onMounted(() => {
	if (!sentinel.value) {
		return;
	}

	observer = new IntersectionObserver(
		(entries) => {
			if (entries[0]?.isIntersecting) {
				loadMore();
			}
		},
		{ rootMargin: '0px 0px 400px' }
	);
	observer.observe(sentinel.value);
});

onUnmounted(() => observer?.disconnect());
</script>

<template>
	<div class="card-list">
		<article v-for="post in visiblePosts" :key="post.href" class="content-card">
			<div class="content-card-media">
				<img v-if="post.imageSrc" :src="post.imageSrc" alt="" loading="lazy" />
				<p v-if="post.categories.length" class="card-taxonomy">
					<strong>categories:</strong>
					<template v-for="(category, index) in post.categories" :key="category">
						{{ index ? ', ' : ' ' }}<a :href="`/category/${slugify(category)}/`">{{ category }}</a>
					</template>
				</p>
				<p v-if="post.tags.length" class="card-taxonomy">
					<strong>tags:</strong>
					<template v-for="(tag, index) in post.tags" :key="tag">
						{{ index ? ', ' : ' ' }}<a :href="`/tag/${slugify(tag)}/`">{{ tag }}</a>
					</template>
				</p>
			</div>
			<div class="content-card-body">
				<time v-if="post.date" :datetime="post.date">
					{{ new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) }}
				</time>
				<h2><a :href="post.href">{{ post.title }}</a></h2>
				<p v-if="post.excerpt">{{ post.excerpt }}</p>
				<a class="read-more" :href="post.href">Read more</a>
			</div>
		</article>
	</div>
	<div ref="sentinel" class="infinite-scroll-sentinel" aria-hidden="true"></div>
	<button v-if="hasMore" class="load-more" type="button" @click="loadMore">Load more</button>
</template>
