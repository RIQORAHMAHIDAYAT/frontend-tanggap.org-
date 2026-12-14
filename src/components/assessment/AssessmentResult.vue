<template>
  <div class="min-h-screen bg-[#FAF9FF] font-sans text-slate-800 antialiased py-6 sm:py-10 md:py-12 px-4 sm:px-6 lg:px-8 selection:bg-blue-100 selection:text-blue-900">
    <div class="max-w-4xl mx-auto">

      <!-- Top Navigation: Kembali -->
      <div class="mb-6 sm:mb-8">
        <button
          @click="$emit('back')"
          type="button"
          class="inline-flex items-center gap-2 text-slate-700 hover:text-[#1E40AF] font-medium text-base sm:text-lg transition-colors cursor-pointer group focus:outline-none"
        >
          <span class="transform transition-transform group-hover:-translate-x-1 duration-200">←</span>
          <span>Kembali</span>
        </button>
      </div>

      <!-- CARD 1: Identifikasi Persona (Radar Chart 5 Sudut) -->
      <div class="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-slate-200/80 shadow-xs mb-8">

        <span class="text-[#1E40AF] font-bold text-base sm:text-lg tracking-wide block mb-2">
          Hasil Assessment
        </span>

        <h1 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-2">
          Profil Persona (5 Dimensi)
        </h1>

        <p class="text-slate-600 text-sm sm:text-base leading-relaxed mb-8 md:mb-10">
          Berdasarkan total skor pada setiap kategori jawaban yang Anda pilih.
        </p>

        <!-- Two-Column Grid: 5-Angle Pentagon Radar Chart & Top 2 Persona Cards -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

          <!-- LEFT COLUMN: Pure SVG 5-Angle Radar Chart -->
          <div class="lg:col-span-6 flex flex-col items-center justify-center select-none py-2">
            <svg
              viewBox="0 0 380 360"
              class="w-full max-w-[340px] sm:max-w-[360px] h-auto overflow-visible"
            >
              <!-- Concentric Pentagon Rings (25%, 50%, 75%, 100%) -->
              <polygon
                v-for="ring in [1, 0.75, 0.5, 0.25]"
                :key="ring"
                :points="getRingPoints(ring)"
                fill="none"
                stroke="#E2E8F0"
                stroke-width="1.2"
              />

              <!-- 5 Radial Axes Lines -->
              <line
                v-for="axis in axesMeta"
                :key="`axis-${axis.key}`"
                :x1="cx"
                :y1="cy"
                :x2="axis.outer.x"
                :y2="axis.outer.y"
                stroke="#CBD5E1"
                stroke-width="1.2"
                stroke-dasharray="3 3"
              />

              <!-- Data Polygon -->
              <polygon
                :points="dataPolygonPoints"
                fill="rgba(30, 64, 175, 0.22)"
                stroke="#1E40AF"
                stroke-width="2.5"
                stroke-linejoin="round"
                class="transition-all duration-700 ease-out"
              />

              <!-- Vertex Dots -->
              <circle
                v-for="pt in dataPoints"
                :key="`dot-${pt.key}`"
                :cx="pt.x"
                :cy="pt.y"
                r="4.5"
                fill="#1E40AF"
              />

              <!-- Axis Labels + Raw Score -->
              <g v-for="axis in axesMeta" :key="`label-${axis.key}`">
                <text
                  :x="axis.labelPos.x"
                  :y="axis.labelPos.y"
                  :text-anchor="axis.anchor"
                  class="font-bold text-[12px] fill-slate-800"
                >
                  {{ axis.title }}
                </text>
                <text
                  :x="axis.labelPos.x"
                  :y="axis.labelPos.y + 14"
                  :text-anchor="axis.anchor"
                  class="font-semibold text-[11px] fill-[#1E40AF]"
                >
                  {{ getScoreSubtitle(axis.key) }}
                </text>
              </g>
            </svg>
          </div>

          <!-- RIGHT COLUMN: Persona Utama & Persona Sekunder -->
          <div class="lg:col-span-6 space-y-5">
            <div
              v-for="(trait, idx) in resultData.dominantTraits"
              :key="trait.type"
              class="border border-[#1E40AF] rounded-2xl p-5 sm:p-6 bg-white shadow-xs hover:shadow-md transition-shadow"
            >
              <div class="flex items-start gap-4 mb-3">
                <div
                  class="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-2xs"
                  :class="trait.bgBadgeColor || 'bg-blue-50 text-[#1E40AF]'"
                >
                  <span class="font-extrabold text-base">
                    #{{ idx + 1 }}
                  </span>
                </div>

                <div class="flex-1">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <h3 class="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                      {{ trait.title }}
                    </h3>
                    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#EEF4FF] text-[#1E40AF]">
                      {{ idx === 0 ? 'Persona Utama' : 'Persona Sekunder' }}
                    </span>
                  </div>
                  <p class="text-xs text-slate-500 mt-1 leading-snug">
                    {{ trait.tagline }}
                  </p>
                </div>
              </div>

              <p class="text-xs sm:text-[13px] text-slate-600 leading-relaxed pt-1">
                {{ trait.description }}
              </p>
            </div>
          </div>

        </div>

        <!-- 5 Persona Score Breakdown Bars -->
        <div class="mt-8 pt-7 border-t border-slate-100">
          <h2 class="text-sm sm:text-base font-extrabold text-slate-800 mb-4">
            Rincian Skor 5 Persona
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
            <div
              v-for="axis in personaBreakdown"
              :key="`bar-${axis.key}`"
              class="space-y-1"
            >
              <div class="flex items-center justify-between text-xs sm:text-sm font-bold">
                <span class="text-slate-700">{{ axis.title }}</span>
                <span class="text-[#1E40AF]">{{ getScoreSubtitle(axis.key) }}</span>
              </div>
              <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  class="h-full bg-[#1E40AF] rounded-full transition-all duration-500"
                  :style="{ width: `${axis.percent}%` }"
                ></div>
              </div>
            </div>
          </div>
        </div>

      </div>

      <!-- CARD 2: Ringkasan & Kesimpulan Strategis -->
      <div class="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-slate-200/80 shadow-xs mb-12">
        <h2 class="text-xl sm:text-2xl font-bold text-[#1E40AF] mb-4 sm:mb-5">
          Ringkasan Hasil
        </h2>

        <h3 class="text-base sm:text-lg font-bold text-slate-900 mb-3">
          {{ resultData.summaryTitle }}
        </h3>

        <div class="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          <p
            v-for="(para, idx) in resultData.summaryParagraphs"
            :key="idx"
          >
            {{ para }}
          </p>
        </div>
      </div>

      <!-- Bottom Action -->
      <div class="flex justify-center pb-12">
        <button
          @click="$emit('back')"
          type="button"
          class="px-10 py-3.5 rounded-xl bg-[#1E40AF] hover:bg-blue-800 active:scale-95 text-white font-bold text-sm sm:text-base transition-all shadow-sm cursor-pointer focus:outline-none"
        >
          Kembali ke Halaman Assessment
        </button>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

export interface PersonaTraitCard {
  type: string
  title: string
  tagline: string
  description: string
  bgBadgeColor?: string
  iconColor?: string
  iconType?: string
}

export interface PersonaResultData {
  scores: Record<string, number>
  rawTotals?: Record<string, number>
  maxScores?: Record<string, number>
  dominantTraits: PersonaTraitCard[]
  summaryTitle: string
  summaryParagraphs: string[]
}

const props = defineProps<{
  resultData: PersonaResultData
}>()

defineEmits<{
  (e: 'back'): void
}>()

const personaAxes = [
  { key: 'mentor', title: 'Mentor', angleDeg: -90, anchor: 'middle' as const },
  { key: 'energizer', title: 'Energizer', angleDeg: -18, anchor: 'start' as const },
  { key: 'pragmatist', title: 'Pragmatist', angleDeg: 54, anchor: 'start' as const },
  { key: 'innovator', title: 'Innovator', angleDeg: 126, anchor: 'end' as const },
  { key: 'conformist', title: 'Conformist', angleDeg: 198, anchor: 'end' as const },
]

const cx = 190
const cy = 180
const maxR = 108

const polarToCartesian = (angleDeg: number, radius: number) => {
  const rad = (angleDeg * Math.PI) / 180
  return {
    x: Math.round((cx + radius * Math.cos(rad)) * 10) / 10,
    y: Math.round((cy + radius * Math.sin(rad)) * 10) / 10,
  }
}

const axesMeta = computed(() => {
  return personaAxes.map(axis => {
    const outer = polarToCartesian(axis.angleDeg, maxR)
    const labelOffset = axis.angleDeg === -90 ? maxR + 26 : maxR + 20
    const labelPos = polarToCartesian(axis.angleDeg, labelOffset)
    if (axis.angleDeg === -90) {
      labelPos.y -= 6
    }
    return {
      ...axis,
      outer,
      labelPos,
    }
  })
})

const getRingPoints = (scaleFactor: number) => {
  return personaAxes
    .map(axis => {
      const pt = polarToCartesian(axis.angleDeg, maxR * scaleFactor)
      return `${pt.x},${pt.y}`
    })
    .join(' ')
}

const getPercent = (key: string): number => {
  const val = props.resultData.scores?.[key]
  if (typeof val === 'number' && !Number.isNaN(val)) {
    return Math.max(10, Math.min(100, val))
  }
  return 50
}

const dataPoints = computed(() => {
  return personaAxes.map(axis => {
    const pct = getPercent(axis.key)
    const pt = polarToCartesian(axis.angleDeg, (pct / 100) * maxR)
    return { key: axis.key, ...pt }
  })
})

const dataPolygonPoints = computed(() => {
  return dataPoints.value.map(p => `${p.x},${p.y}`).join(' ')
})

const getScoreSubtitle = (key: string) => {
  const raw = props.resultData.rawTotals?.[key]
  const max = props.resultData.maxScores?.[key]
  const pct = Math.round(props.resultData.scores?.[key] ?? 0)
  if (raw !== undefined && max !== undefined) {
    return `${raw}/${max} poin (${pct}%)`
  }
  return `${pct}%`
}

const personaBreakdown = computed(() => {
  return personaAxes
    .map(axis => ({
      key: axis.key,
      title: axis.title,
      percent: Math.round(props.resultData.scores?.[axis.key] ?? 0),
    }))
    .sort((a, b) => b.percent - a.percent)
})
</script>
