<script lang="ts">
  import { onMount } from "svelte";
  import { gsap } from "gsap";

  export let eyebrow: string = "Introducing";
  export let title: string = "Build fast with SvelteKit";
  export let subtitle: string = "Delightful DX, great performance, and a tiny footprint.";
  export let primaryText: string = "Get started";
  export let primaryHref: string = "/docs";
  export let secondaryText: string = "Learn more";
  export let secondaryHref: string = "https://svelte.dev";
  export let backgroundUrl: string | null = null;

  let rootEl: HTMLElement;
  let tl: gsap.core.Timeline | null = null;

  const prefersReducedMotion = typeof window !== "undefined"
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

  onMount(() => {
    if (prefersReducedMotion) return;

    const elements = rootEl.querySelectorAll("[data-anim]");
    tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(elements, {
      opacity: 0,
      y: 24,
      duration: 0.8,
      stagger: 0.08
    });

    return () => {
      tl?.kill();
      tl = null;
    };
  });
</script>

<section bind:this={rootEl} class="relative overflow-hidden">
  {#if backgroundUrl}
    <img
      src={backgroundUrl}
      alt=""
      aria-hidden="true"
      class="absolute inset-0 h-full w-full object-cover opacity-20"
      loading="lazy"
    />
  {/if}

  <div class="mx-auto max-w-6xl px-6 py-24 md:py-32">
    <p data-anim class="mb-3 text-sm uppercase tracking-widest text-blue-600">{eyebrow}</p>
    <h1 data-anim class="mb-4 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
      {title}
    </h1>
    <p data-anim class="mb-8 max-w-2xl text-lg text-gray-600 md:text-xl">
      {subtitle}
    </p>
    <div data-anim class="flex flex-wrap items-center gap-4">
      <a
        href={primaryHref}
        class="inline-flex items-center justify-center rounded-md bg-blue-600 px-5 py-3 text-white shadow hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
      >{primaryText}</a>
      <a
        href={secondaryHref}
        target="_blank"
        rel="noreferrer"
        class="inline-flex items-center justify-center rounded-md border border-gray-300 px-5 py-3 text-gray-900 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
      >{secondaryText}</a>
    </div>
  </div>

  <div aria-hidden="true" class="pointer-events-none absolute -top-24 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-blue-500/20 blur-3xl"></div>
</section>

<style>
  section {
    min-height: 70vh;
    display: flex;
    align-items: center;
  }
</style>


