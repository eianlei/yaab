<script setup lang="ts">
import { ref } from 'vue';

const isCollapsed = ref(false);

function toggleSidebar() {
	isCollapsed.value = !isCollapsed.value;
	document.querySelector('.site-content')?.classList.toggle('sidebar-collapsed', isCollapsed.value);
}
</script>

<template>
	<button
		v-if="!isCollapsed"
		class="sidebar-toggle"
		type="button"
		aria-controls="site-sidebar"
		aria-expanded="true"
		title="Hide the sidebar to give the content more space; use the button in the top-right corner to restore it"
		@click="toggleSidebar"
	>
		<span class="material-symbols-outlined" aria-hidden="true">right_panel_close</span>
		Hide sidebar
	</button>
	<Teleport to="body">
		<button
			v-if="isCollapsed"
			class="sidebar-expand"
			type="button"
			aria-controls="site-sidebar"
			aria-expanded="false"
			aria-label="Show sidebar"
			title="Restore sidebar"
			@click="toggleSidebar"
		>
			<span class="material-symbols-outlined" aria-hidden="true">right_panel_open</span>
		</button>
	</Teleport>
</template>
