<template>
  <div class="tabs-header">
    <nav class="tabs-nav" aria-label="Navigation">
      <div class="tabs-row" role="tablist" aria-orientation="horizontal">
        <button
          v-for="t in tabs"
          :key="t.key"
          type="button"
          class="tab-btn"
          :class="t.key === modelValue ? 'is-active' : ''"
          role="tab"
          :aria-selected="t.key === modelValue"
          @click="selectTab(t.key)"
        >
          {{ t.label }}
        </button>
      </div>
    </nav>
  </div>
</template>

<script setup>
defineProps({
  modelValue: { type: String, default: "all" },
});

const emit = defineEmits(["update:modelValue", "change"]);

const tabs = [
  { key: "all", label: "All" },
  { key: "horde", label: "Horde" },
  { key: "alliance", label: "Alliance" },
];

function selectTab(key) {
  emit("update:modelValue", key);
  emit("change", key);
}
</script>

<style scoped>
.tabs-header {
  @apply sticky top-0 z-50;
}

.tabs-nav {
  @apply border-b border-white/10;
  background: rgba(18, 18, 20, 0.95);
  backdrop-filter: blur(10px);
}

.tabs-row {
  @apply mx-auto max-w-5xl px-4 sm:px-6 h-14 flex items-center justify-center gap-8;
}

.tab-btn {
  @apply text-sm font-semibold tracking-wide
         text-yellow-400 hover:text-yellow-300
         transition relative;
}

.tab-btn.is-active::after {
  content: "";
  @apply absolute -bottom-[18px] left-1/2 -translate-x-1/2
         h-[2px] w-8 rounded-full bg-yellow-400;
}
</style>
