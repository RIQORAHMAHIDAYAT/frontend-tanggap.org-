<template>
  <DashboardLayout
    :user-name="teacherName"
    :user-initials="teacherInitials"
    :menu-items="teacherMenuItems"
  >
    <div class="space-y-6 md:space-y-8 select-none">
      <!-- 1. Header & Info Kode Kelas Guru -->
      <header class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div class="space-y-2">
          <h1 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1E40AF] tracking-tight">
            Monitoring Gamifikasi
          </h1>
          <p class="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            Pantau skor kuis (10 poin/soal benar) dan progres modul gamifikasi siswa yang bergabung dengan kode kelas Anda.
          </p>
        </div>

        <div
          v-if="currentClassroomBadge"
          class="bg-white rounded-2xl px-5 py-3.5 border border-blue-200 shadow-xs flex items-center gap-4 self-start lg:self-auto"
        >
          <div>
            <span class="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {{ currentClassroomBadge.name }}
            </span>
            <span class="font-mono text-lg font-extrabold text-[#1E40AF]">
              Kode: {{ currentClassroomBadge.code }}
            </span>
          </div>
          <button
            @click="copyCode(currentClassroomBadge.code)"
            type="button"
            class="px-3.5 py-2 rounded-xl bg-[#1E40AF] hover:bg-blue-800 text-white font-bold text-xs transition-all cursor-pointer active:scale-95"
          >
            {{ isCopied ? '✓ Tersalin' : 'Salin Kode' }}
          </button>
        </div>
      </header>

      <!-- Pilihan Kelas (hanya tampil jika akun Guru ini memiliki lebih dari 1 kelas sendiri) -->
      <div v-if="classrooms.length > 1" class="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span class="block text-xs font-bold uppercase tracking-wider text-slate-500">Filter Kelas Anda</span>
          <span class="text-sm text-slate-600">Menampilkan siswa sesuai kode kelas milik akun Anda.</span>
        </div>
        <select
          v-model="selectedClassId"
          @change="fetchTeacherGamification"
          class="px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-[#1E40AF] focus:outline-none focus:border-[#1E40AF] cursor-pointer"
        >
          <option value="all">Semua Kelas Saya ({{ classrooms.length }} Kelas)</option>
          <option v-for="c in classrooms" :key="c.id" :value="String(c.id)">
            {{ c.name }} (Kode: {{ c.code }}) — {{ c.studentsCount }} Siswa
          </option>
        </select>
      </div>

      <!-- 2. Kartu Ringkasan Kelas -->
      <section class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <div class="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200/60 flex items-center justify-center text-[#1E40AF] shrink-0">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <span class="font-bold text-slate-800 text-sm md:text-base">Siswa di Kelas Anda</span>
          </div>
          <div class="mt-5">
            <div class="text-4xl font-extrabold text-slate-900">{{ summary.totalStudentsInClass }}</div>
            <p class="text-xs text-slate-500 font-medium mt-1">Tergabung melalui kode kelas Anda</p>
          </div>
        </div>

        <div class="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200/60 flex items-center justify-center text-emerald-600 shrink-0">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span class="font-bold text-slate-800 text-sm md:text-base">Siswa Sudah Bermain</span>
          </div>
          <div class="mt-5">
            <div class="text-4xl font-extrabold text-slate-900">{{ summary.studentsPlaying }}</div>
            <p class="text-xs text-slate-500 font-medium mt-1">
              {{ summary.totalCompletions }} penyelesaian dari {{ summary.totalActiveModules }} modul aktif
            </p>
          </div>
        </div>

        <div class="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200/60 flex items-center justify-center text-amber-600 shrink-0">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <span class="font-bold text-slate-800 text-sm md:text-base">Rata-rata Poin Kelas</span>
          </div>
          <div class="mt-5">
            <div class="text-4xl font-extrabold text-[#1E40AF]">{{ summary.averageClassScore }}</div>
            <p class="text-xs text-slate-500 font-medium mt-1">
              Dari maksimal {{ summary.maxPossibleScore }} poin total
            </p>
          </div>
        </div>
      </section>

      <!-- 3. Grafik Capaian Kelas per Modul Gamifikasi -->
      <section class="bg-white rounded-3xl md:rounded-[32px] p-6 sm:p-8 border border-slate-200/80 shadow-xs">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 class="text-xl sm:text-2xl font-bold text-[#1E40AF] tracking-tight">
              Grafik Capaian Modul di Kelas Anda
            </h2>
            <p class="text-slate-500 text-xs sm:text-sm mt-0.5">
              Perbandingan partisipasi siswa kelas dan rata-rata ketepatan jawaban tiap modul.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-5 text-xs sm:text-sm font-semibold text-slate-700">
            <div class="flex items-center gap-2">
              <span class="w-3.5 h-3.5 rounded-full bg-[#60A5FA]"></span>
              <span>Partisipasi Kelas (%)</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-3.5 h-3.5 rounded-full bg-[#1E40AF]"></span>
              <span>Ketepatan Skor (%)</span>
            </div>
          </div>
        </div>

        <div v-if="moduleChart.length > 0" class="pt-3">
          <div class="relative h-56 sm:h-64 flex flex-col justify-between">
            <div class="absolute inset-0 flex flex-col justify-between pointer-events-none">
              <div v-for="grid in [100, 75, 50, 25, 0]" :key="grid" class="flex items-center gap-3">
                <span class="w-8 text-right text-xs font-medium text-slate-400 select-none">
                  {{ grid }}%
                </span>
                <div class="flex-1 border-b border-slate-100"></div>
              </div>
            </div>

            <div class="h-full ml-11 flex items-end justify-around relative z-10 pt-2 pb-1">
              <div
                v-for="bar in moduleChart"
                :key="bar.moduleId"
                class="flex flex-col items-center h-full justify-end group"
              >
                <div class="flex items-end gap-2 sm:gap-3 h-full pb-1">
                  <div
                    class="w-6 sm:w-8 bg-[#60A5FA] rounded-t-lg transition-all duration-500 group-hover:opacity-90"
                    :style="{ height: `${Math.max(bar.completionRate, 3)}%` }"
                    :title="`${bar.title} — Partisipasi: ${bar.completedStudents}/${bar.totalBaseStudents} siswa (${bar.completionRate}%)`"
                  ></div>
                  <div
                    class="w-6 sm:w-8 bg-[#1E40AF] rounded-t-lg transition-all duration-500 group-hover:opacity-90"
                    :style="{ height: `${Math.max(bar.accuracyRate, 3)}%` }"
                    :title="`${bar.title} — Rata-rata Skor: ${bar.avgScore}/${bar.maxScore} Poin (${bar.accuracyRate}%)`"
                  ></div>
                </div>
                <span class="text-xs font-bold text-slate-800 mt-2 text-center">
                  {{ bar.label }}
                </span>
                <span class="text-[11px] text-slate-500 font-medium text-center max-w-[140px] truncate" :title="bar.title">
                  {{ bar.avgScore }}/{{ bar.maxScore }} Poin
                </span>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="py-12 text-center text-slate-400 text-sm font-medium">
          Belum ada data modul gamifikasi untuk ditampilkan.
        </div>
      </section>

      <!-- 4. Tabel Daftar Nilai Gamifikasi Siswa Kelas -->
      <section class="bg-white rounded-3xl md:rounded-[32px] p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 class="text-xl sm:text-2xl font-bold text-[#1E40AF] tracking-tight">
              Daftar Nilai Gamifikasi Siswa Kelas Anda
            </h2>
            <p class="text-slate-500 text-xs sm:text-sm mt-0.5">
              Hanya menampilkan siswa yang masuk menggunakan kode kelas Anda.
            </p>
          </div>

          <div class="w-full sm:w-72">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Cari nama siswa..."
              class="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 text-sm focus:outline-none focus:border-[#1E40AF]"
            />
          </div>
        </div>

        <div v-if="isLoading" class="py-12 text-center text-slate-400 text-sm font-medium">
          Memuat nilai gamifikasi siswa...
        </div>

        <div v-else-if="filteredStudents.length > 0" class="overflow-x-auto border border-slate-200/80 rounded-2xl">
          <table class="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr class="border-b border-slate-100 bg-slate-50/70 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th class="py-3.5 px-5">Nama Siswa</th>
                <th class="py-3.5 px-4">Kelas</th>
                <th class="py-3.5 px-4 text-center">Progres Modul</th>
                <th class="py-3.5 px-4 text-center">Jawaban Benar</th>
                <th class="py-3.5 px-4 text-center">Total Poin</th>
                <th class="py-3.5 px-4 text-center">Terakhir Bermain</th>
                <th class="py-3.5 px-5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-xs sm:text-sm">
              <tr
                v-for="st in filteredStudents"
                :key="st.userId"
                class="hover:bg-slate-50/70 transition-colors"
              >
                <td class="py-4 px-5">
                  <div class="font-bold text-slate-900">{{ st.name }}</div>
                  <div class="text-xs text-slate-400">{{ st.email }}</div>
                </td>
                <td class="py-4 px-4">
                  <template v-if="st.primaryClass">
                    <span class="font-semibold text-slate-800">{{ st.primaryClass.name }}</span>
                    <span class="ml-1.5 font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#1E40AF] border border-blue-100">
                      {{ st.primaryClass.code }}
                    </span>
                  </template>
                </td>
                <td class="py-4 px-4 text-center">
                  <span
                    class="inline-block px-2.5 py-1 rounded-full text-xs font-bold"
                    :class="st.modulesCompleted > 0 ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500'"
                  >
                    {{ st.modulesCompleted }} / {{ st.totalModules }} Modul
                  </span>
                </td>
                <td class="py-4 px-4 text-center font-semibold text-slate-700">
                  <template v-if="st.modulesCompleted > 0">
                    {{ st.totalCorrect }} / {{ st.totalQuestions }} ({{ st.accuracyRate }}%)
                  </template>
                  <span v-else class="text-slate-400">Belum mengerjakan</span>
                </td>
                <td class="py-4 px-4 text-center">
                  <span class="text-base font-extrabold text-[#1E40AF]">{{ st.totalScore }}</span>
                  <span class="text-xs text-slate-400"> / {{ st.maxPossibleScore }}</span>
                </td>
                <td class="py-4 px-4 text-center text-slate-500">
                  {{ formatDateShort(st.lastPlayedAt) }}
                </td>
                <td class="py-4 px-5 text-center">
                  <button
                    @click="selectedStudent = st"
                    type="button"
                    class="px-3.5 py-1.5 rounded-xl border border-blue-600 text-blue-600 hover:bg-blue-50 active:scale-95 font-bold text-xs transition-all cursor-pointer"
                  >
                    Detail
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div v-else class="text-center py-10 px-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
          <p class="font-bold text-slate-800 text-base mb-1">Belum Ada Siswa pada Kode Kelas Ini</p>
          <p class="text-slate-500 text-xs sm:text-sm max-w-md mx-auto">
            Bagikan kode kelas Anda kepada siswa agar mereka bergabung dan nilai kuis gamifikasinya otomatis terpantau di halaman ini.
          </p>
        </div>
      </section>
    </div>

    <!-- Modal Detail Rincian Modul & Refleksi Siswa (Read-Only untuk Guru) -->
    <div
      v-if="selectedStudent"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"
      @click.self="selectedStudent = null"
    >
      <div class="bg-white rounded-3xl max-w-xl w-full max-h-[88vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-7 space-y-5">
        <div class="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h3 class="text-lg sm:text-xl font-extrabold text-slate-900">
              {{ selectedStudent.name }}
            </h3>
            <p class="text-xs text-slate-500">
              Total Skor: <strong class="text-[#1E40AF]">{{ selectedStudent.totalScore }} / {{ selectedStudent.maxPossibleScore }} Poin</strong> •
              Modul Selesai: <strong>{{ selectedStudent.modulesCompleted }} / {{ selectedStudent.totalModules }}</strong>
            </p>
          </div>
          <button
            @click="selectedStudent = null"
            type="button"
            class="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div class="space-y-3">
          <div
            v-for="m in selectedStudent.moduleDetails"
            :key="m.moduleId"
            class="p-4 rounded-2xl border"
            :class="m.isCompleted ? 'bg-white border-slate-200' : 'bg-slate-50 border-slate-200/70'"
          >
            <div class="flex items-start justify-between gap-2">
              <div>
                <span class="text-[11px] font-extrabold uppercase text-[#1E40AF]">Level {{ m.level }}</span>
                <h4 class="font-bold text-slate-900 text-sm sm:text-base">{{ m.title }}</h4>
              </div>
              <span
                class="px-2.5 py-1 rounded-lg text-xs font-extrabold shrink-0"
                :class="m.isCompleted ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'"
              >
                {{ m.isCompleted ? `${m.score} / ${m.maxScore} Poin` : 'Belum Dikerjakan' }}
              </span>
            </div>

            <div v-if="m.isCompleted" class="mt-2 text-xs text-slate-600 space-y-1">
              <div>Jawaban Benar: <strong>{{ m.correctCount }} dari {{ m.totalQuestions }} soal ({{ m.accuracyRate }}%)</strong></div>
              <div v-if="m.completedAt">Diselesaikan pada: {{ formatDateShort(m.completedAt) }}</div>
              <div v-if="m.reflectionAnswer" class="mt-2 p-3 rounded-xl bg-blue-50/70 border border-blue-100 text-slate-700">
                <span class="font-bold text-[#1E40AF] block text-[11px] uppercase mb-0.5">Jawaban Refleksi Siswa:</span>
                {{ m.reflectionAnswer }}
              </div>
            </div>
          </div>
        </div>

        <div class="flex justify-end pt-3 border-t border-slate-100">
          <button
            @click="selectedStudent = null"
            type="button"
            class="px-5 py-2.5 rounded-xl bg-[#1E40AF] hover:bg-blue-800 text-white font-bold text-sm cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>

    <FloatingSupport />
  </DashboardLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import DashboardLayout from '../../components/layouts/DashboardLayout.vue'
import FloatingSupport from '../../components/dashboard/FloatingSupport.vue'
import { api, isMockMode } from '../../services/api'

const getInitialTeacher = () => {
  try {
    const raw = localStorage.getItem('tanggap_user')
    if (raw) {
      const u = JSON.parse(raw)
      const name = u.name || 'Guru BK'
      const initials = name
        .trim()
        .split(/\s+/)
        .map((n: string) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
      return { name, initials, classCode: u.classCode || '' }
    }
  } catch {}
  return { name: 'Guru BK', initials: 'GB', classCode: '' }
}

const init = getInitialTeacher()
const teacherName = ref(init.name)
const teacherInitials = ref(init.initials)

const teacherMenuItems = [
  { label: 'Dashboard', path: '/dashboard_guru' },
  { label: 'Monitoring Assessment', path: '/monitoring_guru' },
  { label: 'Monitoring Gamifikasi', path: '/monitoring_gamifikasi_guru' },
  { label: 'Amigo', path: '/amigo' },
  { label: 'Action Toolkit', path: '/action-toolkit' },
]

const isLoading = ref(false)
const isCopied = ref(false)
const selectedClassId = ref('all')
const searchQuery = ref('')

const classrooms = ref<Array<{ id: number; name: string; code: string; schoolName: string; studentsCount: number }>>([])
const activeClassroom = ref<{ id: number; name: string; code: string; schoolName: string } | null>(null)
const summary = ref({
  totalStudentsInClass: 0,
  studentsPlaying: 0,
  totalCompletions: 0,
  averageClassScore: 0,
  totalActiveModules: 0,
  maxPossibleScore: 0,
})
const moduleChart = ref<any[]>([])
const students = ref<any[]>([])
const selectedStudent = ref<any | null>(null)

const currentClassroomBadge = computed(() => {
  if (activeClassroom.value) return activeClassroom.value
  if (classrooms.value.length === 1) return classrooms.value[0]
  return null
})

const filteredStudents = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return students.value
  return students.value.filter(
    s =>
      String(s.name || '').toLowerCase().includes(q) ||
      String(s.email || '').toLowerCase().includes(q)
  )
})

const copyCode = async (code: string) => {
  if (!code) return
  try {
    await navigator.clipboard.writeText(code)
    isCopied.value = true
    setTimeout(() => {
      isCopied.value = false
    }, 2200)
  } catch {}
}

const formatDateShort = (iso: string | null) => {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return iso
  }
}

const fetchTeacherGamification = async () => {
  if (isMockMode()) return
  isLoading.value = true
  try {
    const query = selectedClassId.value !== 'all' ? `?classId=${encodeURIComponent(selectedClassId.value)}` : ''
    const res = await api.get<any>(`teacher/gamification-monitoring${query}`)
    if (res?.success) {
      if (res.teacherName) teacherName.value = res.teacherName
      classrooms.value = Array.isArray(res.classrooms) ? res.classrooms : []
      activeClassroom.value = res.activeClassroom || null
      summary.value = res.summary || summary.value
      moduleChart.value = Array.isArray(res.moduleChart) ? res.moduleChart : []
      students.value = Array.isArray(res.students) ? res.students : []
    }
  } catch (err) {
    console.warn('Gagal memuat monitoring gamifikasi guru:', err)
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchTeacherGamification()
})
</script>
