<template>
  <AdminLayout>
    <div class="space-y-6 sm:space-y-8 select-none">
      <!-- Title & Subtitle Section -->
      <header class="space-y-2">
        <h1 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
          Manajemen Sekolah
        </h1>
        <p class="text-slate-600 text-sm sm:text-base md:text-lg">
          Kelola data sekolah yang bekerja sama dengan tanggap.org.
        </p>
      </header>

      <!-- Action & Filter Bar (Matching Manajemen Sekolah.png) -->
      <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1 max-w-2xl">
          <!-- Search Input -->
          <div class="relative flex-1">
            <span class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Cari Sekolah"
              class="w-full pl-11 pr-4 py-3 bg-white border border-slate-200/90 rounded-2xl text-sm focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-slate-400"
            />
          </div>

          <!-- Sort Button -->
          <div class="relative">
            <button
              @click="toggleSort"
              type="button"
              class="w-full sm:w-auto px-4 py-3 bg-white border border-slate-200/90 rounded-2xl flex items-center justify-between sm:justify-start gap-3 hover:bg-slate-50 transition-colors cursor-pointer text-xs sm:text-sm text-slate-700 font-semibold"
            >
              <div class="flex items-center gap-2">
                <svg class="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                </svg>
                <div class="text-left">
                  <span class="block text-[10px] text-slate-400 font-medium uppercase leading-none">URUTKAN</span>
                  <span class="leading-none">{{ sortOrder === 'asc' ? 'Nama A-Z' : 'Nama Z-A' }}</span>
                </div>
              </div>
              <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Tambah Sekolah Primary Button -->
        <button
          @click="isAddModalOpen = true"
          type="button"
          class="px-6 py-3 bg-[#1E40AF] hover:bg-blue-800 active:scale-95 text-white rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer shrink-0"
        >
          <span class="text-xl leading-none font-normal">+</span>
          <span>Tambah Sekolah</span>
        </button>
      </div>

      <!-- Main Data Table Card -->
      <div class="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <!-- Mobile Swipe Indicator Hint -->
        <div class="sm:hidden px-6 pt-4 text-xs font-semibold text-slate-400 flex items-center gap-1.5 select-none">
          <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
          </svg>
          <span>Geser tabel ke samping untuk melihat detail</span>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr class="border-b border-slate-100 text-slate-500 text-xs sm:text-sm font-bold uppercase tracking-wider">
                <th class="py-5 px-6 sm:px-8">Nama Sekolah / Instansi</th>
                <th class="py-5 px-6">Akreditasi</th>
                <th class="py-5 px-6">Alamat</th>
                <th class="py-5 px-6">PIC</th>
                <th class="py-5 px-6">Status</th>
                <th class="py-5 px-6 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-sm sm:text-base">
              <tr
                v-for="item in filteredSchools"
                :key="item.id"
                class="hover:bg-slate-50/70 transition-colors"
              >
                <!-- Nama Sekolah -->
                <td class="py-5 px-6 sm:px-8 font-bold text-slate-900">
                  {{ item.name }}
                </td>

                <!-- Akreditasi -->
                <td class="py-5 px-6 font-semibold text-slate-700">
                  {{ item.akreditasi }}
                </td>

                <!-- Alamat -->
                <td class="py-5 px-6 text-slate-600 font-medium">
                  {{ item.alamat }}
                </td>

                <!-- PIC -->
                <td class="py-5 px-6 text-slate-600 font-medium">
                  {{ item.pic }}
                </td>

                <!-- Status Badge -->
                <td class="py-5 px-6">
                  <span
                    class="px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold inline-block whitespace-nowrap"
                    :class="statusBadgeClass(item.status)"
                  >
                    {{ item.status }}
                  </span>
                </td>

                <!-- Aksi Detail, Edit & Hapus Button -->
                <td class="py-5 px-6 text-center">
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
                      title="Edit Sekolah"
                    >
                      Edit
                    </button>
                    <button
                      @click="confirmDeleteSchool(item)"
                      type="button"
                      class="px-3 py-1.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 active:scale-95 font-bold text-xs sm:text-sm transition-all cursor-pointer"
                      title="Hapus Sekolah"
                    >
                      Hapus
                    </button>
                  </div>
                </td>
              </tr>
              <tr v-if="filteredSchools.length === 0">
                <td colspan="6" class="py-12 text-center text-slate-400 font-medium">
                  Tidak ada data sekolah.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination Section -->
        <div class="p-6 border-t border-slate-100 flex items-center justify-end gap-2">
          <button
            type="button"
            class="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
            title="Halaman Sebelumnya"
          >
            ❮
          </button>
          <button
            type="button"
            class="w-9 h-9 rounded-xl bg-[#1E40AF] text-white font-bold text-sm shadow-xs flex items-center justify-center"
          >
            1
          </button>
          <button
            type="button"
            class="w-9 h-9 rounded-xl text-slate-600 hover:bg-slate-100 font-semibold text-sm flex items-center justify-center transition-colors"
          >
            2
          </button>
          <button
            type="button"
            class="w-9 h-9 rounded-xl text-slate-600 hover:bg-slate-100 font-semibold text-sm flex items-center justify-center transition-colors"
          >
            3
          </button>
          <span class="px-1 text-slate-400">...</span>
          <button
            type="button"
            class="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
            title="Halaman Berikutnya"
          >
            ❯
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Tambah Sekolah -->
    <AdminModal
      :is-open="isAddModalOpen"
      title="Tambah Sekolah Baru"
      @close="isAddModalOpen = false"
    >
      <form @submit.prevent="submitAddSchool" class="space-y-4">
        <div>
          <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Nama Sekolah / Instansi
          </label>
          <input
            v-model="newSchool.name"
            required
            type="text"
            placeholder="Contoh: SMA Negeri 1 Banjar"
            class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF]"
          />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Akreditasi
            </label>
            <select
              v-model="newSchool.akreditasi"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF]"
            >
              <option value="Unggul">Unggul</option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Status
            </label>
            <select
              v-model="newSchool.status"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF]"
            >
              <option value="Disetujui">Disetujui</option>
              <option value="Menunggu ditinjau">Menunggu ditinjau</option>
              <option value="Ditolak">Ditolak</option>
            </select>
          </div>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Alamat Sekolah
          </label>
          <input
            v-model="newSchool.alamat"
            required
            type="text"
            placeholder="Contoh: Jl. Mercubuana No. 12"
            class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF]"
          />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Penanggung Jawab (PIC)
          </label>
          <input
            v-model="newSchool.pic"
            required
            type="text"
            placeholder="Contoh: Budi Santoso"
            class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF]"
          />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Alamat Email Sekolah
          </label>
          <input
            v-model="newSchool.email"
            type="email"
            placeholder="Contoh: info@sman1.sch.id"
            class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF]"
          />
        </div>
      </form>

      <template #footer>
        <button
          @click="isAddModalOpen = false"
          type="button"
          class="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm cursor-pointer transition-colors"
        >
          Batal
        </button>
        <button
          @click="submitAddSchool"
          type="button"
          class="px-5 py-2.5 rounded-xl bg-[#1E40AF] hover:bg-blue-800 text-white font-bold text-sm cursor-pointer transition-colors shadow-sm"
        >
          Simpan Sekolah
        </button>
      </template>
    </AdminModal>

    <!-- Detail Modal -->
    <AdminModal
      :is-open="isDetailModalOpen"
      :title="selectedSchool ? `Detail Sekolah - ${selectedSchool.name}` : 'Detail Sekolah'"
      @close="isDetailModalOpen = false"
    >
      <div v-if="selectedSchool" class="space-y-4 text-sm sm:text-base">
        <div class="bg-slate-50 p-4 rounded-2xl space-y-2.5 border border-slate-100">
          <div class="flex justify-between py-1 border-b border-slate-200/60">
            <span class="text-slate-500 font-medium">Nama Sekolah:</span>
            <span class="font-bold text-slate-900">{{ selectedSchool.name }}</span>
          </div>
          <div class="flex justify-between py-1 border-b border-slate-200/60">
            <span class="text-slate-500 font-medium">Akreditasi:</span>
            <span class="font-bold text-[#1E40AF]">{{ selectedSchool.akreditasi }}</span>
          </div>
          <div class="flex justify-between py-1 border-b border-slate-200/60">
            <span class="text-slate-500 font-medium">Alamat:</span>
            <span class="font-medium text-slate-700">{{ selectedSchool.alamat }}</span>
          </div>
          <div class="flex justify-between py-1 border-b border-slate-200/60">
            <span class="text-slate-500 font-medium">PIC Sekolah:</span>
            <span class="font-bold text-slate-900">{{ selectedSchool.pic }}</span>
          </div>
          <div class="flex justify-between py-1 border-b border-slate-200/60 gap-4">
            <span class="text-slate-500 font-medium shrink-0">Alamat Email:</span>
            <span class="font-medium text-blue-600 text-right break-all">{{ selectedSchool.email || '-' }}</span>
          </div>
          <div class="flex justify-between py-1">
            <span class="text-slate-500 font-medium">Status Kerjasama:</span>
            <span class="px-3 py-1 rounded-lg text-xs font-bold" :class="statusBadgeClass(selectedSchool.status)">
              {{ selectedSchool.status }}
            </span>
          </div>
        </div>

        <!-- Tombol Aksi di Modal Detail: Edit & Hapus -->
        <div class="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
          <button
            @click="openEdit(selectedSchool)"
            type="button"
            class="px-4 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold text-xs sm:text-sm transition-all border border-amber-300 cursor-pointer"
          >
            Edit Sekolah Ini
          </button>
          <button
            @click="confirmDeleteSchool(selectedSchool)"
            type="button"
            class="px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs sm:text-sm transition-all border border-red-200 cursor-pointer"
          >
            Hapus Sekolah Ini
          </button>
        </div>
      </div>

      <template #footer>
        <button
          @click="isDetailModalOpen = false"
          type="button"
          class="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm cursor-pointer transition-colors"
        >
          Tutup
        </button>
      </template>
    </AdminModal>

    <!-- Modal Edit Sekolah -->
    <AdminModal
      :is-open="isEditModalOpen"
      :title="schoolToEdit ? `Edit Data Sekolah - ${schoolToEdit.name}` : 'Edit Data Sekolah'"
      @close="isEditModalOpen = false"
    >
      <form @submit.prevent="submitEditSchool" class="space-y-4">
        <div v-if="editErrorMsg" class="p-3 rounded-xl bg-red-50 text-red-700 border border-red-200 text-xs sm:text-sm flex items-center gap-2">
          <span>⚠️</span>
          <span>{{ editErrorMsg }}</span>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Nama Sekolah / Instansi
          </label>
          <input
            v-model="editForm.name"
            required
            type="text"
            placeholder="Contoh: Universitas Negeri Yogyakarta"
            class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF] text-sm"
          />
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Akreditasi
            </label>
            <select
              v-model="editForm.akreditasi"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF] bg-white text-slate-800 text-sm"
            >
              <option value="Unggul">Unggul</option>
              <option value="A">A</option>
              <option value="Baik Sekali">Baik Sekali</option>
              <option value="B">B</option>
              <option value="Baik">Baik</option>
              <option value="C">C</option>
              <option value="Belum Terakreditasi">Belum Terakreditasi</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Status Kerjasama
            </label>
            <select
              v-model="editForm.status"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF] bg-white text-slate-800 text-sm"
            >
              <option value="Disetujui">Disetujui</option>
              <option value="Menunggu ditinjau">Menunggu ditinjau</option>
              <option value="Ditolak">Ditolak</option>
            </select>
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            PIC / Kontak Sekolah
          </label>
          <input
            v-model="editForm.pic"
            required
            type="text"
            placeholder="Contoh: Ahmad Mundakir, S.Pd"
            class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF] text-sm"
          />
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Alamat Email Sekolah
          </label>
          <input
            v-model="editForm.email"
            type="email"
            placeholder="Contoh: info@sman1.sch.id"
            class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF] text-sm"
          />
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Alamat Sekolah
          </label>
          <textarea
            v-model="editForm.alamat"
            required
            rows="3"
            placeholder="Contoh: Jl. Colombo Yogyakarta No.1, Karang Malang, Sleman, DIY"
            class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF] text-sm resize-none"
          ></textarea>
        </div>
      </form>

      <template #footer>
        <div class="flex items-center justify-end gap-3 w-full">
          <button
            @click="isEditModalOpen = false"
            type="button"
            :disabled="isSubmittingEdit"
            class="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm cursor-pointer transition-colors"
          >
            Batal
          </button>
          <button
            @click="submitEditSchool"
            type="button"
            :disabled="isSubmittingEdit"
            class="px-5 py-2.5 rounded-xl bg-[#1E40AF] hover:bg-blue-800 disabled:opacity-60 text-white font-bold text-xs sm:text-sm cursor-pointer transition-all shadow-md active:scale-95 flex items-center gap-2"
          >
            <span v-if="isSubmittingEdit">Menyimpan...</span>
            <span v-else>Simpan Perubahan</span>
          </button>
        </div>
      </template>
    </AdminModal>

    <!-- Modal Konfirmasi Hapus Sekolah -->
    <AdminModal
      :is-open="isDeleteModalOpen"
      title="Konfirmasi Hapus Sekolah"
      @close="isDeleteModalOpen = false"
    >
      <div v-if="schoolToDelete" class="space-y-4 py-2 text-center sm:text-left">
        <div class="w-14 h-14 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto text-2xl mb-2">
          ⚠️
        </div>
        <h4 class="text-lg font-bold text-slate-800 text-center">
          Hapus Data Sekolah Ini?
        </h4>
        <p class="text-slate-600 text-sm text-center leading-relaxed">
          Apakah Anda yakin ingin menghapus <strong>{{ schoolToDelete.name }}</strong>? Data sekolah ini akan dihapus dari sistem dan database MySQL.
        </p>
      </div>

      <template #footer>
        <div class="flex items-center justify-end gap-3 w-full">
          <button
            @click="isDeleteModalOpen = false"
            type="button"
            :disabled="isDeleting"
            class="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm cursor-pointer transition-colors"
          >
            Batal
          </button>
          <button
            @click="executeDeleteSchool"
            type="button"
            :disabled="isDeleting"
            class="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm cursor-pointer transition-all shadow-md active:scale-95 flex items-center gap-1.5"
          >
            <span v-if="isDeleting">Menghapus...</span>
            <span v-else>Ya, Hapus Sekolah</span>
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

interface SchoolItem {
  id: number
  name: string
  akreditasi: string
  alamat: string
  pic: string
  email?: string
  status: 'Menunggu ditinjau' | 'Disetujui' | 'Ditolak'
}

const searchQuery = ref('')
const sortOrder = ref<'asc' | 'desc'>('asc')

const getCachedSchools = (): SchoolItem[] => {
  try {
    const raw = localStorage.getItem('tanggap_admin_schools_cache')
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch {}
  return []
}

const schools = ref<SchoolItem[]>(getCachedSchools())

const toggleSort = () => {
  sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
}

const filteredSchools = computed(() => {
  let list = [...schools.value]
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(
      s =>
        s.name.toLowerCase().includes(q) ||
        s.pic.toLowerCase().includes(q) ||
        (s.email || '').toLowerCase().includes(q)
    )
  }
  list.sort((a, b) => {
    return sortOrder.value === 'asc'
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name)
  })
  return list
})

const isAddModalOpen = ref(false)
const newSchool = ref<Partial<SchoolItem>>({
  name: '',
  akreditasi: 'A',
  alamat: '',
  pic: '',
  email: '',
  status: 'Disetujui'
})

const submitAddSchool = () => {
  if (!newSchool.value.name || !newSchool.value.alamat || !newSchool.value.pic) return
  schools.value.unshift({
    id: Date.now(),
    name: newSchool.value.name,
    akreditasi: newSchool.value.akreditasi || 'A',
    alamat: newSchool.value.alamat,
    pic: newSchool.value.pic,
    email: newSchool.value.email?.trim() || '',
    status: (newSchool.value.status as any) || 'Disetujui'
  })
  isAddModalOpen.value = false
  newSchool.value = {
    name: '',
    akreditasi: 'A',
    alamat: '',
    pic: '',
    email: '',
    status: 'Disetujui'
  }
}

onMounted(async () => {
  if (isMockMode()) return

  try {
    const res = await api.get<{ success?: boolean; data?: any[] }>('schools')
    const list = res?.data
    if (Array.isArray(list) && list.length > 0) {
      schools.value = list.map((item, idx) => ({
        id: item.id || idx + 1,
        name: item.name || 'Sekolah Mitra',
        akreditasi: item.akreditasi || item.type || 'A',
        alamat: item.city ? `${item.city}, ${item.province || 'Indonesia'}` : (item.address || 'Jl. Pendidikan'),
        pic: item.pic || item.contactName || 'Kepala Sekolah',
        email: item.email || '',
        status: item.status === 'Partner Aktif' || item.status === 'Terdaftar' ? 'Disetujui' : (item.status || 'Disetujui')
      }))
      try {
        localStorage.setItem('tanggap_admin_schools_cache', JSON.stringify(schools.value))
      } catch {}
    }
  } catch (err) {
    console.warn('Fallback: gagal mengambil daftar sekolah:', err)
  }
})

const isDetailModalOpen = ref(false)
const selectedSchool = ref<SchoolItem | null>(null)

const openDetail = (item: SchoolItem) => {
  selectedSchool.value = item
  isDetailModalOpen.value = true
}

// ==========================================
// Fitur Edit Sekolah
// ==========================================
const isEditModalOpen = ref(false)
const schoolToEdit = ref<SchoolItem | null>(null)
const isSubmittingEdit = ref(false)
const editErrorMsg = ref('')
const editForm = ref({
  name: '',
  akreditasi: 'A',
  alamat: '',
  pic: '',
  email: '',
  status: 'Disetujui' as 'Menunggu ditinjau' | 'Disetujui' | 'Ditolak'
})

const openEdit = (item: SchoolItem) => {
  schoolToEdit.value = item
  editErrorMsg.value = ''
  editForm.value = {
    name: item.name,
    akreditasi: item.akreditasi || 'A',
    alamat: item.alamat || '',
    pic: item.pic || '',
    email: item.email || '',
    status: item.status || 'Disetujui'
  }
  isDetailModalOpen.value = false
  isEditModalOpen.value = true
}

const submitEditSchool = async () => {
  if (!schoolToEdit.value) return
  const cleanName = editForm.value.name.trim()
  const cleanAlamat = editForm.value.alamat.trim()
  const cleanPic = editForm.value.pic.trim()
  const cleanEmail = editForm.value.email.trim()

  if (!cleanName || !cleanAlamat || !cleanPic) {
    editErrorMsg.value = 'Nama sekolah, alamat, dan PIC wajib diisi.'
    return
  }

  isSubmittingEdit.value = true
  editErrorMsg.value = ''

  const targetId = schoolToEdit.value.id

  try {
    if (!isMockMode()) {
      await api.put(`schools/${targetId}`, {
        name: cleanName,
        akreditasi: editForm.value.akreditasi,
        alamat: cleanAlamat,
        pic: cleanPic,
        email: cleanEmail || null,
        status: editForm.value.status
      })
    }
  } catch (err: any) {
    console.warn('API update school notice:', err)
    if (err?.status === 422 || err?.data?.message) {
      editErrorMsg.value = err?.data?.message || err?.message || 'Gagal memperbarui data sekolah.'
      isSubmittingEdit.value = false
      return
    }
  }

  // Update di state lokal schools
  const idx = schools.value.findIndex(s => String(s.id) === String(targetId))
  if (idx !== -1) {
    schools.value[idx] = {
      ...schools.value[idx],
      name: cleanName,
      akreditasi: editForm.value.akreditasi,
      alamat: cleanAlamat,
      pic: cleanPic,
      email: cleanEmail,
      status: editForm.value.status
    }
  }

  try {
    localStorage.setItem('tanggap_admin_schools_cache', JSON.stringify(schools.value))
  } catch {}

  isSubmittingEdit.value = false
  isEditModalOpen.value = false
}

const statusBadgeClass = (status: string) => {
  switch (status) {
    case 'Disetujui':
      return 'bg-[#DCFCE7] text-[#16A34A]'
    case 'Menunggu ditinjau':
      return 'bg-[#FEF3C7] text-[#D97706]'
    case 'Ditolak':
      return 'bg-[#FEE2E2] text-[#EF4444]'
    default:
      return 'bg-slate-100 text-slate-600'
  }
}

// Fitur Hapus Sekolah
const isDeleteModalOpen = ref(false)
const schoolToDelete = ref<SchoolItem | null>(null)
const isDeleting = ref(false)

const confirmDeleteSchool = (school: SchoolItem) => {
  schoolToDelete.value = school
  isDeleteModalOpen.value = true
}

const executeDeleteSchool = async () => {
  if (!schoolToDelete.value) return
  const targetId = schoolToDelete.value.id
  isDeleting.value = true

  try {
    if (!isMockMode()) {
      await api.delete(`schools/${targetId}`)
    }
  } catch (err) {
    console.warn('API delete school failed, deleting locally:', err)
  }

  // Hapus dari list di frontend
  schools.value = schools.value.filter(s => String(s.id) !== String(targetId))
  try {
    localStorage.setItem('tanggap_admin_schools_cache', JSON.stringify(schools.value))
  } catch {}

  isDeleting.value = false
  isDeleteModalOpen.value = false
  if (selectedSchool.value && String(selectedSchool.value.id) === String(targetId)) {
    isDetailModalOpen.value = false
  }
}
</script>

