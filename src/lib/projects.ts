import type { Component } from "svelte";
import type { SVGAttributes } from "svelte/elements";
import InboxLogo from "#lib/components/inbox-logo.svelte";
import ReaderLogo from "#lib/components/reader-logo.svelte";
import asciiMath from "#lib/images/ascii-math.svg";
import colorSeparation from "#lib/images/color-separation.svg";
import drift from "#lib/images/drift.svg";
import kip from "#lib/images/kip.svg";
import latr from "#lib/images/latr.svg";
import looseRat from "#lib/images/loose-rat.svg";
import regionally from "#lib/images/regionally.svg";
import remarkableLogo from "#lib/images/remarkable-logo.svg";
import repub from "#lib/images/repub.svg";
import scenicRoute from "#lib/images/scenic-route.svg";
import sportGenealogy from "#lib/images/sport-genealogy.svg";
import subtube from "#lib/images/subtube.svg";
import volley from "#lib/images/volley.svg";
import FaAppStoreIos from "~icons/fa6-brands/app-store-ios";
import FaChrome from "~icons/fa6-brands/chrome";
import FaGithub from "~icons/fa6-brands/github";
import FaGooglePlay from "~icons/fa6-brands/google-play";
import FaNpm from "~icons/fa6-brands/npm";
import FaBox from "~icons/fa6-solid/box";
import FaFilePdf from "~icons/fa6-solid/file-pdf";
import FaGlobe from "~icons/fa6-solid/globe";
import SiPolars from "~icons/simple-icons/polars";
import SiPypi from "~icons/simple-icons/pypi";
import TbBraces from "~icons/tabler/braces";
import TbHierarchy3 from "~icons/tabler/hierarchy-3";

type Icon = Component<SVGAttributes<SVGSVGElement>>;

/** a link shown as a button on a card */
export interface Button {
  text: string;
  href: string;
  icon: Icon;
}

/** the picture at the top of a card */
export type Artwork =
  | { src: string; class?: string }
  | { icon: Icon; class?: string }
  | { emoji: string };

/** the content of one card */
export interface Project {
  name: string;
  description: string;
  /** background gradient behind the artwork */
  tint: string;
  artwork: Artwork;
  buttons: Button[];
}

/** every card in display order: apps, then libraries */
export const projects: Project[] = [
  {
    name: "Reader",
    description:
      "A simple RSS reader that keeps your feeds on your device, with optional sync.",
    tint: "from-white to-orange-50 dark:from-zinc-800 dark:to-orange-950/30",
    artwork: { icon: ReaderLogo },
    buttons: [
      { text: "Website", href: "https://reader.hafa.cc/", icon: FaGlobe },
      {
        text: "Android beta",
        href: "https://reader.hafa.cc/#beta",
        icon: FaGooglePlay,
      },
      {
        text: "Github",
        href: "https://github.com/hafacc/reader",
        icon: FaGithub,
      },
    ],
  },
  {
    name: "SubTube",
    description:
      "A quiet YouTube reader built from your subscriptions, latest first, with per-channel filters for Shorts, live streams and titles. No algorithm.",
    tint: "from-white to-yellow-50 dark:from-zinc-800 dark:to-yellow-950/30",
    artwork: { src: subtube },
    buttons: [
      {
        text: "Website",
        href: "https://subtube.hafa.cc/",
        icon: FaGlobe,
      },
      {
        text: "Android beta",
        href: "https://subtube.hafa.cc/#beta",
        icon: FaGooglePlay,
      },
      {
        text: "App Store",
        href: "https://apps.apple.com/app/id6819027297",
        icon: FaAppStoreIos,
      },
      {
        text: "Github",
        href: "https://github.com/hafacc/subtube",
        icon: FaGithub,
      },
    ],
  },
  {
    name: "Inbox",
    description:
      "Email & Todos: a Gmail client where you snooze, pin and mark mail done, on the web and Android.",
    tint: "from-white to-emerald-50 dark:from-zinc-800 dark:to-emerald-950/30",
    artwork: { icon: InboxLogo },
    buttons: [
      { text: "Website", href: "https://inbox.hafa.cc/", icon: FaGlobe },
      {
        text: "Android beta",
        href: "https://inbox.hafa.cc/#beta",
        icon: FaGooglePlay,
      },
      {
        text: "Github",
        href: "https://github.com/hafacc/inbox",
        icon: FaGithub,
      },
    ],
  },
  {
    name: "latr",
    description:
      "A todo list for things to do later: snooze a todo and it comes back when it's due. On the web and Android.",
    tint: "from-white to-blue-50 dark:from-zinc-800 dark:to-blue-950/30",
    artwork: { src: latr },
    buttons: [
      { text: "Website", href: "https://latr.hafa.cc/", icon: FaGlobe },
      {
        text: "Android beta",
        href: "https://latr.hafa.cc/#beta",
        icon: FaGooglePlay,
      },
      {
        text: "Github",
        href: "https://github.com/hafacc/latr",
        icon: FaGithub,
      },
    ],
  },
  {
    name: "Regionally",
    description:
      "Paint the US states into regions, then see the consensus regions from everyone's answers.",
    tint: "from-white to-sky-50 dark:from-zinc-800 dark:to-sky-950/30",
    artwork: { src: regionally },
    buttons: [
      {
        text: "Website",
        href: "https://regionally.hafa.cc/",
        icon: FaGlobe,
      },
      {
        text: "Github",
        href: "https://github.com/hafacc/regionally",
        icon: FaGithub,
      },
    ],
  },
  {
    name: "volley",
    description:
      "Turn-based chat for two people: one message each, joined by a private invite link.",
    tint: "from-white to-pink-50 dark:from-zinc-800 dark:to-pink-950/30",
    artwork: { src: volley },
    buttons: [
      { text: "Website", href: "https://volley.hafa.cc/", icon: FaGlobe },
      {
        text: "Github",
        href: "https://github.com/hafacc/volley",
        icon: FaGithub,
      },
    ],
  },
  {
    name: "Drift",
    description:
      "Control a Midea air conditioner from Android, iPhone or Mac over your home Wi-Fi, without Midea's cloud after setup.",
    tint: "from-white to-cyan-50 dark:from-zinc-800 dark:to-cyan-950/30",
    artwork: { src: drift },
    buttons: [
      { text: "Website", href: "https://drift.hafa.cc/", icon: FaGlobe },
      {
        text: "Android beta",
        href: "https://drift.hafa.cc/#beta",
        icon: FaGooglePlay,
      },
      {
        text: "Github",
        href: "https://github.com/hafacc/drift",
        icon: FaGithub,
      },
    ],
  },
  {
    name: "Scenic Route",
    description:
      "Walking directions for New York, the Bay Area and St. Louis that favor nicer routes over the fastest.",
    tint: "from-white to-cyan-50 dark:from-zinc-800 dark:to-cyan-950/30",
    artwork: { src: scenicRoute },
    buttons: [
      { text: "Website", href: "https://scenic.hafa.cc/", icon: FaGlobe },
      {
        text: "Github",
        href: "https://github.com/hafacc/scenic-route",
        icon: FaGithub,
      },
    ],
  },
  {
    name: "Sport Genealogy",
    description:
      "A family tree of ball sports, as both a website and a poster.",
    tint: "from-white to-amber-50 dark:from-zinc-800 dark:to-amber-950/30",
    artwork: { src: sportGenealogy },
    buttons: [
      { text: "Website", href: "https://sport.hafa.cc/", icon: FaGlobe },
      {
        text: "Poster",
        href: "https://github.com/hafacc/sport-genealogy/releases/latest/download/sport-genealogy-poster.pdf",
        icon: FaFilePdf,
      },
      {
        text: "Github",
        href: "https://github.com/hafacc/sport-genealogy",
        icon: FaGithub,
      },
    ],
  },
  {
    name: "kip",
    description:
      "Friends-only space sharing. List a spare room or your whole place, mark the dates it's free, and let friends book it. No money changes hands.",
    tint: "from-white to-teal-50 dark:from-zinc-800 dark:to-teal-950/30",
    artwork: { src: kip },
    buttons: [
      { text: "Website", href: "https://kip.hafa.cc/", icon: FaGlobe },
      {
        text: "Github",
        href: "https://github.com/hafacc/kip",
        icon: FaGithub,
      },
    ],
  },
  {
    name: "rePub",
    description:
      'rePub is an open source chrome extension for converting web pages into ePubs for reading on reMarkable. In contrast to the "Read on reMarkable" extension, this allows more customization and allows you to include images.',
    tint: "from-white to-sky-50 dark:from-zinc-800 dark:to-sky-950/30",
    artwork: { src: repub },
    buttons: [
      {
        text: "Chrome",
        href: "https://chromewebstore.google.com/detail/repub/blkjpagbjaekkpojgcgdapmikoaolpbl",
        icon: FaChrome,
      },
      {
        text: "Github",
        href: "https://github.com/hafacc/repub",
        icon: FaGithub,
      },
    ],
  },
  {
    name: "Spot Color Separation",
    description:
      "Website for separating an image into spot colors. Intended for decomposing images for a Risograph.",
    tint: "from-white to-indigo-50 dark:from-zinc-800 dark:to-indigo-950/30",
    artwork: { src: colorSeparation },
    buttons: [
      {
        text: "Website",
        href: "https://riso.hafa.cc/",
        icon: FaGlobe,
      },
      {
        text: "Github",
        href: "https://github.com/hafacc/color-separation",
        icon: FaGithub,
      },
    ],
  },
  {
    name: "Loose RAT Helper",
    description:
      "Helper for finding 'loose' (homophone) Remote Associates Tests given a starting word.",
    tint: "from-white to-blue-50 dark:from-zinc-800 dark:to-blue-950/30",
    artwork: { src: looseRat },
    buttons: [
      {
        text: "Website",
        href: "https://looserat.hafa.cc/",
        icon: FaGlobe,
      },
      {
        text: "Github",
        href: "https://github.com/hafacc/loose-rat",
        icon: FaGithub,
      },
    ],
  },
  {
    name: "Ascii Math Unicode",
    description: "Type asciimath, get unicode.",
    tint: "from-white to-violet-50 dark:from-zinc-800 dark:to-violet-950/30",
    artwork: { src: asciiMath },
    buttons: [
      { text: "Website", href: "https://ascii.hafa.cc/", icon: FaGlobe },
      {
        text: "Chrome",
        href: "https://chromewebstore.google.com/detail/ascii-math-unicode/llehdcbaonklonjlfgeggamnebgggoab",
        icon: FaChrome,
      },
      {
        text: "Github",
        href: "https://github.com/hafacc/asciimath-unicode",
        icon: FaGithub,
      },
    ],
  },
  {
    name: "Synesthizer",
    description:
      "A synesthetic synthesizer that converts images into piano compositions.",
    tint: "from-white to-purple-50 dark:from-zinc-800 dark:to-purple-950/30",
    artwork: { emoji: "🎹" },
    buttons: [
      {
        text: "Website",
        href: "https://synesthizer.hafa.cc/",
        icon: FaGlobe,
      },
      {
        text: "Github",
        href: "https://github.com/hafacc/synesthizer",
        icon: FaGithub,
      },
    ],
  },
  {
    name: "d3-dag",
    description:
      "Lightweight, TypeScript-first layered layout algorithms for directed acyclic graphs on the web.",
    tint: "from-white to-sky-50 dark:from-zinc-800 dark:to-sky-950/30",
    artwork: { icon: TbHierarchy3, class: "text-sky-600 dark:text-sky-400" },
    buttons: [
      {
        text: "NPM",
        href: "https://www.npmjs.com/package/d3-dag",
        icon: FaNpm,
      },
      {
        text: "Github",
        href: "https://github.com/erikbrinkman/d3-dag",
        icon: FaGithub,
      },
    ],
  },
  {
    name: "rmapi",
    description:
      "reMarkable cloud client in Rust, with bindings for JavaScript (WebAssembly) and Kotlin.",
    tint: "from-white to-violet-50 dark:from-zinc-800 dark:to-violet-950/30",
    artwork: { src: remarkableLogo, class: "dark:invert" },
    buttons: [
      {
        text: "Crates",
        href: "https://crates.io/crates/rmapi-rs",
        icon: FaBox,
      },
      {
        text: "NPM",
        href: "https://www.npmjs.com/package/rmapi-js",
        icon: FaNpm,
      },
      {
        text: "Github",
        href: "https://github.com/hafacc/rmapi",
        icon: FaGithub,
      },
    ],
  },
  {
    name: "asciimath-parser",
    description:
      "Fast, extensible, memory-efficient asciimath parser for Rust.",
    tint: "from-white to-cyan-50 dark:from-zinc-800 dark:to-cyan-950/30",
    artwork: { icon: TbBraces, class: "text-cyan-600 dark:text-cyan-400" },
    buttons: [
      {
        text: "Crates",
        href: "https://crates.io/crates/asciimath-parser",
        icon: FaBox,
      },
      {
        text: "Github",
        href: "https://github.com/erikbrinkman/asciimath-parser",
        icon: FaGithub,
      },
    ],
  },
  {
    name: "polars-avro",
    description:
      "Polars IO plugin for reading and writing Apache Avro files, built on arrow-avro.",
    tint: "from-white to-violet-50 dark:from-zinc-800 dark:to-violet-950/30",
    artwork: { icon: SiPolars, class: "text-[#0075ff]" },
    buttons: [
      {
        text: "PyPI",
        href: "https://pypi.org/project/polars-avro/",
        icon: SiPypi,
      },
      {
        text: "Github",
        href: "https://github.com/hafacc/polars-avro",
        icon: FaGithub,
      },
    ],
  },
];
