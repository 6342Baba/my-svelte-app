<script lang="ts">
  import Hero from "../lib/Hero.svelte";
  import Logos from "../lib/Logos.svelte";
  import CTAGrid from "../lib/CTAGrid.svelte";
</script>

<Hero
  eyebrow="Svelte"
  title="web development for the rest of us"
  subtitle="Svelte is a UI framework that uses a compiler to let you write breathtakingly concise components that do minimal work in the browser, using languages you already know — HTML, CSS and JavaScript."
  primaryText="get started"
  primaryHref="https://svelte.dev/"
  secondaryText="Watch the Svelte Origins documentary"
  secondaryHref="https://svelte.dev/"
  backgroundUrl={null}
/>

<Logos />

<CTAGrid />
