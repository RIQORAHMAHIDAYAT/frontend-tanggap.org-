<template>
  <AdminLayout>
    <div class="space-y-6 sm:space-y-8 select-none">
      <!-- Title & Subtitle Section -->
      <header class="space-y-2">
        <h1 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
          Manajemen Konten
        </h1>
        <p class="text-slate-600 text-sm sm:text-base md:text-lg">
          Kelola konten yang ditampilkan pada platformtanggap.org.
        </p>
      </header>

      <div class="inline-flex flex-wrap items-center rounded-t-2xl bg-slate-100/90 border border-slate-200/70 overflow-hidden">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="activeTab = tab.id"
          type="button"
          class="px-5 sm:px-7 py-3 font-bold text-sm sm:text-base transition-all cursor-pointer"
          :class="[
            activeTab === tab.id
              ? 'bg-[#1C368D] text-white rounded-t-xl shadow-xs'
              : 'text-slate-500 hover:bg-slate-200/70 hover:text-slate-800'
          ]"
        >
          {{ tab.label }}
        </button>
      </div>

      <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1 max-w-2xl">
          <div class="relative flex-1">
            <span class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              v-model="searchQuery"
              type="text"
              :placeholder="searchPlaceholder"
              class="w-full pl-11 pr-4 py-2.5 bg-white border border-slate-200/90 rounded-full text-sm focus:outline-none focus:border-[#1C368D] focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-slate-400"
            />
          </div>

          <div class="relative">
            <button
              @click="toggleSort"
              type="button"
              class="w-full sm:w-auto px-4 py-2 bg-white border border-slate-200/90 rounded-full flex items-center justify-between sm:justify-start gap-3 hover:bg-slate-50 transition-colors cursor-pointer text-xs sm:text-sm text-slate-700 font-semibold"
            >
              <div class="flex items-center gap-2.5">
                <svg class="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                </svg>
                <div class="text-left">
                  <span class="block text-[9px] text-slate-400 font-semibold uppercase leading-tight">URUTKAN</span>
                  <span class="leading-tight text-xs text-slate-800">{{ sortOrder === 'asc' ? 'Nama A-Z' : 'Nama Z-A' }}</span>
                </div>
              </div>
              <svg class="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>

        <button
          @click="isAddModalOpen = true"
          type="button"
          class="px-6 py-2.5 bg-[#1C368D] hover:bg-[#162B70] active:scale-95 text-white rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer shrink-0"
        >
          <span class="text-lg leading-none font-normal">+</span>
          <span>Tambah</span>
        </button>
      </div>

      <section v-if="activeTab === 'amigo'" class="space-y-6">
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr class="border-b border-slate-200/80 text-slate-500 text-xs sm:text-sm font-semibold">
                  <th class="py-4 px-6 sm:px-8">Deskripsi</th>
                  <th class="py-4 px-6">Mekanisme & Cara Main</th>
                  <th class="py-4 px-6">Link Video</th>
                  <th class="py-4 px-6">Tanggal Diperbarui</th>
                  <th class="py-4 px-6 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-xs sm:text-sm">
                <tr
                  v-for="item in filteredAmigo"
                  :key="item.id"
                  class="hover:bg-slate-50/70 transition-colors"
                >
                  <td class="py-4 px-6 sm:px-8 font-bold text-slate-800">
                    {{ item.description }}
                  </td>
                  <td class="py-4 px-6 text-slate-500 font-medium">
                    {{ item.mechanism }}
                  </td>
                  <td class="py-4 px-6 text-slate-500 font-medium">
                    <a :href="item.videoLink" target="_blank" class="hover:text-[#1C368D] hover:underline">
                      {{ item.videoLink }}
                    </a>
                  </td>
                  <td class="py-4 px-6 text-slate-500 font-medium">
                    {{ item.date }}
                  </td>
                  <td class="py-4 px-6 text-center">
                    <button
                      @click="openDetail(item)"
                      type="button"
                      class="px-3 py-1.5 rounded-xl border border-blue-600 text-blue-600 hover:bg-blue-50 active:scale-95 font-bold text-xs sm:text-sm transition-all cursor-pointer"
                    >
                      Detail
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="flex items-center justify-end gap-2">
          <button type="button" class="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer">❮</button>
          <button type="button" class="w-9 h-9 rounded-xl bg-[#1C368D] text-white font-bold text-sm shadow-xs flex items-center justify-center cursor-pointer">1</button>
          <button type="button" class="w-9 h-9 rounded-xl border border-slate-200 bg-white text-[#1C368D] hover:bg-slate-50 font-semibold text-sm flex items-center justify-center cursor-pointer">2</button>
          <button type="button" class="w-9 h-9 rounded-xl border border-slate-200 bg-white text-[#1C368D] hover:bg-slate-50 font-semibold text-sm flex items-center justify-center cursor-pointer">3</button>
          <span class="px-1 text-slate-400">...</span>
          <button type="button" class="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer">❯</button>
        </div>
      </section>

      <section v-if="activeTab === 'toolkit'" class="space-y-6">
        <div class="space-y-3">
          <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
            Ringkasan
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-xl">
            <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex items-center gap-4">
              <div class="w-14 h-14 rounded-full bg-blue-50 text-[#1C368D] flex items-center justify-center shrink-0">
                <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <div>
                <div class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {{ totalToolkitViews.toLocaleString('id-ID') }}
                </div>
                <div class="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">
                  Total Dilihat
                </div>
              </div>
            </div>

            <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex items-center gap-4">
              <div class="w-14 h-14 rounded-full bg-blue-50 text-[#1C368D] flex items-center justify-center shrink-0">
                <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </div>
              <div>
                <div class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {{ totalToolkitDownloads.toLocaleString('id-ID') }}
                </div>
                <div class="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">
                  Total Diunduh
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="space-y-3">
          <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
            Daftar Action Toolkit
          </h2>
          <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr class="border-b border-slate-200/80 text-slate-500 text-xs sm:text-sm font-semibold">
                    <th class="py-4 px-6 sm:px-8">Judul</th>
                    <th class="py-4 px-6">Kategori</th>
                    <th class="py-4 px-6">Dilihat</th>
                    <th class="py-4 px-6">Diunduh</th>
                    <th class="py-4 px-6 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-xs sm:text-sm">
                  <tr
                    v-for="item in filteredToolkits"
                    :key="item.id"
                    class="hover:bg-slate-50/70 transition-colors"
                  >
                    <td class="py-4 px-6 sm:px-8 font-bold text-slate-800">
                      {{ item.title }}
                    </td>
                    <td class="py-4 px-6 text-slate-500 font-medium">
                      {{ item.category }}
                    </td>
                    <td class="py-4 px-6 text-slate-500 font-medium">
                      {{ item.views }}
                    </td>
                    <td class="py-4 px-6 text-slate-500 font-medium">
                      {{ item.downloads }}
                    </td>
                    <td class="py-4 px-6 text-center">
                      <div class="flex items-center justify-center gap-2">
                        <button
                          @click="openDetail(item)"
                          type="button"
                          class="px-3 py-1.5 rounded-xl border border-blue-600 text-blue-600 hover:bg-blue-50 active:scale-95 font-bold text-xs sm:text-sm transition-all cursor-pointer"
                        >
                          Detail
                        </button>
                        <button
                          @click="openEdit(item)"
                          type="button"
                          class="px-3 py-1.5 rounded-xl border border-amber-300 bg-amber-50 text-amber-700 hover:bg-amber-100 active:scale-95 font-bold text-xs sm:text-sm transition-all cursor-pointer"
                          title="Edit Toolkit"
                        >
                          Edit
                        </button>
                        <button
                          @click="confirmDeleteToolkit(item)"
                          type="button"
                          class="px-3 py-1.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 active:scale-95 font-bold text-xs sm:text-sm transition-all cursor-pointer"
                          title="Hapus Toolkit"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div class="flex items-center justify-end gap-2 pt-2">
            <button type="button" class="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer">❮</button>
            <button type="button" class="w-9 h-9 rounded-xl bg-[#1C368D] text-white font-bold text-sm shadow-xs flex items-center justify-center cursor-pointer">1</button>
            <button type="button" class="w-9 h-9 rounded-xl border border-slate-200 bg-white text-[#1C368D] hover:bg-slate-50 font-semibold text-sm flex items-center justify-center cursor-pointer">2</button>
            <button type="button" class="w-9 h-9 rounded-xl border border-slate-200 bg-white text-[#1C368D] hover:bg-slate-50 font-semibold text-sm flex items-center justify-center cursor-pointer">3</button>
            <span class="px-1 text-slate-400">...</span>
            <button type="button" class="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer">❯</button>
          </div>
        </div>
      </section>

      <section v-if="activeTab === 'weekly'" class="space-y-6">
        <div class="space-y-3">
          <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
            Daftar Weekly Challenge
          </h2>
          <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr class="border-b border-slate-200/80 text-slate-500 text-xs sm:text-sm font-semibold">
                    <th class="py-4 px-6 sm:px-8">Judul</th>
                    <th class="py-4 px-6">Deskripsi</th>
                    <th class="py-4 px-6">Terkait</th>
                    <th class="py-4 px-6">Periode</th>
                    <th class="py-4 px-6 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-xs sm:text-sm">
                  <tr
                    v-for="item in filteredWeekly"
                    :key="item.id"
                    class="hover:bg-slate-50/70 transition-colors"
                  >
                    <td class="py-4 px-6 sm:px-8 font-bold text-slate-800">
                      {{ item.title }}
                    </td>
                    <td class="py-4 px-6 text-slate-500 font-medium">
                      {{ item.description }}
                    </td>
                    <td class="py-4 px-6 text-slate-500 font-medium">
                      {{ item.related }}
                    </td>
                    <td class="py-4 px-6 text-slate-500 font-medium whitespace-nowrap">
                      {{ item.period }}
                    </td>
                    <td class="py-4 px-6 text-center">
                      <button
                        @click="openDetail(item)"
                        type="button"
                        class="px-3 py-1.5 rounded-xl border border-blue-600 text-blue-600 hover:bg-blue-50 active:scale-95 font-bold text-xs sm:text-sm transition-all cursor-pointer"
                      >
                        Detail
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div class="flex items-center justify-end gap-2 pt-2">
            <button type="button" class="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer">❮</button>
            <button type="button" class="w-9 h-9 rounded-xl bg-[#1C368D] text-white font-bold text-sm shadow-xs flex items-center justify-center cursor-pointer">1</button>
            <button type="button" class="w-9 h-9 rounded-xl border border-slate-200 bg-white text-[#1C368D] hover:bg-slate-50 font-semibold text-sm flex items-center justify-center cursor-pointer">2</button>
            <button type="button" class="w-9 h-9 rounded-xl border border-slate-200 bg-white text-[#1C368D] hover:bg-slate-50 font-semibold text-sm flex items-center justify-center cursor-pointer">3</button>
            <span class="px-1 text-slate-400">...</span>
            <button type="button" class="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer">❯</button>
          </div>
        </div>
      </section>

      <section v-if="activeTab === 'badge'" class="space-y-6">
        <div class="space-y-3">
          <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
            Daftar Digital Badge
          </h2>
          <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr class="border-b border-slate-200/80 text-slate-500 text-xs sm:text-sm font-semibold">
                    <th class="py-4 px-6 sm:px-8">Nama Badge</th>
                    <th class="py-4 px-6">Gambar</th>
                    <th class="py-4 px-6">Deskripsi</th>
                    <th class="py-4 px-6 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-xs sm:text-sm">
                  <tr
                    v-for="item in filteredBadges"
                    :key="item.id"
                    class="hover:bg-slate-50/70 transition-colors"
                  >
                    <td class="py-4 px-6 sm:px-8 font-bold text-slate-800">
                      {{ item.name }}
                    </td>
                    <td class="py-4 px-6">
                      <div class="w-10 h-10 flex items-center justify-center">
                        <div v-if="item.name === 'Calm Player'" class="w-9 h-9 rounded-full bg-amber-400 flex items-center justify-center shadow-xs text-white">
                          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15l-3.5 2 .9-3.9L6.5 10.5l4-.3L12 6.5l1.5 3.7 4 .3-2.9 2.6.9 3.9L12 15z" />
                          </svg>
                        </div>
                        <div v-else-if="item.name === 'Communikator'" class="w-9 h-9 rounded-full bg-sky-400 flex items-center justify-center shadow-xs text-white">
                          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                        </div>
                        <div v-else class="w-9 h-9 rounded-full bg-emerald-400 flex items-center justify-center shadow-xs text-white">
                          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3l3.5 5L12 4l3.5 4L19 3l-1 13H6L5 3z" />
                          </svg>
                        </div>
                      </div>
                    </td>
                    <td class="py-4 px-6 text-slate-500 font-medium">
                      {{ item.description }}
                    </td>
                    <td class="py-4 px-6 text-center">
                      <button
                        @click="openDetail(item)"
                        type="button"
                        class="px-3 py-1.5 rounded-xl border border-blue-600 text-blue-600 hover:bg-blue-50 active:scale-95 font-bold text-xs sm:text-sm transition-all cursor-pointer"
                      >
                        Detail
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div class="flex items-center justify-end gap-2 pt-2">
            <button type="button" class="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer">❮</button>
            <button type="button" class="w-9 h-9 rounded-xl bg-[#1C368D] text-white font-bold text-sm shadow-xs flex items-center justify-center cursor-pointer">1</button>
            <button type="button" class="w-9 h-9 rounded-xl border border-slate-200 bg-white text-[#1C368D] hover:bg-slate-50 font-semibold text-sm flex items-center justify-center cursor-pointer">2</button>
            <button type="button" class="w-9 h-9 rounded-xl border border-slate-200 bg-white text-[#1C368D] hover:bg-slate-50 font-semibold text-sm flex items-center justify-center cursor-pointer">3</button>
            <span class="px-1 text-slate-400">...</span>
            <button type="button" class="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer">❯</button>
          </div>
        </div>
      </section>
    </div>

    <!-- Universal Add Modal for Current Tab -->
    <AdminModal
      :is-open="isAddModalOpen"
      :title="`Tambah Konten ${activeTabLabel}`"
      @close="closeAddModal"
    >
      <div v-if="activeTab === 'toolkit'" class="space-y-4">
        <div v-if="toolkitErrorMsg" class="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs sm:text-sm font-medium">
          {{ toolkitErrorMsg }}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Judul Toolkit <span class="text-rose-500">*</span>
            </label>
            <input
              v-model="toolkitForm.title"
              type="text"
              placeholder="Contoh: Panduan Mediasi Mandiri"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1C368D] text-sm"
            />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Kategori <span class="text-rose-500">*</span>
            </label>
            <input
              v-model="toolkitForm.category"
              list="toolkit-categories"
              type="text"
              placeholder="Mediasi Mandiri"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1C368D] text-sm"
            />
            <datalist id="toolkit-categories">
              <option value="Mediasi Mandiri" />
              <option value="Bimbingan dan Konseling" />
              <option value="Komunikasi" />
              <option value="Konflik" />
            </datalist>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Gambar Cover (JPG/PNG/WEBP)
            </label>
            <label class="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 hover:border-[#1C368D] rounded-xl p-3 cursor-pointer bg-slate-50/70 hover:bg-blue-50/30 transition-colors min-h-[116px] text-center">
              <img
                v-if="toolkitCoverPreview"
                :src="toolkitCoverPreview"
                alt="Preview Cover"
                class="w-full h-24 object-cover rounded-lg mb-2"
              />
              <div v-else class="w-9 h-9 rounded-full bg-blue-100/80 text-[#1C368D] flex items-center justify-center mb-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
              </div>
              <span class="text-xs font-semibold text-[#1C368D] truncate max-w-full">
                {{ toolkitForm.imageFile ? toolkitForm.imageFile.name : 'Upload Gambar Cover' }}
              </span>
              <span class="text-[11px] text-slate-500 mt-0.5">
                {{ toolkitForm.imageFile ? 'Klik untuk ganti gambar' : 'JPG, PNG, WEBP (Maks 5 MB)' }}
              </span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                class="hidden"
                @change="onToolkitImageSelected($event, 'add')"
              />
            </label>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              File PDF Toolkit
            </label>
            <label class="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 hover:border-[#1C368D] rounded-xl p-3 cursor-pointer bg-slate-50/70 hover:bg-blue-50/30 transition-colors min-h-[116px] text-center">
              <div class="w-9 h-9 rounded-full bg-blue-100/80 text-[#1C368D] flex items-center justify-center mb-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 16V4m0 0l-4 4m4-4l4 4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
                </svg>
              </div>
              <span class="text-xs font-semibold text-[#1C368D] truncate max-w-full">
                {{ toolkitForm.pdfFile ? toolkitForm.pdfFile.name : 'Upload File PDF' }}
              </span>
              <span class="text-[11px] text-slate-500 mt-0.5">
                {{ toolkitForm.pdfSizeText ? `Ukuran: ${toolkitForm.pdfSizeText}` : 'Format .pdf (Maks 10 MB)' }}
              </span>
              <input
                type="file"
                accept="application/pdf"
                class="hidden"
                @change="onToolkitPdfSelected($event, 'add')"
              />
            </label>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Target Pengguna
            </label>
            <input
              v-model="toolkitForm.targetUser"
              type="text"
              placeholder="Contoh: Siswa SMA & Guru BK"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1C368D] text-sm"
            />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Jumlah Halaman
            </label>
            <input
              v-model="toolkitForm.pages"
              type="text"
              placeholder="Contoh: 12 Halaman"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1C368D] text-sm"
            />
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Deskripsi Singkat <span class="text-rose-500">*</span>
          </label>
          <textarea
            v-model="toolkitForm.description"
            rows="2"
            placeholder="Ringkasan singkat yang tampil di kartu Action Toolkit..."
            class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1C368D] text-sm"
          ></textarea>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Deskripsi Lengkap
          </label>
          <textarea
            v-model="toolkitForm.longDescription"
            rows="3"
            placeholder="Penjelasan lengkap panduan untuk siswa..."
            class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1C368D] text-sm"
          ></textarea>
        </div>
      </div>

      <div v-else class="space-y-4">
        <div>
          <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Judul / Nama Konten
          </label>
          <input
            v-model="newItem.title"
            type="text"
            placeholder="Masukkan judul konten..."
            class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF]"
          />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Deskripsi Konten
          </label>
          <textarea
            v-model="newItem.description"
            rows="3"
            placeholder="Masukkan deskripsi detail..."
            class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF]"
          ></textarea>
        </div>
      </div>

      <template #footer>
        <button
          @click="closeAddModal"
          type="button"
          :disabled="isSavingToolkit"
          class="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm cursor-pointer transition-colors"
        >
          Batal
        </button>
        <button
          @click="submitAddContent"
          type="button"
          :disabled="isSavingToolkit"
          class="px-5 py-2.5 rounded-xl bg-[#1C368D] hover:bg-[#162B70] disabled:opacity-60 text-white font-bold text-sm cursor-pointer transition-colors shadow-sm"
        >
          {{ isSavingToolkit ? 'Mengunggah...' : 'Simpan Konten' }}
        </button>
      </template>
    </AdminModal>

    <!-- Detail Modal (Read-Only) -->
    <AdminModal
      :is-open="isDetailModalOpen"
      :title="activeTab === 'toolkit' ? 'Detail Action Toolkit' : `Detail Konten - ${activeTabLabel}`"
      @close="closeDetailModal"
    >
      <div v-if="selectedItem && activeTab === 'toolkit'" class="space-y-4 text-sm">
        <div class="flex flex-col sm:flex-row gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100 items-start">
          <div class="w-full sm:w-32 h-24 rounded-xl bg-slate-200/70 overflow-hidden shrink-0 flex items-center justify-center">
            <img
              v-if="resolveToolkitImage(selectedItem)"
              :src="resolveToolkitImage(selectedItem)"
              alt="Cover Toolkit"
              class="w-full h-full object-cover"
            />
            <span v-else class="text-xs text-slate-400 font-medium">Tanpa Cover</span>
          </div>
          <div class="flex-1 space-y-1.5 min-w-0">
            <div class="text-xs font-bold text-[#1C368D]">{{ selectedItem.category }}</div>
            <div class="font-extrabold text-slate-900 text-base">{{ selectedItem.title }}</div>
            <div class="flex flex-wrap gap-3 text-xs text-slate-500 font-medium">
              <span>Dilihat: <strong class="text-slate-800">{{ selectedItem.views }}</strong></span>
              <span>Diunduh: <strong class="text-slate-800">{{ selectedItem.downloads }}</strong></span>
              <span>Ukuran: <strong class="text-slate-800">{{ selectedItem.fileSize || '-' }}</strong></span>
            </div>
            <div class="pt-1">
              <a
                v-if="selectedItem.downloadUrl"
                :href="resolveToolkitPreviewUrl(selectedItem.downloadUrl)"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-xs font-bold text-[#1C368D] hover:underline"
              >
                Buka / Cek File PDF Saat Ini ↗
              </a>
              <span v-else class="text-xs text-amber-600 font-medium">
                Belum ada file PDF terunggah.
              </span>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <div class="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Target Pengguna</div>
            <div class="font-semibold text-slate-900">{{ selectedItem.targetUser || 'Siswa SMA & Guru BK' }}</div>
          </div>
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <div class="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Jumlah Halaman</div>
            <div class="font-semibold text-slate-900">{{ selectedItem.pages || '-' }}</div>
          </div>
        </div>

        <div class="bg-slate-50 rounded-xl p-3.5 border border-slate-100">
          <div class="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Deskripsi Singkat</div>
          <p class="text-slate-700 leading-relaxed">{{ selectedItem.description || '-' }}</p>
        </div>

        <div class="bg-slate-50 rounded-xl p-3.5 border border-slate-100">
          <div class="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Deskripsi Lengkap</div>
          <p class="text-slate-700 leading-relaxed whitespace-pre-line">{{ selectedItem.longDescription || '-' }}</p>
        </div>
      </div>

      <div v-else-if="selectedItem" class="space-y-4 text-sm sm:text-base">
        <div class="bg-slate-50 p-4 rounded-2xl space-y-2.5 border border-slate-100">
          <div v-for="(val, key) in selectedItem" :key="key" class="flex justify-between py-1 border-b border-slate-200/60 last:border-0">
            <span class="text-slate-500 font-medium capitalize">{{ key }}:</span>
            <span class="font-bold text-slate-900 max-w-[280px] text-right truncate">{{ val }}</span>
          </div>
        </div>
      </div>

      <template #footer>
        <div class="flex items-center justify-end w-full gap-2">
          <button
            @click="closeDetailModal"
            type="button"
            class="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm cursor-pointer transition-colors"
          >
            Tutup
          </button>
          <button
            v-if="activeTab === 'toolkit' && selectedItem"
            @click="switchDetailToEdit"
            type="button"
            class="px-5 py-2.5 rounded-xl bg-[#1C368D] hover:bg-[#162B70] text-white font-bold text-sm cursor-pointer transition-colors shadow-sm"
          >
            Edit Toolkit
          </button>
        </div>
      </template>
    </AdminModal>

    <!-- Edit Action Toolkit Modal -->
    <AdminModal
      :is-open="isEditToolkitModalOpen"
      title="Edit Action Toolkit"
      @close="closeEditModal"
    >
      <div v-if="selectedItem" class="space-y-4 text-sm">
        <div v-if="toolkitErrorMsg" class="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs sm:text-sm font-medium">
          {{ toolkitErrorMsg }}
        </div>

        <div class="flex flex-col sm:flex-row gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100 items-start">
          <div class="w-full sm:w-32 h-24 rounded-xl bg-slate-200/70 overflow-hidden shrink-0 flex items-center justify-center">
            <img
              v-if="editCoverPreview || resolveToolkitImage(selectedItem)"
              :src="editCoverPreview || resolveToolkitImage(selectedItem)"
              alt="Cover Toolkit"
              class="w-full h-full object-cover"
            />
            <span v-else class="text-xs text-slate-400 font-medium">Tanpa Cover</span>
          </div>
          <div class="flex-1 space-y-1.5 min-w-0">
            <div class="text-xs font-bold text-[#1C368D]">{{ selectedItem.category }}</div>
            <div class="font-extrabold text-slate-900 text-base truncate">{{ selectedItem.title }}</div>
            <div class="flex flex-wrap gap-3 text-xs text-slate-500 font-medium">
              <span>Dilihat: <strong class="text-slate-800">{{ selectedItem.views }}</strong></span>
              <span>Diunduh: <strong class="text-slate-800">{{ selectedItem.downloads }}</strong></span>
              <span>Ukuran: <strong class="text-slate-800">{{ selectedItem.fileSize || '-' }}</strong></span>
            </div>
            <div class="pt-1">
              <a
                v-if="selectedItem.downloadUrl"
                :href="resolveToolkitPreviewUrl(selectedItem.downloadUrl)"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-xs font-bold text-[#1C368D] hover:underline"
              >
                Buka / Cek File PDF Saat Ini ↗
              </a>
              <span v-else class="text-xs text-amber-600 font-medium">
                Belum ada file PDF terunggah.
              </span>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Judul Toolkit
            </label>
            <input
              v-model="editToolkitForm.title"
              type="text"
              class="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1C368D]"
            />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Kategori
            </label>
            <input
              v-model="editToolkitForm.category"
              list="toolkit-categories"
              type="text"
              class="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1C368D]"
            />
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Gambar Cover Card (Opsional)
            </label>
            <label class="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 hover:border-[#1C368D] rounded-xl px-3 py-3 cursor-pointer bg-slate-50 hover:bg-blue-50/30 transition-colors text-center min-h-[116px]">
              <img
                v-if="editCoverPreview || resolveToolkitImage(selectedItem)"
                :src="editCoverPreview || resolveToolkitImage(selectedItem)"
                alt="Preview Cover Card"
                class="w-full h-20 object-cover rounded-lg mb-2"
              />
              <div v-else class="w-8 h-8 rounded-full bg-blue-100/80 text-[#1C368D] flex items-center justify-center mb-1.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
              </div>
              <span class="text-xs font-semibold text-[#1C368D] truncate max-w-full">
                {{ editToolkitForm.imageFile ? editToolkitForm.imageFile.name : 'Upload / Ganti Gambar Cover' }}
              </span>
              <span class="text-[11px] text-slate-500 mt-0.5">JPG, PNG, WEBP (Maks 5 MB)</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                class="hidden"
                @change="onToolkitImageSelected($event, 'edit')"
              />
            </label>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Ganti File PDF (Opsional)
            </label>
            <label class="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 hover:border-[#1C368D] rounded-xl px-3 py-3 cursor-pointer bg-slate-50 hover:bg-blue-50/30 transition-colors text-center">
              <div class="w-8 h-8 rounded-full bg-blue-100/80 text-[#1C368D] flex items-center justify-center mb-1.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 16V4m0 0l-4 4m4-4l4 4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
                </svg>
              </div>
              <span class="text-xs font-semibold text-[#1C368D] truncate max-w-full">
                {{ editToolkitForm.pdfFile ? `${editToolkitForm.pdfFile.name} (${editToolkitForm.pdfSizeText})` : 'Upload File PDF Baru' }}
              </span>
              <span class="text-[11px] text-slate-500 mt-0.5">Format .pdf (Maks 10 MB)</span>
              <input
                type="file"
                accept="application/pdf"
                class="hidden"
                @change="onToolkitPdfSelected($event, 'edit')"
              />
            </label>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Target Pengguna
            </label>
            <input
              v-model="editToolkitForm.targetUser"
              type="text"
              class="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1C368D]"
            />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Jumlah Halaman
            </label>
            <input
              v-model="editToolkitForm.pages"
              type="text"
              class="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1C368D]"
            />
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Deskripsi Singkat
          </label>
          <textarea
            v-model="editToolkitForm.description"
            rows="2"
            class="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1C368D]"
          ></textarea>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Deskripsi Lengkap
          </label>
          <textarea
            v-model="editToolkitForm.longDescription"
            rows="3"
            class="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1C368D]"
          ></textarea>
        </div>
      </div>

      <template #footer>
        <div class="flex items-center justify-end w-full gap-2">
          <button
            @click="closeEditModal"
            type="button"
            :disabled="isSavingToolkit"
            class="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm cursor-pointer transition-colors"
          >
            Tutup
          </button>
          <button
            v-if="selectedItem"
            @click="submitEditToolkit"
            type="button"
            :disabled="isSavingToolkit"
            class="px-5 py-2.5 rounded-xl bg-[#1C368D] hover:bg-[#162B70] disabled:opacity-60 text-white font-bold text-sm cursor-pointer transition-colors shadow-sm"
          >
            {{ isSavingToolkit ? 'Menyimpan...' : 'Simpan Perubahan' }}
          </button>
        </div>
      </template>
    </AdminModal>

    <!-- Modal Konfirmasi Hapus Action Toolkit -->
    <AdminModal
      :is-open="isDeleteToolkitModalOpen"
      title="Konfirmasi Hapus Action Toolkit"
      @close="isDeleteToolkitModalOpen = false"
    >
      <div v-if="toolkitToDelete" class="space-y-4 py-2 text-center sm:text-left">
        <div v-if="toolkitErrorMsg" class="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs sm:text-sm font-medium text-left">
          {{ toolkitErrorMsg }}
        </div>
        <div class="w-14 h-14 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto text-2xl mb-2">
          ⚠️
        </div>
        <h4 class="text-lg font-bold text-slate-800 text-center">
          Hapus Action Toolkit Ini?
        </h4>
        <p class="text-slate-600 text-sm text-center leading-relaxed">
          Apakah Anda yakin ingin menghapus toolkit <strong>{{ toolkitToDelete.title }}</strong> ({{ toolkitToDelete.category }})? Data, gambar cover, dan file PDF terkait akan dihapus permanen dari sistem.
        </p>
      </div>

      <template #footer>
        <div class="flex items-center justify-end gap-3 w-full">
          <button
            @click="isDeleteToolkitModalOpen = false"
            type="button"
            :disabled="isSavingToolkit"
            class="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm cursor-pointer transition-colors"
          >
            Batal
          </button>
          <button
            @click="executeDeleteToolkit"
            type="button"
            :disabled="isSavingToolkit"
            class="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white font-bold text-xs sm:text-sm cursor-pointer transition-all shadow-md active:scale-95 flex items-center gap-1.5"
          >
            <span v-if="isSavingToolkit">Menghapus...</span>
            <span v-else>Ya, Hapus Toolkit</span>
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
import { api, isMockMode, resolveApiAssetUrl } from '../../services/api'

type TabType = 'amigo' | 'toolkit' | 'weekly' | 'badge'

const tabs = [
  { id: 'amigo' as TabType, label: 'AMIGO' },
  { id: 'toolkit' as TabType, label: 'Action Toolkit' },
  { id: 'weekly' as TabType, label: 'Weekly Challenge' },
  { id: 'badge' as TabType, label: 'Digital Badge' }
]

const activeTab = ref<TabType>('amigo')
const searchQuery = ref('')
const sortOrder = ref<'asc' | 'desc'>('asc')

const activeTabLabel = computed(() => {
  const found = tabs.find(t => t.id === activeTab.value)
  return found ? found.label : 'Konten'
})

const searchPlaceholder = computed(() => {
  switch (activeTab.value) {
    case 'amigo':
      return 'Cari Amigo'
    case 'toolkit':
      return 'Cari Toolkit'
    case 'weekly':
      return 'Cari Challenge'
    case 'badge':
      return 'Cari Badge'
    default:
      return 'Cari Konten'
  }
})

const toggleSort = () => {
  sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
}

// 1. Data Amigo (Matching Manajemen konten amigo.png)
const amigoList = ref([
  {
    id: 1,
    description: 'Amigo adalah media.....',
    mechanism: '1. Kenali kartu dan jenis permainan.....',
    videoLink: 'https://youtu.....',
    date: '26 Agustus 2026'
  },
  {
    id: 2,
    description: 'Amigo adalah media.....',
    mechanism: '1. Kenali kartu dan jenis permainan.....',
    videoLink: 'https://youtu.....',
    date: '26 Agustus 2026'
  },
  {
    id: 3,
    description: 'Amigo adalah media.....',
    mechanism: '1. Kenali kartu dan jenis permainan.....',
    videoLink: 'https://youtu.....',
    date: '26 Agustus 2026'
  },
  {
    id: 4,
    description: 'Amigo adalah media.....',
    mechanism: '1. Kenali kartu dan jenis permainan.....',
    videoLink: 'https://youtu.....',
    date: '26 Agustus 2026'
  },
  {
    id: 5,
    description: 'Amigo adalah media.....',
    mechanism: '1. Kenali kartu dan jenis permainan.....',
    videoLink: 'https://youtu.....',
    date: '26 Agustus 2026'
  }
])

const filteredAmigo = computed(() => {
  let list = [...amigoList.value]
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(item => item.description.toLowerCase().includes(q) || item.mechanism.toLowerCase().includes(q))
  }
  return list.sort((a, b) =>
    sortOrder.value === 'asc'
      ? a.description.localeCompare(b.description)
      : b.description.localeCompare(a.description)
  )
})

interface AdminToolkitItem {
  id: number
  title: string
  category: string
  description: string
  longDescription?: string
  imageUrl?: string
  downloadUrl?: string
  hasPdf?: boolean
  fileSize?: string
  pages?: string
  targetUser?: string
  views: number
  downloads: number
}

const toolkitList = ref<AdminToolkitItem[]>([
  {
    id: 1,
    title: 'Template Konseling Individu',
    category: 'Konseling',
    description: 'Perangkat bantu konseling individu siswa.',
    views: 234,
    downloads: 36
  },
  {
    id: 2,
    title: 'Lembar Kerja Meditasi',
    category: 'Meditasi',
    description: 'Lembar refleksi regulasi emosi.',
    views: 321,
    downloads: 56
  }
])

const totalToolkitViews = computed(() =>
  toolkitList.value.reduce((acc, item) => acc + (Number(item.views) || 0), 0)
)

const totalToolkitDownloads = computed(() =>
  toolkitList.value.reduce((acc, item) => acc + (Number(item.downloads) || 0), 0)
)

const mapApiToolkit = (t: any): AdminToolkitItem => ({
  id: Number(t.id),
  title: t.title || 'Action Toolkit',
  category: t.category || 'Mediasi Mandiri',
  description: t.description || '',
  longDescription: t.longDescription || t.long_description || '',
  imageUrl: t.imageUrl || t.image || '',
  downloadUrl: t.downloadUrl || t.download_url || '',
  hasPdf: Boolean(t.hasPdf),
  fileSize: t.fileSize || t.file_size || '-',
  pages: t.pages || '-',
  targetUser: t.targetUser || t.target_user || 'Siswa SMA & Guru BK',
  views: Number(t.viewsCount ?? t.views_count ?? 0),
  downloads: Number(t.downloadsCount ?? t.downloads_count ?? 0),
})

const fetchToolkits = async () => {
  if (isMockMode()) return
  try {
    const res = await api.get<{ success?: boolean; data?: any[] }>('content/toolkits')
    if (Array.isArray(res?.data)) {
      toolkitList.value = res.data.map(mapApiToolkit)
    }
  } catch (err) {
    console.warn('Gagal mengambil daftar Action Toolkit:', err)
  }
}

onMounted(() => {
  fetchToolkits()
})

const filteredToolkits = computed(() => {
  let list = [...toolkitList.value]
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(item => item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q))
  }
  return list.sort((a, b) =>
    sortOrder.value === 'asc'
      ? a.title.localeCompare(b.title)
      : b.title.localeCompare(a.title)
  )
})

// 3. Data Weekly Challenge (Matching Manajemen konten weekly.png)
const weeklyList = ref([
  {
    id: 1,
    title: 'Jaga Emosi, Jaga Hubungan',
    description: 'Latihan mengelola emosi dalam situasi konflik.',
    related: 'Konflik',
    period: '1-7 Mei 2026'
  },
  {
    id: 2,
    title: 'Dengarkan, Pahami',
    description: 'Meningkatkan keterampilan komunikasi aktif.',
    related: 'Komunikasi',
    period: '1-7 Mei 2026'
  },
  {
    id: 3,
    title: 'Bersama Lawan Bullying',
    description: 'Membangun sikap empati.',
    related: 'Meditasi',
    period: '1-7 Mei 2026'
  }
])

const filteredWeekly = computed(() => {
  let list = [...weeklyList.value]
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(item => item.title.toLowerCase().includes(q) || item.description.toLowerCase().includes(q))
  }
  return list.sort((a, b) =>
    sortOrder.value === 'asc'
      ? a.title.localeCompare(b.title)
      : b.title.localeCompare(a.title)
  )
})

const badgeList = ref([
  {
    id: 1,
    name: 'Calm Player',
    description: 'Untuk yang bisa mengelola emosi dengan baik.'
  },
  {
    id: 2,
    name: 'Communikator',
    description: 'Untuk yang aktif berkomunikasi secara objektif.'
  },
  {
    id: 3,
    name: 'Burst Heart',
    description: 'Untuk yang berani melawan bullying.'
  }
])

const filteredBadges = computed(() => {
  let list = [...badgeList.value]
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(item => item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q))
  }
  return list.sort((a, b) =>
    sortOrder.value === 'asc'
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name)
  )
})

const isAddModalOpen = ref(false)
const isSavingToolkit = ref(false)
const toolkitErrorMsg = ref('')
const toolkitCoverPreview = ref('')
const editCoverPreview = ref('')

const newItem = ref({
  title: '',
  description: ''
})

const createEmptyToolkitForm = () => ({
  title: '',
  category: 'Mediasi Mandiri',
  description: '',
  longDescription: '',
  targetUser: 'Siswa SMA & Guru BK',
  pages: '',
  imageFile: null as File | null,
  pdfFile: null as File | null,
  pdfSizeText: '',
})

const toolkitForm = ref(createEmptyToolkitForm())
const editToolkitForm = ref(createEmptyToolkitForm())

const formatReadableBytes = (bytes: number): string => {
  if (bytes >= 1048576) return `${(bytes / 1048576).toFixed(1)} MB`
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`
  return `${bytes} B`
}

const onToolkitImageSelected = (event: Event, mode: 'add' | 'edit') => {
  toolkitErrorMsg.value = ''
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  if (file.size > 5 * 1024 * 1024) {
    toolkitErrorMsg.value = 'Ukuran gambar cover maksimal 5 MB.'
    input.value = ''
    return
  }

  const previewUrl = URL.createObjectURL(file)
  if (mode === 'add') {
    if (toolkitCoverPreview.value) URL.revokeObjectURL(toolkitCoverPreview.value)
    toolkitCoverPreview.value = previewUrl
    toolkitForm.value.imageFile = file
  } else {
    if (editCoverPreview.value) URL.revokeObjectURL(editCoverPreview.value)
    editCoverPreview.value = previewUrl
    editToolkitForm.value.imageFile = file
  }
}

const onToolkitPdfSelected = (event: Event, mode: 'add' | 'edit') => {
  toolkitErrorMsg.value = ''
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
    toolkitErrorMsg.value = 'File toolkit harus berformat PDF (.pdf).'
    input.value = ''
    return
  }

  if (file.size > 10 * 1024 * 1024) {
    toolkitErrorMsg.value = 'Ukuran file PDF maksimal 10 MB.'
    input.value = ''
    return
  }

  const sizeText = formatReadableBytes(file.size)
  if (mode === 'add') {
    toolkitForm.value.pdfFile = file
    toolkitForm.value.pdfSizeText = sizeText
  } else {
    editToolkitForm.value.pdfFile = file
    editToolkitForm.value.pdfSizeText = sizeText
  }
}

const closeAddModal = () => {
  isAddModalOpen.value = false
  toolkitErrorMsg.value = ''
  if (toolkitCoverPreview.value) {
    URL.revokeObjectURL(toolkitCoverPreview.value)
    toolkitCoverPreview.value = ''
  }
  toolkitForm.value = createEmptyToolkitForm()
}

const buildToolkitFormData = (form: ReturnType<typeof createEmptyToolkitForm>) => {
  const fd = new FormData()
  fd.append('title', form.title.trim())
  fd.append('category', form.category.trim())
  fd.append('description', form.description.trim())
  if (form.longDescription.trim()) fd.append('long_description', form.longDescription.trim())
  if (form.targetUser.trim()) fd.append('target_user', form.targetUser.trim())
  if (form.pages.trim()) fd.append('pages', form.pages.trim())
  if (form.imageFile) fd.append('image', form.imageFile)
  if (form.pdfFile) fd.append('pdf', form.pdfFile)
  return fd
}

const submitAddContent = async () => {
  if (activeTab.value === 'toolkit') {
    toolkitErrorMsg.value = ''
    if (!toolkitForm.value.title.trim() || !toolkitForm.value.category.trim() || !toolkitForm.value.description.trim()) {
      toolkitErrorMsg.value = 'Judul, Kategori, dan Deskripsi Singkat wajib diisi.'
      return
    }

    if (isMockMode()) {
      toolkitList.value.unshift({
        id: Date.now(),
        title: toolkitForm.value.title.trim(),
        category: toolkitForm.value.category.trim(),
        description: toolkitForm.value.description.trim(),
        longDescription: toolkitForm.value.longDescription.trim(),
        fileSize: toolkitForm.value.pdfSizeText || '-',
        pages: toolkitForm.value.pages.trim() || '-',
        targetUser: toolkitForm.value.targetUser.trim() || 'Siswa SMA & Guru BK',
        views: 0,
        downloads: 0
      })
      closeAddModal()
      return
    }

    isSavingToolkit.value = true
    try {
      const fd = buildToolkitFormData(toolkitForm.value)
      const res = await api.postForm<{ success?: boolean; data?: any }>('content/toolkits', fd)
      if (res?.data) {
        toolkitList.value.unshift(mapApiToolkit(res.data))
      } else {
        await fetchToolkits()
      }
      closeAddModal()
    } catch (err: any) {
      toolkitErrorMsg.value = err?.message || 'Gagal mengunggah Action Toolkit ke server.'
    } finally {
      isSavingToolkit.value = false
    }
    return
  }

  if (!newItem.value.title) return
  if (activeTab.value === 'weekly') {
    weeklyList.value.unshift({
      id: Date.now(),
      title: newItem.value.title,
      description: newItem.value.description || 'Deskripsi tantangan baru.',
      related: 'Umum',
      period: 'Bulan Ini'
    })
  } else if (activeTab.value === 'badge') {
    badgeList.value.unshift({
      id: Date.now(),
      name: newItem.value.title,
      description: newItem.value.description || 'Badge prestasi baru.'
    })
  } else {
    amigoList.value.unshift({
      id: Date.now(),
      description: newItem.value.title,
      mechanism: newItem.value.description || 'Mekanisme permainan...',
      videoLink: 'https://youtu.be/...',
      date: 'Hari ini'
    })
  }
  isAddModalOpen.value = false
  newItem.value = { title: '', description: '' }
}

const isDetailModalOpen = ref(false)
const isEditToolkitModalOpen = ref(false)
const isDeleteToolkitModalOpen = ref(false)
const toolkitToDelete = ref<any>(null)
const selectedItem = ref<any>(null)

const resolveToolkitImage = (item: any): string => {
  if (!item?.imageUrl || String(item.imageUrl).startsWith('/src/')) return ''
  return resolveApiAssetUrl(item.imageUrl)
}

const resolveToolkitPreviewUrl = (url?: string): string => {
  const resolved = resolveApiAssetUrl(url)
  if (!resolved) return '#'
  return resolved.includes('?') ? `${resolved}&preview=1` : `${resolved}?preview=1`
}

const closeDetailModal = () => {
  isDetailModalOpen.value = false
}

const closeEditModal = () => {
  isEditToolkitModalOpen.value = false
  toolkitErrorMsg.value = ''
  if (editCoverPreview.value) {
    URL.revokeObjectURL(editCoverPreview.value)
    editCoverPreview.value = ''
  }
}

const openDetail = (item: any) => {
  selectedItem.value = item
  isDetailModalOpen.value = true
}

const openEdit = (item: any) => {
  selectedItem.value = item
  toolkitErrorMsg.value = ''
  if (editCoverPreview.value) {
    URL.revokeObjectURL(editCoverPreview.value)
    editCoverPreview.value = ''
  }
  editToolkitForm.value = {
    title: item.title || '',
    category: item.category || 'Mediasi Mandiri',
    description: item.description || '',
    longDescription: item.longDescription || '',
    targetUser: item.targetUser || 'Siswa SMA & Guru BK',
    pages: item.pages && item.pages !== '-' ? item.pages : '',
    imageFile: null,
    pdfFile: null,
    pdfSizeText: '',
  }
  isEditToolkitModalOpen.value = true
}

const switchDetailToEdit = () => {
  if (!selectedItem.value) return
  const target = selectedItem.value
  closeDetailModal()
  openEdit(target)
}

const confirmDeleteToolkit = (item: any) => {
  toolkitToDelete.value = item
  toolkitErrorMsg.value = ''
  isDeleteToolkitModalOpen.value = true
}

const executeDeleteToolkit = async () => {
  if (!toolkitToDelete.value) return

  const targetId = toolkitToDelete.value.id
  if (!isMockMode()) {
    isSavingToolkit.value = true
    try {
      await api.delete(`content/toolkits/${targetId}`)
    } catch (err: any) {
      toolkitErrorMsg.value = err?.message || 'Gagal menghapus Action Toolkit.'
      isSavingToolkit.value = false
      return
    } finally {
      isSavingToolkit.value = false
    }
  }

  toolkitList.value = toolkitList.value.filter(t => t.id !== targetId)
  isDeleteToolkitModalOpen.value = false
  toolkitToDelete.value = null
}

const submitEditToolkit = async () => {
  if (!selectedItem.value) return
  toolkitErrorMsg.value = ''
  if (!editToolkitForm.value.title.trim() || !editToolkitForm.value.category.trim() || !editToolkitForm.value.description.trim()) {
    toolkitErrorMsg.value = 'Judul, Kategori, dan Deskripsi Singkat wajib diisi.'
    return
  }

  if (isMockMode()) {
    const idx = toolkitList.value.findIndex(t => t.id === selectedItem.value.id)
    if (idx !== -1) {
      toolkitList.value[idx] = {
        ...toolkitList.value[idx],
        title: editToolkitForm.value.title.trim(),
        category: editToolkitForm.value.category.trim(),
        description: editToolkitForm.value.description.trim(),
        longDescription: editToolkitForm.value.longDescription.trim(),
        targetUser: editToolkitForm.value.targetUser.trim() || 'Siswa SMA & Guru BK',
        pages: editToolkitForm.value.pages.trim() || '-',
        fileSize: editToolkitForm.value.pdfSizeText || toolkitList.value[idx].fileSize,
      }
    }
    closeEditModal()
    return
  }

  isSavingToolkit.value = true
  try {
    const fd = buildToolkitFormData(editToolkitForm.value)
    const res = await api.postForm<{ success?: boolean; data?: any }>(
      `content/toolkits/${selectedItem.value.id}`,
      fd
    )
    if (res?.data) {
      const updated = mapApiToolkit(res.data)
      const idx = toolkitList.value.findIndex(t => t.id === updated.id)
      if (idx !== -1) toolkitList.value[idx] = updated
    } else {
      await fetchToolkits()
    }
    closeEditModal()
  } catch (err: any) {
    toolkitErrorMsg.value = err?.message || 'Gagal memperbarui Action Toolkit.'
  } finally {
    isSavingToolkit.value = false
  }
}
</script>

