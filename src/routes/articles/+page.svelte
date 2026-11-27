<script lang="ts">
	import { resolve } from '$app/paths';

	let { data } = $props();
</script>

<svelte:head>
	<title>Articles | Arzidava</title>
</svelte:head>

<h1>Articles</h1>

<pre>
{JSON.stringify(data.posts, null, 2)}</pre>
