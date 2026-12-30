<script lang="ts">
  import type { SVGAttributes } from "svelte/elements";

  let props: SVGAttributes<SVGSVGElement> = $props();
</script>

<svg
  viewBox="13 10.95 40.05 40.05"
  fill="none"
  stroke-width="8.1"
  stroke-linecap="round"
  xmlns="http://www.w3.org/2000/svg"
  aria-hidden="true"
  {...props}
>
  <circle cx="19" cy="45" r="6" fill="#f39a1e" />
  <path
    d="M19 28.2A16.8 16.8 0 0 1 35.8 45"
    class="stroke-[#16233f] dark:stroke-white"
  />
  <path d="M19 15A30 30 0 0 1 49 45" stroke="#8fb4ec" />
</svg>
