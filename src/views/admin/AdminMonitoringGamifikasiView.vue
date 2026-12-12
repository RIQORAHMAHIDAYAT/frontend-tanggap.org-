<template>
  <AdminLayout>
    <div class="space-y-8 select-none">
      <!-- Header -->
      <header class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="space-y-2">
          <h1 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Monitoring Gamifikasi
          </h1>
          <p class="text-slate-600 text-sm sm:text-base md:text-lg">
            Pantau ringkasan kuis gamifikasi keseluruhan platform serta kelola nilai siswa tiap akun guru dan kelas.
          </p>
        </div>

        <button
          @click="fetchMonitoring"
          :disabled="isLoading"
          type="button"
          class="px-5 py-2.5 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs sm:text-sm shadow-2xs transition-all cursor-pointer self-start sm:self-auto flex items-center gap-2"
        >
          <span>{{ isLoading ? 'Memuat...' : 'Segarkan Data' }}</span>
        </button>
      </header>

      <!-- BAGIAN 1: RINGKASAN BESAR KESELURUHAN PLATFORM (GLOBAL) -->
      <section class="space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-extrabold uppercase tracking-wider text-slate-500">
            Ringkasan Keseluruhan Platform (Global)
          </h2>
          <span class="text-xs font-semibold text-slate-400">
            Skala penilaian: 10 poin / soal benar
          </span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          <!-- Card 1: Total Siswa Bermain -->
          <div class="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200/60 flex items-center justify-center shrink-0 text-emerald-600">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <span class="font-bold text-slate-800 text-sm md:text-base">
                Total Siswa Bermain
              </span>
            </div>
            <div class="mt-6">
              <div class="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                {{ globalSummary.totalStudentsPlaying }}
              </div>
              <p class="text-xs text-slate-500 font-medium mt-1.5">
                Dari {{ globalSummary.totalStudentsRegistered }} akun siswa terdaftar
              </p>
            </div>
          </div>

          <!-- Card 2: Total Modul Diselesaikan -->
          <div class="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200/60 flex items-center justify-center shrink-0 text-amber-600">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span class="font-bold text-slate-800 text-sm md:text-base">
                Modul Diselesaikan
              </span>
            </div>
            <div class="mt-6">
              <div class="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                {{ globalSummary.totalCompletions }}
              </div>
              <p class="text-xs text-slate-500 font-medium mt-1.5">
                Pada {{ globalSummary.totalActiveModules }} modul kuis aktif
              </p>
            </div>
          </div>

          <!-- Card 3: Rata-rata Poin Global -->
          <div class="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-2xl bg-cyan-50 border border-cyan-200/60 flex items-center justify-center shrink-0 text-cyan-600">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <span class="font-bold text-slate-800 text-sm md:text-base">
                Rata-rata Total Poin
              </span>
            </div>
            <div class="mt-6">
              <div class="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                {{ globalSummary.averageTotalScore }}
              </div>
              <p class="text-xs text-slate-500 font-medium mt-1.5">
                Maksimal {{ globalSummary.maxPossibleScore }} poin total
              </p>
            </div>
          </div>

          <!-- Card 4: Kelas & Akun Guru -->
          <div class="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200/60 flex items-center justify-center shrink-0 text-indigo-600">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <span class="font-bold text-slate-800 text-sm md:text-base">
                Kelas & Akun Guru
              </span>
            </div>
            <div class="mt-6">
              <div class="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                {{ globalSummary.totalActiveClasses }}
              </div>
              <p class="text-xs text-slate-500 font-medium mt-1.5">
                Terhubung dengan {{ globalSummary.totalTeachers }} akun Guru/Sekolah
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- BAGIAN 2: GRAFIK GLOBAL PER MODUL & AKTIVITAS TERBARU -->
      <section class="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-start">
        <!-- Grafik Batang Performa Modul Gamifikasi -->
        <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
          <div class="mb-6">
            <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Grafik Capaian Modul Gamifikasi
            </h2>
            <p class="text-xs sm:text-sm text-slate-500 mt-1">
              Perbandingan tingkat penyelesaian dan rata-rata ketepatan jawaban seluruh platform.
            </p>
            <div class="flex flex-wrap items-center gap-6 mt-3 text-xs sm:text-sm font-semibold text-slate-700">
              <div class="flex items-center gap-2">
                <span class="w-3.5 h-3.5 rounded-full bg-[#60A5FA]"></span>
                <span>Penyelesaian Siswa (%)</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="w-3.5 h-3.5 rounded-full bg-[#1E40AF]"></span>
                <span>Ketepatan Skor (%)</span>
              </div>
            </div>
          </div>

          <div v-if="globalChart.length > 0" class="pt-4">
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
                  v-for="bar in globalChart"
                  :key="bar.moduleId"
                  class="flex flex-col items-center h-full justify-end group"
                >
                  <div class="flex items-end gap-1.5 sm:gap-2.5 h-full pb-1">
                    <div
                      class="w-5 sm:w-6 bg-[#60A5FA] rounded-t-md transition-all duration-500 group-hover:opacity-90"
                      :style="{ height: `${Math.max(bar.completionRate, 3)}%` }"
                      :title="`${bar.title} — Penyelesaian: ${bar.completionRate}% (${bar.completedStudents} siswa)`"
                    ></div>
                    <div
                      class="w-5 sm:w-6 bg-[#1E40AF] rounded-t-md transition-all duration-500 group-hover:opacity-90"
                      :style="{ height: `${Math.max(bar.accuracyRate, 3)}%` }"
                      :title="`${bar.title} — Rata-rata Skor: ${bar.avgScore} / ${bar.maxScore} Poin (${bar.accuracyRate}%)`"
                    ></div>
                  </div>
                  <span class="text-xs font-bold text-slate-800 mt-2 text-center">
                    {{ bar.label }}
                  </span>
                  <span class="text-[11px] text-slate-500 font-medium text-center">
                    {{ bar.avgScore }}/{{ bar.maxScore }} Poin
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div v-else class="py-16 text-center text-slate-400 text-sm font-medium">
            Belum ada modul gamifikasi aktif untuk ditampilkan.
          </div>
        </div>

        <!-- Aktivitas Gamifikasi Terbaru -->
        <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
          <div class="mb-6">
            <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Aktivitas Kuis Terbaru
            </h2>
            <p class="text-xs sm:text-sm text-slate-500 mt-1">
              Penyelesaian modul gamifikasi terakhir oleh siswa di seluruh sekolah.
            </p>
          </div>

          <div v-if="recentActivities.length > 0" class="bg-[#F8FAFC] rounded-2xl p-4 sm:p-5 divide-y divide-slate-100">
            <div
              v-for="act in recentActivities"
              :key="act.id"
              class="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
            >
              <div class="flex items-center gap-3 min-w-0">
                <div class="w-10 h-10 rounded-2xl bg-blue-100/80 text-[#1E40AF] flex items-center justify-center shrink-0 font-extrabold text-xs">
                  L{{ act.moduleLevel }}
                </div>
                <div class="min-w-0">
                  <h4 class="font-bold text-slate-900 text-sm truncate">
                    {{ act.studentName }}
                  </h4>
                  <p class="text-xs text-slate-500 truncate">
                    {{ act.moduleTitle }} • {{ act.schoolName }}
                  </p>
                </div>
              </div>
              <div class="text-right shrink-0">
                <span class="inline-block px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 font-extrabold text-xs">
                  {{ act.score }} / {{ act.maxScore }} Poin
                </span>
                <span class="block text-[11px] text-slate-400 mt-0.5">
                  {{ formatDateShort(act.completedAt) }}
                </span>
              </div>
            </div>
          </div>
          <div v-else class="bg-[#F8FAFC] rounded-2xl p-8 text-center text-slate-400 text-sm font-medium">
            Belum ada aktivitas pengerjaan modul gamifikasi.
          </div>
        </div>
      </section>

      <!-- BAGIAN 3: MONITORING & PENGELOLAAN TIAP AKUN GURU DAN KELAS -->
      <section class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Monitoring & Pengelolaan Tiap Akun Guru / Kelas
            </h2>
            <p class="text-slate-500 text-xs sm:text-sm mt-1">
              Pilih akun guru atau kode kelas tertentu untuk memantau maupun mengubah nilai gamifikasi siswa pada kelas tersebut.
            </p>
          </div>
          <span class="px-3.5 py-1.5 rounded-xl bg-blue-50 text-[#1E40AF] font-bold text-xs border border-blue-100 self-start md:self-auto">
            Menampilkan {{ filteredStudents.length }} Siswa
          </span>
        </div>

        <!-- Filter Controls: Akun Guru, Kelas / Kode Kelas, & Pencarian Siswa -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <!-- Filter 1: Pilih Akun Guru -->
          <div>
            <label class="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
              Filter Akun Guru
            </label>
            <select
              v-model="selectedTeacherId"
              @change="onTeacherFilterChanged"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 text-sm font-semibold text-slate-800 focus:outline-none focus:border-[#1E40AF] cursor-pointer"
            >
              <option value="all">Semua Akun Guru (Seluruh Platform)</option>
              <option
                v-for="t in teachers"
                :key="t.id"
                :value="String(t.id)"
              >
                {{ t.name }} — {{ t.schoolName }} ({{ t.classrooms.length }} Kelas)
              </option>
            </select>
          </div>

          <!-- Filter 2: Pilih Kelas / Kode Kelas -->
          <div>
            <label class="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
              Filter Kelas & Kode Kelas
            </label>
            <select
              v-model="selectedClassId"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 text-sm font-semibold text-slate-800 focus:outline-none focus:border-[#1E40AF] cursor-pointer"
            >
              <option value="all">
                {{ selectedTeacherObj ? 'Semua Kelas Milik Guru Ini' : 'Semua Kelas (Termasuk Tanpa Kelas)' }}
              </option>
              <option
                v-for="c in availableClassOptions"
                :key="c.id"
                :value="String(c.id)"
              >
                {{ c.name }} (Kode: {{ c.code }}) — {{ c.schoolName }}
              </option>
              <option v-if="!selectedTeacherObj" value="unassigned">
                Belum Bergabung ke Kode Kelas
              </option>
            </select>
          </div>

          <!-- Filter 3: Cari Siswa -->
          <div>
            <label class="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
              Cari Siswa
            </label>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Ketik nama siswa, sekolah, atau kode kelas..."
              class="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-[#1E40AF]"
            />
          </div>
        </div>

        <!-- Banner Ringkasan Akun Guru / Kelas yang Sedang Dipilih -->
        <div
          v-if="selectedTeacherObj || selectedClassroomObj"
          class="rounded-2xl bg-[#F0F5FF] border border-blue-200/80 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full bg-[#1E40AF] text-white text-xs font-bold">
                Scope Monitoring Aktif
              </span>
              <span v-if="selectedTeacherObj" class="text-sm font-extrabold text-slate-900">
                Guru: {{ selectedTeacherObj.name }} ({{ selectedTeacherObj.email }})
              </span>
            </div>
            <p class="text-xs sm:text-sm text-slate-700 font-medium">
              <template v-if="selectedClassroomObj">
                Kelas: <strong>{{ selectedClassroomObj.name }}</strong> • Token Kode Kelas:
                <strong class="font-mono text-[#1E40AF]">{{ selectedClassroomObj.code }}</strong> •
                Sekolah: <strong>{{ selectedClassroomObj.schoolName }}</strong>
              </template>
              <template v-else-if="selectedTeacherObj">
                Sekolah: <strong>{{ selectedTeacherObj.schoolName }}</strong> •
                Kode Kelas Guru:
                <strong class="font-mono text-[#1E40AF]">
                  {{ selectedTeacherObj.classrooms.map(c => `${c.name} (${c.code})`).join(', ') || 'Belum ada kelas' }}
                </strong>
              </template>
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
            <div class="bg-white px-3.5 py-2 rounded-xl border border-blue-100">
              <span class="text-slate-500 block text-[11px] font-semibold">Siswa di Filter</span>
              <strong class="text-slate-900 font-extrabold">{{ filteredStudents.length }} Siswa</strong>
            </div>
            <div class="bg-white px-3.5 py-2 rounded-xl border border-blue-100">
              <span class="text-slate-500 block text-[11px] font-semibold">Sudah Bermain</span>
              <strong class="text-emerald-700 font-extrabold">{{ filteredPlayingCount }} Siswa</strong>
            </div>
            <div class="bg-white px-3.5 py-2 rounded-xl border border-blue-100">
              <span class="text-slate-500 block text-[11px] font-semibold">Rata-rata Poin Kelas</span>
              <strong class="text-[#1E40AF] font-extrabold">{{ filteredAverageScore }} Poin</strong>
            </div>
          </div>
        </div>

        <!-- Tabel Siswa -->
        <div class="overflow-x-auto border border-slate-200/80 rounded-2xl">
          <table class="w-full text-left border-collapse min-w-[880px]">
            <thead>
              <tr class="border-b border-slate-200/80 bg-slate-50/70 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th class="py-4 px-5">Nama Siswa</th>
                <th class="py-4 px-4">Sekolah & Akun Guru</th>
                <th class="py-4 px-4">Kelas (Kode)</th>
                <th class="py-4 px-4 text-center">Progres Modul</th>
                <th class="py-4 px-4 text-center">Jawaban Benar</th>
                <th class="py-4 px-4 text-center">Total Poin</th>
                <th class="py-4 px-5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-xs sm:text-sm">
              <tr v-if="isLoading">
                <td colspan="7" class="py-12 text-center text-slate-400 font-medium">
                  Memuat data monitoring gamifikasi...
                </td>
              </tr>
              <tr v-else-if="filteredStudents.length === 0">
                <td colspan="7" class="py-12 text-center text-slate-400 font-medium">
                  Belum ada data siswa yang sesuai dengan filter Akun Guru / Kelas ini.
                </td>
              </tr>
              <tr
                v-else
                v-for="st in filteredStudents"
                :key="st.userId"
                class="hover:bg-slate-50/70 transition-colors"
              >
                <td class="py-4 px-5">
                  <div class="font-bold text-slate-900">{{ st.name }}</div>
                  <div class="text-xs text-slate-400">{{ st.email }}</div>
                </td>
                <td class="py-4 px-4">
                  <div class="font-semibold text-slate-800">{{ st.schoolName }}</div>
                  <div class="text-xs text-slate-500">
                    {{ st.teacherNames.length ? `Guru: ${st.teacherNames.join(', ')}` : 'Belum terhubung akun guru' }}
                  </div>
                </td>
                <td class="py-4 px-4">
                  <template v-if="st.primaryClass">
                    <span class="font-semibold text-slate-800 block">{{ st.primaryClass.name }}</span>
                    <span class="inline-block mt-0.5 font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-blue-50 text-[#1E40AF] border border-blue-100">
                      {{ st.primaryClass.code }}
                    </span>
                  </template>
                  <span v-else class="text-xs text-amber-600 font-semibold">
                    Belum Gabung Kelas
                  </span>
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
                  <span v-else class="text-slate-400">—</span>
                </td>
                <td class="py-4 px-4 text-center">
                  <span class="text-base font-extrabold text-[#1E40AF]">
                    {{ st.totalScore }}
                  </span>
                  <span class="text-xs text-slate-400 font-medium"> / {{ st.maxPossibleScore }}</span>
                </td>
                <td class="py-4 px-5 text-center">
                  <div class="flex items-center justify-center gap-2">
                    <button
                      @click="openDetailModal(st)"
                      type="button"
                      class="px-3 py-1.5 rounded-xl border border-blue-600 text-blue-600 hover:bg-blue-50 active:scale-95 font-bold text-xs transition-all cursor-pointer"
                    >
                      Detail
                    </button>
                    <button
                      @click="openEditModal(st)"
                      type="button"
                      class="px-3 py-1.5 rounded-xl border border-amber-300 bg-amber-50 text-amber-700 hover:bg-amber-100 active:scale-95 font-bold text-xs transition-all cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      @click="openResetModal(st)"
                      type="button"
                      class="px-3 py-1.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 active:scale-95 font-bold text-xs transition-all cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>

    <!-- MODAL 1: DETAIL NILAI GAMIFIKASI SISWA (READ-ONLY) -->
    <AdminModal
      :is-open="isDetailOpen"
      title="Detail Nilai Gamifikasi Siswa"
      @close="isDetailOpen = false"
    >
      <div v-if="selectedStudent" class="space-y-4 text-sm">
        <div class="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1.5">
          <div class="font-extrabold text-slate-900 text-base">{{ selectedStudent.name }}</div>
          <div class="text-xs text-slate-500">{{ selectedStudent.email }} • {{ selectedStudent.schoolName }}</div>
          <div class="flex flex-wrap gap-2 pt-1 text-xs">
            <span class="px-2.5 py-1 rounded-lg bg-blue-100 text-[#1E40AF] font-bold">
              Total Skor: {{ selectedStudent.totalScore }} / {{ selectedStudent.maxPossibleScore }} Poin
            </span>
            <span class="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 font-bold">
              Modul Selesai: {{ selectedStudent.modulesCompleted }} / {{ selectedStudent.totalModules }}
            </span>
            <span v-if="selectedStudent.primaryClass" class="px-2.5 py-1 rounded-lg bg-slate-200 text-slate-800 font-mono font-bold">
              {{ selectedStudent.primaryClass.name }} ({{ selectedStudent.primaryClass.code }})
            </span>
          </div>
        </div>

        <div class="space-y-3">
          <div
            v-for="m in selectedStudent.moduleDetails"
            :key="m.moduleId"
            class="p-3.5 rounded-2xl border"
            :class="m.isCompleted ? 'bg-white border-slate-200' : 'bg-slate-50/70 border-slate-200/60'"
          >
            <div class="flex items-start justify-between gap-2">
              <div>
                <span class="text-[11px] font-extrabold uppercase text-[#1E40AF]">Level {{ m.level }}</span>
                <h4 class="font-bold text-slate-900">{{ m.title }}</h4>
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
              <div v-if="m.completedAt">Waktu Selesai: {{ formatDateShort(m.completedAt) }}</div>
              <div v-if="m.reflectionAnswer" class="mt-2 p-2.5 rounded-xl bg-blue-50/60 border border-blue-100 text-slate-700">
                <span class="font-bold text-[#1E40AF] block text-[11px] uppercase mb-0.5">Jawaban Refleksi Siswa:</span>
                {{ m.reflectionAnswer }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <template #footer>
        <div class="flex justify-end gap-2 w-full">
          <button
            @click="isDetailOpen = false"
            type="button"
            class="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm cursor-pointer"
          >
            Tutup
          </button>
          <button
            v-if="selectedStudent"
            @click="switchDetailToEdit"
            type="button"
            class="px-5 py-2.5 rounded-xl bg-[#1E40AF] hover:bg-blue-800 text-white font-bold text-sm cursor-pointer"
          >
            Edit Nilai / Kelas
          </button>
        </div>
      </template>
    </AdminModal>

    <!-- MODAL 2: EDIT MONITORING & NILAI GAMIFIKASI SISWA -->
    <AdminModal
      :is-open="isEditOpen"
      title="Edit Monitoring & Nilai Gamifikasi Siswa"
      @close="isEditOpen = false"
    >
      <div v-if="selectedStudent" class="space-y-4 text-sm">
        <div v-if="actionError" class="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-semibold">
          {{ actionError }}
        </div>

        <div class="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
          <div class="font-bold text-slate-900">{{ selectedStudent.name }}</div>
          <div class="text-xs text-slate-500">{{ selectedStudent.email }}</div>
        </div>

        <!-- Penempatan Kelas / Akun Guru -->
        <div>
          <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Kelas & Kode Kelas (Akun Guru)
          </label>
          <select
            v-model="editForm.classroomId"
            class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-800 focus:outline-none focus:border-[#1E40AF]"
          >
            <option :value="0">— Belum Bergabung ke Kelas —</option>
            <option v-for="c in classrooms" :key="c.id" :value="c.id">
              {{ c.name }} (Kode: {{ c.code }}) — {{ c.schoolName }}
            </option>
          </select>
        </div>

        <!-- Penyesuaian Skor per Modul (10 Poin / Soal Benar) -->
        <div class="space-y-2.5">
          <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider">
            Nilai Kuis per Modul (10 Poin × Jawaban Benar)
          </label>
          <div
            v-for="em in editForm.modules"
            :key="em.moduleId"
            class="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-2"
          >
            <div class="flex items-center justify-between gap-2">
              <div>
                <span class="text-[11px] font-extrabold text-[#1E40AF] uppercase">Level {{ em.level }}</span>
                <div class="font-bold text-slate-900 text-xs sm:text-sm">{{ em.title }}</div>
              </div>
              <label class="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                <input
                  v-model="em.isCompleted"
                  type="checkbox"
                  class="rounded border-slate-300 text-[#1E40AF] focus:ring-[#1E40AF]"
                />
                <span>Selesai</span>
              </label>
            </div>

            <div class="flex items-center justify-between gap-3 pt-1">
              <div class="flex items-center gap-2">
                <span class="text-xs text-slate-600 font-medium">Jawaban Benar:</span>
                <input
                  v-model.number="em.correctCount"
                  type="number"
                  min="0"
                  :max="em.totalQuestions"
                  :disabled="!em.isCompleted"
                  @input="clampModuleCorrect(em)"
                  class="w-20 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-bold text-slate-900 disabled:opacity-50"
                />
                <span class="text-xs text-slate-500">/ {{ em.totalQuestions }} soal</span>
              </div>
              <span class="px-2.5 py-1 rounded-lg bg-blue-100 text-[#1E40AF] font-extrabold text-xs">
                {{ em.isCompleted ? em.correctCount * 10 : 0 }} Poin
              </span>
            </div>
          </div>
        </div>
      </div>

      <template #footer>
        <div class="flex justify-end gap-2 w-full">
          <button
            @click="isEditOpen = false"
            type="button"
            :disabled="isSubmitting"
            class="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm cursor-pointer"
          >
            Batal
          </button>
          <button
            @click="submitEditStudent"
            type="button"
            :disabled="isSubmitting"
            class="px-5 py-2.5 rounded-xl bg-[#1E40AF] hover:bg-blue-800 disabled:opacity-60 text-white font-bold text-sm cursor-pointer shadow-sm"
          >
            {{ isSubmitting ? 'Menyimpan...' : 'Simpan Perubahan' }}
          </button>
        </div>
      </template>
    </AdminModal>

    <!-- MODAL 3: KONFIRMASI RESET PROGRES GAMIFIKASI SISWA -->
    <AdminModal
      :is-open="isResetOpen"
      title="Konfirmasi Reset Nilai Gamifikasi"
      @close="isResetOpen = false"
    >
      <div v-if="selectedStudent" class="space-y-4 py-2 text-center">
        <div v-if="actionError" class="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-semibold text-left">
          {{ actionError }}
        </div>
        <div class="w-14 h-14 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto text-2xl">
          ⚠️
        </div>
        <h4 class="text-lg font-bold text-slate-900">
          Reset Seluruh Progres Gamifikasi?
        </h4>
        <p class="text-sm text-slate-600 leading-relaxed">
          Seluruh skor kuis dan progres penyelesaian modul milik <strong>{{ selectedStudent.name }}</strong> akan direset kembali menjadi <strong>0 Poin</strong>.
        </p>
      </div>

      <template #footer>
        <div class="flex justify-end gap-3 w-full">
          <button
            @click="isResetOpen = false"
            type="button"
            :disabled="isSubmitting"
            class="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm cursor-pointer"
          >
            Batal
          </button>
          <button
            @click="executeResetStudent"
            type="button"
            :disabled="isSubmitting"
            class="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white font-bold text-xs sm:text-sm cursor-pointer shadow-sm"
          >
            {{ isSubmitting ? 'Mereset...' : 'Ya, Reset Nilai' }}
          </button>
        </div>
      </template>
    </AdminModal>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import AdminLayout from '../../components/layouts/AdminLayout.vue'
import AdminModal from '../../components/admin/AdminModal.vue'
import { api, isMockMode } from '../../services/api'

interface ModuleDetailItem {
  moduleId: number
  level: number
  title: string
  category: string
  isCompleted: boolean
  score: number
  maxScore: number
  correctCount: number
  totalQuestions: number
  accuracyRate: number
  reflectionAnswer: string | null
  completedAt: string | null
}

interface ClassroomOption {
  id: number
  name: string
  code: string
  schoolId?: number
  schoolName: string
  studentsCount?: number
}

interface TeacherOption {
  id: number
  name: string
  email: string
  schoolName: string
  classroomIds: number[]
  classrooms: ClassroomOption[]
}

interface StudentRow {
  userId: number
  name: string
  email: string
  schoolName: string
  classrooms: ClassroomOption[]
  primaryClass: ClassroomOption | null
  teacherIds: number[]
  teacherNames: string[]
  modulesCompleted: number
  totalModules: number
  totalCorrect: number
  totalQuestions: number
  totalScore: number
  maxPossibleScore: number
  accuracyRate: number
  hasPlayed: boolean
  lastPlayedAt: string | null
  moduleDetails: ModuleDetailItem[]
}

interface ChartBarItem {
  moduleId: number
  level: number
  title: string
  label: string
  questionsCount: number
  maxScore: number
  completedStudents: number
  totalBaseStudents: number
  completionRate: number
  accuracyRate: number
  avgScore: number
}

interface RecentActivityItem {
  id: number
  studentName: string
  schoolName: string
  moduleTitle: string
  moduleLevel: number
  score: number
  maxScore: number
  completedAt: string | null
}

const isLoading = ref(false)
const globalSummary = ref({
  totalStudentsRegistered: 0,
  totalStudentsPlaying: 0,
  totalCompletions: 0,
  averageTotalScore: 0,
  totalActiveClasses: 0,
  totalTeachers: 0,
  totalActiveModules: 0,
  maxPossibleScore: 0,
})
const globalChart = ref<ChartBarItem[]>([])
const recentActivities = ref<RecentActivityItem[]>([])
const teachers = ref<TeacherOption[]>([])
const classrooms = ref<ClassroomOption[]>([])
const students = ref<StudentRow[]>([])

const selectedTeacherId = ref('all')
const selectedClassId = ref('all')
const searchQuery = ref('')

const selectedTeacherObj = computed(() => {
  if (selectedTeacherId.value === 'all') return null
  return teachers.value.find(t => String(t.id) === selectedTeacherId.value) || null
})

const availableClassOptions = computed(() => {
  if (selectedTeacherObj.value) {
    return selectedTeacherObj.value.classrooms
  }
  return classrooms.value
})

const selectedClassroomObj = computed(() => {
  if (selectedClassId.value === 'all' || selectedClassId.value === 'unassigned') return null
  return classrooms.value.find(c => String(c.id) === selectedClassId.value) || null
})

const onTeacherFilterChanged = () => {
  selectedClassId.value = 'all'
}

const filteredStudents = computed(() => {
  let list = students.value

  if (selectedTeacherObj.value) {
    const allowedClassIds = new Set(selectedTeacherObj.value.classroomIds)
    list = list.filter(st => st.classrooms.some(c => allowedClassIds.has(c.id)))
  }

  if (selectedClassId.value === 'unassigned') {
    list = list.filter(st => st.classrooms.length === 0)
  } else if (selectedClassId.value !== 'all') {
    const cid = Number(selectedClassId.value)
    list = list.filter(st => st.classrooms.some(c => c.id === cid))
  }

  const q = searchQuery.value.trim().toLowerCase()
  if (q) {
    list = list.filter(
      st =>
        st.name.toLowerCase().includes(q) ||
        st.email.toLowerCase().includes(q) ||
        st.schoolName.toLowerCase().includes(q) ||
        st.classrooms.some(c => c.code.toLowerCase().includes(q) || c.name.toLowerCase().includes(q))
    )
  }

  return list
})

const filteredPlayingCount = computed(() => filteredStudents.value.filter(s => s.modulesCompleted > 0).length)
const filteredAverageScore = computed(() => {
  const playing = filteredStudents.value.filter(s => s.modulesCompleted > 0)
  if (playing.length === 0) return 0
  const sum = playing.reduce((acc, s) => acc + s.totalScore, 0)
  return Math.round((sum / playing.length) * 10) / 10
})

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

const fetchMonitoring = async () => {
  if (isMockMode()) return
  isLoading.value = true
  try {
    const res = await api.get<any>('gamification/admin/monitoring')
    if (res?.success) {
      globalSummary.value = res.globalSummary || globalSummary.value
      globalChart.value = Array.isArray(res.globalChart) ? res.globalChart : []
      recentActivities.value = Array.isArray(res.recentActivities) ? res.recentActivities : []
      teachers.value = Array.isArray(res.teachers) ? res.teachers : []
      classrooms.value = Array.isArray(res.classrooms) ? res.classrooms : []
      students.value = Array.isArray(res.students) ? res.students : []
    }
  } catch (err) {
    console.warn('Gagal memuat monitoring gamifikasi admin:', err)
  } finally {
    isLoading.value = false
  }
}

// Modal states
const selectedStudent = ref<StudentRow | null>(null)
const isDetailOpen = ref(false)
const isEditOpen = ref(false)
const isResetOpen = ref(false)
const isSubmitting = ref(false)
const actionError = ref('')

const editForm = ref<{
  classroomId: number
  modules: Array<{
    moduleId: number
    level: number
    title: string
    isCompleted: boolean
    correctCount: number
    totalQuestions: number
  }>
}>({
  classroomId: 0,
  modules: [],
})

const openDetailModal = (st: StudentRow) => {
  selectedStudent.value = st
  isDetailOpen.value = true
}

const openEditModal = (st: StudentRow) => {
  selectedStudent.value = st
  actionError.value = ''
  editForm.value = {
    classroomId: st.primaryClass ? st.primaryClass.id : 0,
    modules: st.moduleDetails.map(m => ({
      moduleId: m.moduleId,
      level: m.level,
      title: m.title,
      isCompleted: m.isCompleted,
      correctCount: m.correctCount,
      totalQuestions: m.totalQuestions,
    })),
  }
  isEditOpen.value = true
}

const switchDetailToEdit = () => {
  if (!selectedStudent.value) return
  const target = selectedStudent.value
  isDetailOpen.value = false
  openEditModal(target)
}

const clampModuleCorrect = (em: { correctCount: number; totalQuestions: number }) => {
  if (isNaN(em.correctCount) || em.correctCount < 0) em.correctCount = 0
  if (em.correctCount > em.totalQuestions) em.correctCount = em.totalQuestions
}

const submitEditStudent = async () => {
  if (!selectedStudent.value) return
  isSubmitting.value = true
  actionError.value = ''
  try {
    const prevClassId = selectedStudent.value.primaryClass ? selectedStudent.value.primaryClass.id : 0
    await api.put(`gamification/admin/monitoring/students/${selectedStudent.value.userId}`, {
      updateClassroom: editForm.value.classroomId !== prevClassId,
      classroomId: editForm.value.classroomId > 0 ? editForm.value.classroomId : null,
      modules: editForm.value.modules.map(m => ({
        moduleId: m.moduleId,
        isCompleted: m.isCompleted,
        correctCount: m.isCompleted ? m.correctCount : 0,
      })),
    })
    isEditOpen.value = false
    await fetchMonitoring()
  } catch (err: any) {
    actionError.value = err?.message || 'Gagal menyimpan perubahan monitoring siswa.'
  } finally {
    isSubmitting.value = false
  }
}

const openResetModal = (st: StudentRow) => {
  selectedStudent.value = st
  actionError.value = ''
  isResetOpen.value = true
}

const executeResetStudent = async () => {
  if (!selectedStudent.value) return
  isSubmitting.value = true
  actionError.value = ''
  try {
    await api.delete(`gamification/admin/monitoring/students/${selectedStudent.value.userId}`)
    isResetOpen.value = false
    await fetchMonitoring()
  } catch (err: any) {
    actionError.value = err?.message || 'Gagal mereset nilai gamifikasi siswa.'
  } finally {
    isSubmitting.value = false
  }
}

onMounted(() => {
  fetchMonitoring()
})
</script>
