<script lang="ts">
  export let title: string = "used by companies you’ve heard of";
  // Simple placeholders; swap with real logos as needed
  export let items: Array<{ name: string }>= [
    { name: "Mullvad" },
    { name: "Stack Overflow" },
    { name: "Yelp" },
    { name: "NYTimes" },
    { name: "Decathlon" },
    { name: "1Password" }
  ];
</script>

<section class="border-y border-gray-200 bg-white">
  <div class="mx-auto max-w-6xl px-6 py-10 md:py-12">
    <p class="mb-6 text-center text-sm uppercase tracking-widest text-gray-500">{title}</p>
    <div class="grid grid-cols-2 items-center justify-items-center gap-6 text-gray-500 md:grid-cols-3 lg:grid-cols-6">
      {#each items as item}
        <div class="h-10 w-28 rounded bg-gray-100 text-center leading-10 text-xs">{item.name}</div>
      {/each}
    </div>
  </div>
  </section>


