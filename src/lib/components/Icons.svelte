<script lang="ts" module>
	export type IconTypes = 'logo' | 'chevron-right' | 'chevron-left';
</script>

<svg viewBox="0 0 100 100" style="display: none" xmlns="http://www.w3.org/2000/svg">
	<defs>
		<g id="svg-logo">
			<path
				d="M 10 82.5 A 49 49 0 1 1 90 82.5 H 85 A 45 45 0 1 0 15 82.5 Z M 24 82.5 V 55 H 34 V 82.5 Z M 38 82.5 V 39 H 48 V 82.5 Z M 52 82.5 V 39 H 62 V 82.5 Z M 66 82.5 V 55 H 76 V 82.5 Z"
				fill="currentColor"
				stroke="currentColor"
			/>
		</g>
	</defs>
</svg>

<svg xmlns="http://www.w3.org/2000/svg" style="display: none" viewBox="0 0 24 24">
	<style>
		path {
			stroke-linecap: round;
			stroke-linejoin: round;
			stroke-width: 2;
		}
	</style>
	<defs>
		<g id="svg-chevron-left">
			<path d="M14,4L4,12L14,20" fill="none" stroke="currentColor" />
		</g>
		<g id="svg-chevron-right">
			<path d="M10,4L20,12L10,20" fill="none" stroke="currentColor" />
		</g>
		<g id="svg-external">
			<path
				d="M21 13v10h-21v-19h12v2h-10v15h17v-8h2zm3-12h-10.988l4.035 4-6.977 7.07 2.828 2.828 6.977-7.07 4.125 4.172v-11z"
			/>
		</g>
	</defs>
</svg>
