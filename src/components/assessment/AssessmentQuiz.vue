<template>
  <div class="min-h-screen bg-[#FAF9FF] font-sans text-slate-800 antialiased py-6 sm:py-10 px-4 sm:px-6 lg:px-8 selection:bg-blue-100 selection:text-blue-900">
    <div class="max-w-3xl mx-auto">

      <!-- Top Navigation: Kembali & Badge Jenis Tes -->
      <div class="mb-5 sm:mb-7 flex items-center justify-between gap-3">
        <button
          @click="handleBack"
          type="button"
          class="inline-flex items-center gap-2 text-slate-700 hover:text-[#1E40AF] font-medium text-sm sm:text-base transition-colors cursor-pointer group focus:outline-none"
        >
          <span class="transform transition-transform group-hover:-translate-x-1 duration-200">←</span>
          <span>Kembali</span>
        </button>

        <span class="px-3 py-1 rounded-full text-xs font-bold bg-[#EEF4FF] text-[#1E40AF] border border-blue-200/70">
          {{ categoryBadge }}
        </span>
      </div>

      <!-- Loading Skeleton -->
      <div v-if="isLoading" class="space-y-4">
        <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 animate-pulse space-y-4">
          <div class="h-6 bg-slate-200 rounded-lg w-2/3"></div>
          <div class="h-4 bg-slate-100 rounded-lg w-full"></div>
          <div class="h-2.5 bg-slate-100 rounded-full w-full"></div>
        </div>
        <div v-for="n in 3" :key="n" class="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 animate-pulse space-y-4">
          <div class="h-4 bg-slate-200 rounded w-5/6"></div>
          <div class="grid grid-cols-5 gap-2">
            <div v-for="b in 5" :key="b" class="h-11 bg-slate-100 rounded-xl"></div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else-if="questions.length === 0" class="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 text-center shadow-xs">
        <p class="text-slate-700 font-bold text-base sm:text-lg mb-2">Belum ada soal aktif untuk {{ categoryBadge }}.</p>
        <p class="text-slate-500 text-sm mb-6">Silakan hubungi Admin atau Guru BK untuk mengaktifkan butir soal.</p>
        <button
          @click="$emit('back')"
          type="button"
          class="px-6 py-2.5 rounded-xl bg-[#1E40AF] text-white font-bold text-sm cursor-pointer"
        >
          Kembali
        </button>
      </div>

      <!-- Main Quiz Content -->
      <template v-else>
        <!-- Header & Progress Card -->
        <div class="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-xs mb-6 sm:mb-8">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <h1 class="text-lg sm:text-2xl font-extrabold text-[#1E40AF] tracking-tight">
              {{ testTitle }}
            </h1>
            <span class="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
              Bagian {{ currentPhaseIndex + 1 }} dari {{ activePhases.length }}
            </span>
          </div>

          <p class="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
            {{ scaleInstruction }}
          </p>

          <!-- Progress Bar -->
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>{{ currentPhaseTitle }}</span>
              <span>Terjawab {{ answeredCount }} dari {{ questions.length }} soal ({{ progressPercent }}%)</span>
            </div>
            <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                class="h-full bg-[#1E40AF] rounded-full transition-all duration-300"
                :style="{ width: `${progressPercent}%` }"
              ></div>
            </div>
          </div>
        </div>

        <!-- Validation Banner -->
        <div
          v-if="showValidationError"
          class="mb-5 bg-amber-50 border border-amber-200 text-amber-800 rounded-2xl px-4 py-3 text-xs sm:text-sm font-medium flex items-center gap-2.5"
        >
          <span>⚠️</span>
          <span>Masih ada {{ unansweredInCurrentPhase }} pertanyaan di bagian ini yang belum dijawab.</span>
        </div>

        <!-- Questions List -->
        <div class="space-y-4 sm:space-y-5">
          <div
            v-for="(question, idx) in currentQuestions"
            :key="question.id"
            :id="`quiz-q-${question.id}`"
            class="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 border shadow-xs transition-all"
            :class="showValidationError && answers[question.id] === undefined
              ? 'border-amber-400 ring-2 ring-amber-100'
              : 'border-slate-200/80'"
          >
            <div class="flex items-start gap-3 mb-5">
              <span class="w-7 h-7 rounded-lg bg-[#EEF4FF] text-[#1E40AF] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                {{ getQuestionNumber(idx) }}
              </span>
              <p class="text-sm sm:text-base font-medium text-slate-800 leading-relaxed">
                {{ question.text }}
                <span class="text-rose-500 font-bold">*</span>
              </p>
            </div>

            <!-- Scale Buttons (1..scaleMax) -->
            <div
              class="grid gap-2 sm:gap-3"
              :class="scaleGridClass"
            >
              <button
                v-for="val in scaleMax"
                :key="val"
                @click="selectAnswer(question.id, val)"
                type="button"
                class="h-11 sm:h-12 rounded-xl font-bold text-sm sm:text-base transition-all cursor-pointer focus:outline-none border flex items-center justify-center active:scale-95"
                :class="answers[question.id] === val
                  ? 'bg-[#1E40AF] text-white border-[#1E40AF] shadow-sm'
                  : 'bg-slate-50/70 hover:bg-blue-50 text-slate-700 border-slate-200 hover:border-blue-300'"
              >
                {{ val }}
              </button>
            </div>

            <!-- Scale Extremes + Selected Label -->
            <div class="mt-2.5 flex items-center justify-between text-[11px] sm:text-xs text-slate-500 gap-2">
              <span>1 = {{ scaleMinLabel }}</span>
              <span
                v-if="answers[question.id]"
                class="font-bold text-[#1E40AF] bg-[#EEF4FF] px-2.5 py-0.5 rounded-full text-[11px]"
              >
                Dipilih: {{ answers[question.id] }} — {{ getScaleLabel(answers[question.id]!) }}
              </span>
              <span>{{ scaleMax }} = {{ scaleMaxLabel }}</span>
            </div>
          </div>
        </div>

        <!-- Bottom Navigation -->
        <div class="mt-7 sm:mt-9 flex items-center justify-between gap-3">
          <button
            @click="handleBack"
            type="button"
            class="px-5 sm:px-7 py-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-sm sm:text-base transition-all cursor-pointer active:scale-95"
          >
            {{ currentPhaseIndex > 0 ? '← Sebelumnya' : 'Batal' }}
          </button>

          <button
            v-if="currentPhaseIndex < activePhases.length - 1"
            @click="nextPhase"
            type="button"
            class="px-6 sm:px-8 py-3 rounded-xl bg-[#1E40AF] hover:bg-blue-800 text-white font-bold text-sm sm:text-base transition-all shadow-sm cursor-pointer active:scale-95"
          >
            Lanjut →
          </button>

          <button
            v-else
            @click="submitQuiz"
            type="button"
            class="px-6 sm:px-9 py-3 rounded-xl bg-[#1E40AF] hover:bg-blue-800 text-white font-bold text-sm sm:text-base transition-all shadow-sm cursor-pointer active:scale-95"
          >
            Selesai & Lihat Hasil
          </button>
        </div>
      </template>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import {
  assessmentService,
  type AssessmentCategory,
  type AssessmentQuestionItem,
  type AssessmentPhaseInfo,
} from '../../services/assessmentService'
import { assessmentQuestions as fallbackQuestions, phaseTitles as fallbackPhaseTitles } from '../../data/assessmentQuestions'

const props = withDefaults(defineProps<{
  category?: AssessmentCategory
}>(), {
  category: 'assessment',
})

const emit = defineEmits<{
  (e: 'back'): void
  (e: 'complete', payload: {
    answers: Record<number, number>
    category: AssessmentCategory
    scaleMax: number
    questions: AssessmentQuestionItem[]
  }): void
}>()

const isLoading = ref(true)
const questions = ref<AssessmentQuestionItem[]>([])
const phasesMeta = ref<AssessmentPhaseInfo[]>([])
const testTitle = ref('Assessment Skill Resolusi Konflik')
const scaleMax = ref(props.category === 'assessment' ? 7 : 5)
const currentPhaseIndex = ref(0)
const answers = ref<Record<number, number>>({})
const showValidationError = ref(false)

const categoryBadge = computed(() => {
  if (props.category === 'pretest') return 'Pre-test'
  if (props.category === 'posttest') return 'Post-test'
  return 'Assessment'
})

const scaleLabelsMap = computed<Record<number, string>>(() => {
  if (scaleMax.value === 3) {
    return {
      1: 'Tidak Setuju',
      2: 'Setuju',
      3: 'Sangat Setuju',
    } as Record<number, string>
  }
  if (scaleMax.value === 5) {
    return {
      1: 'Sangat Tidak Setuju',
      2: 'Tidak Setuju',
      3: 'Netral',
      4: 'Setuju',
      5: 'Sangat Setuju',
    } as Record<number, string>
  }
  return {
    1: 'Sangat Tidak Setuju',
    2: 'Tidak Setuju',
    3: 'Agak Tidak Setuju',
    4: 'Netral',
    5: 'Agak Setuju',
    6: 'Setuju',
    7: 'Sangat Setuju',
  } as Record<number, string>
})

const scaleMinLabel = computed(() => scaleLabelsMap.value[1] || 'Sangat Tidak Setuju')
const scaleMaxLabel = computed(() => scaleLabelsMap.value[scaleMax.value] || 'Sangat Setuju')

const getScaleLabel = (val: number) => scaleLabelsMap.value[val] || ''

const scaleInstruction = computed(() => {
  return `Pilih angka 1 sampai ${scaleMax.value} yang paling menggambarkan sikap dan pengalaman Anda. (1 = ${scaleMinLabel.value}, ${scaleMax.value} = ${scaleMaxLabel.value})`
})

const scaleGridClass = computed(() => {
  if (scaleMax.value === 3) return 'grid-cols-3'
  if (scaleMax.value === 5) return 'grid-cols-5'
  return 'grid-cols-7'
})

const activePhases = computed<number[]>(() => {
  const unique = Array.from(new Set(questions.value.map(q => q.phase))).sort((a, b) => a - b)
  return unique
})

const currentPhaseNumber = computed(() => activePhases.value[currentPhaseIndex.value] ?? 1)

const currentPhaseTitle = computed(() => {
  if (props.category !== 'assessment') {
    return `Bagian ${currentPhaseIndex.value + 1} dari ${activePhases.value.length}`
  }
  const found = phasesMeta.value.find(p => p.phase === currentPhaseNumber.value)
  return found?.title || fallbackPhaseTitles[currentPhaseNumber.value] || `Bagian ${currentPhaseIndex.value + 1}`
})

const currentQuestions = computed(() => {
  return questions.value.filter(q => q.phase === currentPhaseNumber.value)
})

const answeredCount = computed(() => Object.keys(answers.value).length)

const progressPercent = computed(() => {
  if (questions.value.length === 0) return 0
  return Math.round((answeredCount.value / questions.value.length) * 100)
})

const unansweredInCurrentPhase = computed(() => {
  return currentQuestions.value.filter(q => answers.value[q.id] === undefined).length
})

const getQuestionNumber = (localIndex: number) => {
  const prevCount = questions.value.filter(q => q.phase < currentPhaseNumber.value).length
  return prevCount + localIndex + 1
}

const loadQuestions = async () => {
  isLoading.value = true
  answers.value = {}
  currentPhaseIndex.value = 0
  showValidationError.value = false

  try {
    const res = await assessmentService.getAssessments(props.category)
    questions.value = res.questions || []
    phasesMeta.value = res.phases || []
    testTitle.value = res.title || categoryBadge.value
    scaleMax.value = res.scaleMax || (props.category === 'assessment' ? 7 : 5)
  } catch (err) {
    console.warn('Gagal memuat soal dari API, menggunakan fallback jika tersedia:', err)
    if (props.category === 'assessment') {
      questions.value = fallbackQuestions.map((q, idx) => ({
        id: q.id,
        category: 'assessment',
        text: q.text,
        phase: q.phase,
        dimension: q.dimension,
        order: idx + 1,
        is_active: true,
      }))
      scaleMax.value = 7
    } else {
      questions.value = []
    }
  } finally {
    isLoading.value = false
  }
}

watch(() => props.category, () => {
  loadQuestions()
})

onMounted(() => {
  loadQuestions()
})

const selectAnswer = (questionId: number, value: number) => {
  answers.value[questionId] = value
  if (showValidationError.value && unansweredInCurrentPhase.value === 0) {
    showValidationError.value = false
  }
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const validateCurrentPhase = (): boolean => {
  const firstMissing = currentQuestions.value.find(q => answers.value[q.id] === undefined)
  if (!firstMissing) {
    showValidationError.value = false
    return true
  }
  showValidationError.value = true
  const el = document.getElementById(`quiz-q-${firstMissing.id}`)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
  return false
}

const nextPhase = () => {
  if (!validateCurrentPhase()) return
  if (currentPhaseIndex.value < activePhases.value.length - 1) {
    currentPhaseIndex.value++
    scrollToTop()
  }
}

const handleBack = () => {
  if (currentPhaseIndex.value > 0) {
    showValidationError.value = false
    currentPhaseIndex.value--
    scrollToTop()
  } else {
    emit('back')
  }
}

const submitQuiz = () => {
  if (!validateCurrentPhase()) return
  emit('complete', {
    answers: answers.value,
    category: props.category,
    scaleMax: scaleMax.value,
    questions: questions.value,
  })
}
</script>
