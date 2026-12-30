<script lang="ts">
  import { onMount } from "svelte";
  import HafaLogo from "#lib/components/hafa-logo.svelte";
  import Project from "#lib/components/project.svelte";
  import ThemeButton from "#lib/components/theme-button.svelte";
  import splash from "#lib/images/irina-shishkina-FMlZAUFmkvw-unsplash.jpg";
  import { assignLanes } from "#lib/lanes.ts";
  import { projects } from "#lib/projects.ts";
  import FaGithub from "~icons/fa6-brands/github";

  /** every layout is prerendered; css shows the one that fits the screen */
  const layouts = [
    { laneCount: 1, visibility: "flex md:hidden" },
    { laneCount: 2, visibility: "hidden md:flex lg:hidden" },
    { laneCount: 3, visibility: "hidden lg:flex" },
  ] as const;

  function markScrolled(): void {
    document.documentElement.dataset.scroll = (scrollY > 0).toString();
  }

  onMount(markScrolled);
</script>

<svelte:window onscroll={markScrolled} />

<div class="bg-zinc-50 dark:bg-zinc-900">
  <header
    class="fixed z-50 w-full shadow-sm bg-white/80 backdrop-blur-sm backdrop-saturate-150 transition-opacity duration-500 motion-reduce:transition-none opacity-0 scroll-show dark:bg-zinc-800/80 dark:backdrop-brightness-150"
  >
    <div
      class="max-w-4xl h-full mx-auto my-2 px-6 flex items-center justify-between dark:text-zinc-100"
    >
      <a
        href="/"
        class="rounded-sm outline-none focus-visible:ring-3 ring-teal-600 dark:ring-teal-400"
      >
        <span class="flex items-center">
          <HafaLogo width="28" height="28" />
          <span class="font-cursive text-4xl pl-2">hafa</span>
        </span>
      </a>
      <ThemeButton />
    </div>
  </header>
  <div
    class="relative h-screen w-full flex justify-center items-center overflow-hidden"
  >
    <img
      src={splash}
      alt=""
      fetchpriority="high"
      class="hero-zoom absolute inset-0 size-full object-cover object-center"
    >
    <div
      class="absolute inset-0 bg-linear-to-t from-black/40 to-transparent"
    ></div>
    <h1
      class="relative text-8xl font-bold text-white text-shadow-lg text-shadow-black/60 transition-opacity duration-500 motion-reduce:transition-none scroll-hide font-cursive select-none"
    >
      hafa
    </h1>
  </div>
  <main class="min-h-screen max-w-4xl mx-auto flex flex-col items-center pb-32">
    <section aria-labelledby="projects" class="w-full">
      <h2 id="projects" class="sr-only">Apps and libraries</h2>
      {#each layouts as { laneCount, visibility } (laneCount)}
        <div class="{visibility} px-4 pt-12 pb-6 md:pb-0 w-full gap-6">
          {#each assignLanes(projects, laneCount) as lane, index (index)}
            <ul class="flex min-w-0 flex-1 flex-col gap-6">
              {#each lane as project (project.name)}
                <Project {...project} />
              {/each}
            </ul>
          {/each}
        </div>
      {/each}
    </section>
    <footer class="my-8 space-y-2 w-full text-zinc-600 dark:text-zinc-400">
      <div class="text-md flex justify-center">
        <a
          href="https://github.com/hafacc"
          target="_blank"
          rel="noopener noreferrer"
          class="size-11 flex justify-center items-center rounded-full outline-none focus-visible:ring-3 ring-teal-600 hover:text-teal-700 dark:ring-teal-400 dark:hover:text-teal-400"
        >
          <FaGithub aria-hidden="true" />
          <span class="sr-only">Github (opens in a new tab)</span>
        </a>
      </div>
      <div class="text-center text-sm">
        Hero photo by
        <a
          class="underline hover:text-teal-700 dark:hover:text-teal-400 rounded-sm outline-none focus-visible:ring-3 ring-teal-600 dark:ring-teal-400"
          href="https://unsplash.com/@whoisrobinhood?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText"
          target="_blank"
          rel="noopener noreferrer"
          >Irina Shishkina<span class="sr-only"> (opens in a new tab)</span></a
        >
        on
        <a
          class="underline hover:text-teal-700 dark:hover:text-teal-400 rounded-sm outline-none focus-visible:ring-3 ring-teal-600 dark:ring-teal-400"
          href="https://unsplash.com/?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText"
          target="_blank"
          rel="noopener noreferrer"
          >Unsplash<span class="sr-only"> (opens in a new tab)</span></a
        >
      </div>
    </footer>
  </main>
</div>
