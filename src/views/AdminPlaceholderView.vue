<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<template>
  <div class="max-w-2xl mx-auto pt-10 pb-8">
    <h1 class="font-display text-3xl sm:text-4xl text-moonlight mb-4">
      Internal control plane
    </h1>
    <p class="text-moonlight/80 leading-relaxed mb-6">
      In production, this surface is intended as a <strong>private</strong> layer
      for home automation and garden asset management. It would be reachable only
      from trusted networks - for example via
      <span class="text-succulent font-medium">Cloudflare Tunnel</span> to your
      home lab and/or restricted by
      <span class="text-succulent font-medium">Cloudflare Worker / WAF</span>
      rules on <code class="text-sm bg-moonlight/10 px-1 rounded">CF-Connecting-IP</code>
      (e.g. redirecting your home IP to an <code class="text-sm bg-moonlight/10 px-1 rounded">admin.</code>
      hostname while the public sees only the gallery).
    </p>
    <div
      class="rounded-2xl border border-moonlight/15 bg-white/60 p-6 text-sm text-moonlight/85 space-y-3"
    >
      <p class="font-semibold text-moonlight">Alpha note</p>
      <p>
        Upload, EXIF extraction, metadata stripping, and AI-assisted tagging are
        <strong>not</strong> implemented in this build. The public gallery uses a
        static manifest of scrubbed assets only.
      </p>
      <p>
        See the project backlog for secure ingestion, pluggable vision providers,
        and routing hardening.
      </p>
    </div>
    <p class="mt-8">
      <RouterLink
        to="/"
        class="text-succulent font-medium hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-meyer rounded"
      >
        Back to gallery
      </RouterLink>
    </p>
  </div>
</template>
