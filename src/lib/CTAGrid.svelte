<script lang="ts">
  export let items: Array<{ title: string; description: string; href: string; external?: boolean }> = [
    {
      title: "Docs",
      description: "Deep dive into APIs and guides to master Svelte.",
      href: "https://svelte.dev/docs",
      external: true
    },
    {
      title: "Tutorial",
      description: "Interactive lessons to learn by doing.",
      href: "https://svelte.dev/tutorial",
      external: true
    },
    {
      title: "SvelteKit",
      description: "Build full-stack apps with routing, data, and SSR.",
      href: "https://kit.svelte.dev",
      external: true
    },
    {
      title: "Blog",
      description: "News, releases, and deep dives from the team.",
      href: "https://svelte.dev/blog",
      external: true
    }
  ];
</script>

<section class="bg-white">
  <div class="mx-auto max-w-6xl px-6 py-16">
    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {#each items as item}
        <a
          href={item.href}
          rel={item.external ? "noreferrer" : undefined}
          target={item.external ? "_blank" : undefined}
          class="group rounded-lg border border-gray-200 p-5 transition-colors hover:border-gray-300 hover:bg-gray-50"
        >
          <h3 class="mb-2 text-lg font-semibold">{item.title}</h3>
          <p class="text-sm text-gray-600">{item.description}</p>
          <div class="mt-4 text-sm text-blue-600 group-hover:underline">Explore →</div>
        </a>
      {/each}
    </div>
  </div>
</section>


