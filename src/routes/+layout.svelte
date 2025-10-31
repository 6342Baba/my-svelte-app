<script lang="ts">
	let name: string = "Svelte";
  import TopBar from "../lib/TopBar.svelte";
  import Footer from "../lib/Footer.svelte";
</script>

<TopBar brand={name} />

<main>
    <slot />
</main>

<Footer />
