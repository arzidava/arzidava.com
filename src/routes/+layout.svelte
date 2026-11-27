<script lang="ts">
	import '#lib/index.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { Snippet } from 'svelte';
	import Footer from '#lib/components/Footer.svelte';
	import Header from '#lib/components/Header.svelte';
	import startViewTransition from '#lib/utils/startViewTransition.ts';
	import Icons from '#lib/components/Icons.svelte';

	let { children }: { children: Snippet } = $props();

	startViewTransition();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Header />

<main>
	{@render children()}
</main>

<Footer />
<Icons />
