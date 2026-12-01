<script lang="ts">
  import type { SVGAttributes } from "svelte/elements";

  let props: SVGAttributes<SVGSVGElement> = $props();
</script>

<svg
  viewBox="4 4 24 24"
  fill="none"
  stroke-width="4"
  stroke-linecap="round"
  xmlns="http://www.w3.org/2000/svg"
  aria-hidden="true"
  {...props}
>
  <path
    d="M17.13 6.06A10 10 0 1 1 6.28 13.67"
    class="stroke-[#2e6b4f] dark:stroke-[#7cc29e]"
  />
  <circle
    cx="10.26"
    cy="7.81"
    r="3.75"
    class="fill-[#b07a20] dark:fill-[#e0b264]"
  />
</svg>
