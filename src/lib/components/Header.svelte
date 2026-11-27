<script>
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import Icon from './Icon.svelte';

	const paths = $derived([
		{
			href: resolve('/'),
			isActive: page.route.id === resolve('/'),
			label: 'Home'
		},
		{
			href: resolve('/articles'),
			isActive: page.route.id?.startsWith(resolve('/articles')),
			label: 'Articles'
		},
		{
			href: resolve('/projects'),
			isActive: page.route.id?.startsWith(resolve('/projects')),
			label: 'Projects'
		},
		{
			href: resolve('/about'),
			isActive: page.route.id === resolve('/about'),
			label: 'About'
		}
	]);
</script>

<header>
	<a href={resolve('/')} class="home">
		<Icon name="logo" />
		<span>arzidava</span>
	</a>
	<nav>
		{#each paths as { href, isActive, label } (href)}
			<a {href} aria-current={isActive ? 'page' : undefined}>{label}</a>
		{/each}
	</nav>
</header>

<style>
	header {
		align-items: center;
		display: flex;
		flex-wrap: wrap;
		gap: 2ch;
		inline-size: min(100%, 150ch);
		margin-inline: auto;
		padding: 1rem;
	}

	.home {
		align-items: center;
		display: flex;
		font-size: 2rem;
		gap: 0.5ch;
	}

	nav {
		align-self: flex-end;
		display: flex;
		gap: 2ch;
		margin-inline-start: auto;

		> a {
			font-size: 1.25rem;
			font-weight: 600;
			position: relative;
			text-transform: uppercase;

			&[aria-current~='page'] {
				&::after {
					background-color: var(--accent-fill);
					block-size: 4px;
					content: '';
					inline-size: 100%;
					inset-block-end: -8px;
					inset-inline-end: 0;
					position: absolute;
					view-transition-name: navbar-underline;
				}
			}
		}
	}
</style>
