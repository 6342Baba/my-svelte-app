<script lang="ts">
  export let brand: string = "Svelte";
  export let links: Array<{ label: string; href: string; external?: boolean }> = [
    { label: "Docs", href: "https://svelte.dev/docs", external: true },
    { label: "SvelteKit", href: "https://kit.svelte.dev", external: true },
    { label: "Tutorial", href: "https://svelte.dev/tutorial", external: true },
    { label: "Blog", href: "https://svelte.dev/blog", external: true }
  ];
  let isOpen = false;
  const toggle = () => (isOpen = !isOpen);
</script>

<header class="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/70 backdrop-blur">
  <div class="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 md:h-16 md:px-6">
    <a href="/" class="flex items-center gap-2 font-semibold">
      <div aria-hidden="true" class="h-6 w-6 rounded bg-orange-500"></div>
      <span>{brand}</span>
    </a>
    <nav class="hidden items-center gap-6 md:flex">
      {#each links as item}
        <a
          href={item.href}
          rel={item.external ? "noreferrer" : undefined}
          target={item.external ? "_blank" : undefined}
          class="text-sm text-gray-700 hover:text-gray-900"
          >{item.label}</a
        >
      {/each}
    </nav>
    <button class="md:hidden" aria-expanded={isOpen} aria-label="Toggle navigation" on:click={toggle}>
      <div class="h-5 w-6">
        <div class="mb-1 h-0.5 w-6 bg-gray-900"></div>
        <div class="mb-1 h-0.5 w-6 bg-gray-900"></div>
        <div class="h-0.5 w-6 bg-gray-900"></div>
      </div>
    </button>
  </div>
  {#if isOpen}
    <div class="border-t border-gray-200 bg-white md:hidden">
      <nav class="mx-auto max-w-6xl px-4 py-3">
        <div class="flex flex-col gap-2">
          {#each links as item}
            <a
              href={item.href}
              rel={item.external ? "noreferrer" : undefined}
              target={item.external ? "_blank" : undefined}
              class="py-1 text-sm text-gray-700 hover:text-gray-900"
              >{item.label}</a
            >
          {/each}
        </div>
      </nav>
    </div>
  {/if}
</header>


