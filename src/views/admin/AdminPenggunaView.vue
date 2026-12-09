<template>
  <AdminLayout>
    <div class="space-y-6 sm:space-y-8 select-none">
      <header class="space-y-2">
        <h1 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
          Manajemen Pengguna
        </h1>
        <p class="text-slate-600 text-sm sm:text-base md:text-lg">
          Kelola akun pengguna di tanggap.org.
        </p>
      </header>

      <div v-if="loadErrorMsg" class="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-sm text-rose-700 font-medium">
        {{ loadErrorMsg }}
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
              placeholder="Cari Pengguna"
              class="w-full pl-11 pr-4 py-3 bg-white border border-slate-200/90 rounded-2xl text-sm focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-slate-400"
            />
          </div>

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

        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <button
            @click="openQuickTeacherModal"
            type="button"
            class="px-5 py-3 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
            title="Daftarkan akun guru dan custom kode kelas kustom secara instan untuk seminar"
          >
            <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342" />
            </svg>
            <span>+ Buat Akun Guru & Token</span>
          </button>

          <button
            @click="openAddUserModal"
            type="button"
            class="px-5 py-3 bg-[#1E40AF] hover:bg-blue-800 active:scale-95 text-white rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
          >
            <span class="text-xl leading-none font-normal">+</span>
            <span>Tambah Pengguna</span>
          </button>
        </div>
      </div>

      <div class="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div class="sm:hidden px-6 pt-4 text-xs font-semibold text-slate-400 flex items-center gap-1.5 select-none">
          <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
          </svg>
          <span>Geser tabel ke samping untuk melihat detail</span>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b border-slate-100 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th class="py-4 px-4 lg:px-5">Nama & Sekolah</th>
                <th class="py-4 px-3.5 lg:px-4">Email</th>
                <th class="py-4 px-3.5 lg:px-4">Role</th>
                <th class="py-4 px-3.5 lg:px-4 whitespace-nowrap">Tanggal Daftar</th>
                <th class="py-4 px-3.5 lg:px-4">Status</th>
                <th class="py-4 px-4 lg:px-5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-xs sm:text-sm">
              <tr
                v-for="user in filteredUsers"
                :key="user.id"
                class="hover:bg-slate-50/70 transition-colors"
              >
                <td class="py-4 px-4 lg:px-5 max-w-[200px]">
                  <div class="font-bold text-slate-900 truncate" :title="user.name">
                    {{ user.name }}
                  </div>
                  <div class="text-xs text-slate-500 font-medium mt-0.5 truncate" :title="user.school || 'Belum ada sekolah'">
                    {{ user.school || 'Belum ada sekolah' }}
                  </div>
                </td>

                <td class="py-4 px-3.5 lg:px-4 text-slate-600 font-medium max-w-[180px] xl:max-w-[230px]">
                  <div class="truncate" :title="user.email">
                    {{ user.email }}
                  </div>
                </td>

                <td class="py-4 px-3.5 lg:px-4 font-semibold text-slate-700 whitespace-nowrap">
                  {{ user.role }}
                </td>

                <td class="py-4 px-3.5 lg:px-4 text-slate-600 font-medium whitespace-nowrap">
                  {{ user.date }}
                </td>

                <td class="py-4 px-3.5 lg:px-4 whitespace-nowrap">
                  <span
                    class="px-3 py-1 rounded-xl text-xs font-semibold inline-block whitespace-nowrap"
                    :class="user.status === 'Aktif' ? 'bg-[#DCFCE7] text-[#16A34A]' : 'bg-[#FEE2E2] text-[#EF4444]'"
                  >
                    {{ user.status }}
                  </span>
                </td>

                <td class="py-4 px-4 lg:px-5 text-center whitespace-nowrap">
                  <div class="flex items-center justify-center gap-1.5">
                    <button
                      @click="openDetail(user)"
                      type="button"
                      class="px-3 py-1.5 rounded-lg border border-blue-600 text-blue-600 hover:bg-blue-50 active:scale-95 font-bold text-xs transition-all cursor-pointer"
                    >
                      Detail
                    </button>
                    <button
                      v-if="user.role !== 'Admin'"
                      @click="confirmDeleteUser(user)"
                      type="button"
                      class="px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 active:scale-95 font-bold text-xs transition-all cursor-pointer"
                      title="Hapus Pengguna"
                    >
                      Hapus
                    </button>
                  </div>
                </td>
              </tr>
              <tr v-if="filteredUsers.length === 0">
                <td colspan="6" class="py-12 text-center text-slate-400 font-medium">
                  Tidak ada data pengguna.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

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

    <AdminModal
      :is-open="isQuickTeacherModalOpen"
      title="Registrasi Cepat Akun Guru & Token Kelas"
      @close="closeQuickTeacherModal"
    >
      <div class="space-y-4 text-slate-800">
        <div class="p-3.5 rounded-xl bg-blue-50 border border-blue-200/70 text-xs text-blue-900 leading-relaxed">
          <p class="font-bold mb-0.5">Jalur Cepat Seminar & Uji Coba Sekolah:</p>
          <p>
            Formulir ini otomatis mendaftarkan akun Guru, mengaitkan sekolah, dan menerbitkan kode kelas kustom. 
            Jika email guru sudah pernah terdaftar, sistem akan <strong>otomatis meng-upgrade akunnya</strong> tanpa error duplikasi.
          </p>
        </div>

        <div v-if="quickTeacherSuccessMsg" class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-800 space-y-2">
          <div class="font-bold flex items-center gap-1.5 text-emerald-900">
            <span>✓</span>
            <span>{{ quickTeacherSuccessMsg }}</span>
          </div>
          <div v-if="quickTeacherResult" class="bg-white p-3 rounded-lg border border-emerald-200 text-xs space-y-1 font-mono text-slate-700">
            <p><strong>Email:</strong> {{ quickTeacherResult.user.email }}</p>
            <p><strong>Role:</strong> {{ quickTeacherResult.user.role }}</p>
            <p><strong>Sekolah:</strong> {{ quickTeacherResult.school.name }}</p>
            <p><strong>Kode Kelas (Token Siswa):</strong> <span class="text-[#1E40AF] font-bold text-sm">{{ quickTeacherResult.classroom.classCode }}</span></p>
            <p><strong>Password:</strong> {{ quickTeacherResult.defaultPassword }}</p>
          </div>
          <button
            type="button"
            @click="copyQuickTeacherCredentials"
            class="mt-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs cursor-pointer transition-colors"
          >
            {{ isCredentialsCopied ? 'Tersalin ke Clipboard!' : 'Salin Data Akun & Kode Kelas' }}
          </button>
        </div>

        <form v-else @submit.prevent="submitQuickTeacher" class="space-y-4">
          <div v-if="quickTeacherErrorMsg" class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-semibold">
            {{ quickTeacherErrorMsg }}
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Nama Lengkap Guru <span class="text-rose-500">*</span>
            </label>
            <input
              v-model="quickTeacherForm.name"
              required
              type="text"
              placeholder="Contoh: Ibu Sri Wahyuni, S.Pd"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF] text-sm"
            />
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Alamat Email Guru <span class="text-rose-500">*</span>
            </label>
            <input
              v-model="quickTeacherForm.email"
              required
              type="email"
              placeholder="sri.wahyuni@gmail.com"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF] text-sm"
            />
            <span class="text-[11px] text-slate-400 mt-1 block">
              Aman jika email ini sudah terdaftar sebelumnya; akun akan langsung di-upgrade menjadi Guru.
            </span>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Nama Sekolah / Instansi <span class="text-rose-500">*</span>
            </label>
            <input
              v-model="quickTeacherForm.schoolName"
              required
              type="text"
              placeholder="Contoh: SMAN 1 Yogyakarta"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF] text-sm"
            />
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Custom Kode Kelas (Token Siswa) <span class="text-rose-500">*</span>
            </label>
            <input
              v-model="quickTeacherForm.classCode"
              required
              maxlength="6"
              type="text"
              @input="quickTeacherForm.classCode = quickTeacherForm.classCode.replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 6)"
              placeholder="Contoh: SMAN1B atau PLT001"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF] text-sm font-mono uppercase"
            />
            <span class="text-[11px] text-slate-400 mt-1 block">
              Tepat 6 karakter huruf/angka (tanpa spasi) untuk dibagikan ke siswa.
            </span>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Password Akun Guru (Opsional)
            </label>
            <input
              v-model="quickTeacherForm.password"
              type="text"
              placeholder="Default: Tanggap123!"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF] text-sm"
            />
            <span class="text-[11px] text-slate-400 mt-1 block">
              Biarkan kosong jika ingin menggunakan password default (Tanggap123!).
            </span>
          </div>

          <div class="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              @click="closeQuickTeacherModal"
              type="button"
              class="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm cursor-pointer transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              :disabled="isQuickTeacherSubmitting"
              class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm cursor-pointer transition-colors shadow-sm disabled:opacity-60"
            >
              {{ isQuickTeacherSubmitting ? 'Memproses...' : 'Proses Akun Guru & Token' }}
            </button>
          </div>
        </form>
      </div>

      <template v-if="quickTeacherSuccessMsg" #footer>
        <button
          @click="closeQuickTeacherModal"
          type="button"
          class="px-5 py-2.5 rounded-xl bg-[#1E40AF] hover:bg-blue-800 text-white font-bold text-sm cursor-pointer transition-colors"
        >
          Selesai & Tutup
        </button>
      </template>
    </AdminModal>

    <AdminModal
      :is-open="isAddModalOpen"
      title="Tambah Pengguna Baru"
      @close="isAddModalOpen = false"
    >
      <form @submit.prevent="submitAddUser" class="space-y-4">
        <div v-if="addUserErrorMsg" class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-semibold">
          {{ addUserErrorMsg }}
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Nama Lengkap
          </label>
          <input
            v-model="newUser.name"
            required
            type="text"
            placeholder="Contoh: Riqo Rahma Hidayat"
            class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF]"
          />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Alamat Email
          </label>
          <input
            v-model="newUser.email"
            required
            type="email"
            placeholder="contoh@gmail.com"
            class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF]"
          />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Peran (Role)
            </label>
            <select
              v-model="newUser.role"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF]"
            >
              <option value="Siswa">Siswa</option>
              <option value="Guru/Sekolah">Guru/Sekolah</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Status Akun
            </label>
            <select
              v-model="newUser.status"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF]"
            >
              <option value="Aktif">Aktif</option>
              <option value="Nonaktif">Nonaktif</option>
            </select>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              No. Telepon
            </label>
            <input
              v-model="newUser.phone"
              type="tel"
              placeholder="Contoh: 081234567890"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF]"
            />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Jenis Kelamin
            </label>
            <select
              v-model="newUser.gender"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#1E40AF]"
            >
              <option value="">Pilih Jenis Kelamin</option>
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
          </div>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Asal Sekolah (Opsional)
          </label>
          <input
            v-model="newUser.school"
            type="text"
            placeholder="Contoh: SMAN 1 Yogyakarta"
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
          @click="submitAddUser"
          type="button"
          :disabled="isSubmittingUser"
          class="px-5 py-2.5 rounded-xl bg-[#1E40AF] hover:bg-blue-800 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-sm cursor-pointer transition-colors shadow-sm"
        >
          <span v-if="isSubmittingUser">Menyimpan...</span>
          <span v-else>Simpan Pengguna</span>
        </button>
      </template>
    </AdminModal>

    <AdminModal
      :is-open="isDetailModalOpen"
      :title="selectedUser ? `Detail Pengguna - ${selectedUser.name}` : 'Detail Pengguna'"
      @close="isDetailModalOpen = false"
    >
      <div v-if="selectedUser" class="space-y-4 text-sm sm:text-base">
        <div class="bg-slate-50 p-4 rounded-2xl space-y-2.5 border border-slate-100">
          <div class="flex justify-between py-1 border-b border-slate-200/60">
            <span class="text-slate-500 font-medium">Nama:</span>
            <span class="font-bold text-slate-900">{{ selectedUser.name }}</span>
          </div>
          <div class="flex justify-between py-1 border-b border-slate-200/60">
            <span class="text-slate-500 font-medium">Email:</span>
            <span class="font-medium text-blue-600">{{ selectedUser.email }}</span>
          </div>
          <div class="flex justify-between py-1 border-b border-slate-200/60">
            <span class="text-slate-500 font-medium">Peran / Role:</span>
            <span class="font-bold text-slate-800">{{ selectedUser.role }}</span>
          </div>
          <div class="flex justify-between py-1 border-b border-slate-200/60 gap-4">
            <span class="text-slate-500 font-medium shrink-0">Asal Sekolah:</span>
            <span class="font-semibold text-slate-800 text-right">{{ selectedUser.school || 'Belum ada sekolah' }}</span>
          </div>
          <div class="flex justify-between py-1 border-b border-slate-200/60 gap-4">
            <span class="text-slate-500 font-medium shrink-0">No. Telepon:</span>
            <span class="font-medium text-slate-800 text-right">{{ selectedUser.phone || '-' }}</span>
          </div>
          <div class="flex justify-between py-1 border-b border-slate-200/60 gap-4">
            <span class="text-slate-500 font-medium shrink-0">Jenis Kelamin:</span>
            <span class="font-medium text-slate-800 text-right">{{ selectedUser.gender || '-' }}</span>
          </div>
          <div class="flex justify-between py-1 border-b border-slate-200/60">
            <span class="text-slate-500 font-medium">Tanggal Pendaftaran:</span>
            <span class="font-medium text-slate-700">{{ selectedUser.date }}</span>
          </div>
          <div class="flex justify-between py-1">
            <span class="text-slate-500 font-medium">Status Akun:</span>
            <span
              class="px-3 py-1 rounded-lg text-xs font-bold"
              :class="selectedUser.status === 'Aktif' ? 'bg-[#DCFCE7] text-[#16A34A]' : 'bg-[#FEE2E2] text-[#EF4444]'"
            >
              {{ selectedUser.status }}
            </span>
          </div>
        </div>

        <div v-if="actionErrorMsg" class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-semibold">
          {{ actionErrorMsg }}
        </div>

        <template v-if="selectedUser.role !== 'Admin'">
          <div>
            <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
              Ubah Role Pengguna
            </label>
            <div class="grid grid-cols-2 gap-2">
              <button
                v-for="r in (['Siswa', 'Guru/Sekolah'] as const)"
                :key="r"
                @click="changeUserRole(r)"
                type="button"
                :disabled="isActionPending"
                class="py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                :class="selectedUser.role === r ? 'bg-[#1E40AF] text-white border-[#1E40AF]' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'"
              >
                {{ r }}
              </button>
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
              Ubah Status Akun
            </label>
            <div class="flex gap-2">
              <button
                @click="toggleUserStatus"
                type="button"
                :disabled="isActionPending"
                class="py-2 px-4 rounded-xl text-xs font-bold border transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                :class="selectedUser.status === 'Aktif' ? 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100' : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'"
              >
                {{ selectedUser.status === 'Aktif' ? 'Nonaktifkan Akun' : 'Aktifkan Akun' }}
              </button>
            </div>
          </div>

          <div class="pt-3 border-t border-slate-100 flex justify-end">
            <button
              @click="confirmDeleteUser(selectedUser)"
              type="button"
              class="px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs sm:text-sm transition-all border border-red-200 cursor-pointer"
            >
              Hapus Pengguna Ini
            </button>
          </div>
        </template>
        <div v-else class="p-3 rounded-xl bg-blue-50/70 border border-blue-100 text-xs text-slate-600 font-medium">
          Akun Administrator utama tidak dapat diubah role-nya, dinonaktifkan, atau dihapus.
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

    <AdminModal
      :is-open="isDeleteModalOpen"
      title="Konfirmasi Hapus Pengguna"
      @close="isDeleteModalOpen = false"
    >
      <div v-if="userToDelete" class="space-y-4 py-2 text-center sm:text-left">
        <div class="w-14 h-14 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto text-2xl mb-2">
          ⚠️
        </div>
        <h4 class="text-lg font-bold text-slate-800 text-center">
          Hapus Pengguna Ini?
        </h4>
        <p class="text-slate-600 text-sm text-center leading-relaxed">
          Apakah Anda yakin ingin menghapus akun <strong>{{ userToDelete.name }}</strong> ({{ userToDelete.email }})? Data pengguna ini akan dihapus secara permanen dari sistem dan database MySQL.
        </p>
        <div v-if="deleteErrorMsg" class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-semibold text-left">
          {{ deleteErrorMsg }}
        </div>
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
            @click="executeDeleteUser"
            type="button"
            :disabled="isDeleting"
            class="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm cursor-pointer transition-all shadow-md active:scale-95 flex items-center gap-1.5"
          >
            <span v-if="isDeleting">Menghapus...</span>
            <span v-else>Ya, Hapus Pengguna</span>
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

interface UserItem {
  id: number | string
  name: string
  email: string
  role: 'Siswa' | 'Guru/Sekolah' | 'Admin'
  school?: string
  phone?: string
  gender?: string
  date: string
  status: 'Aktif' | 'Nonaktif'
  /** true = data berasal dari API/database, false = data lokal/mock */
  isPersisted?: boolean
}

const USERS_CACHE_KEY = 'tanggap_admin_users_cache_v2'
const LEGACY_USERS_CACHE_KEY = 'tanggap_admin_users_cache'

const searchQuery = ref('')
const sortOrder = ref<'asc' | 'desc'>('asc')
const loadErrorMsg = ref('')

const mapApiUser = (u: any): UserItem => ({
  id: u.id,
  name: u.name,
  email: u.email,
  role: u.role === 'Admin' ? 'Admin' : u.role === 'Guru/Sekolah' ? 'Guru/Sekolah' : 'Siswa',
  school: u.school || '',
  phone: u.phone || '',
  gender: u.gender || '',
  date: u.date || 'Hari Ini',
  status: u.status || 'Aktif',
  isPersisted: true,
})

const getInitialUserList = (): UserItem[] => {
  // Di production, daftar pengguna hanya boleh berasal dari API.
  // Cache lokal tidak dipakai agar tidak menampilkan user yang sudah tidak ada di database.
  if (!isMockMode()) {
    return []
  }

  try {
    const rawCache = localStorage.getItem(USERS_CACHE_KEY)
    if (rawCache) {
      const parsed = JSON.parse(rawCache)
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed
      }
    }
  } catch {}

  const baseList: UserItem[] = []

  try {
    const rawApproved = localStorage.getItem('tanggap_approved_teacher_emails')
    if (rawApproved) {
      const approvedList = JSON.parse(rawApproved)
      for (const t of approvedList) {
        if (t.email && !baseList.some(u => u.email.toLowerCase() === t.email.toLowerCase())) {
          baseList.unshift({
            id: 'approved-' + (t.id || Date.now()),
            name: t.picName || 'Guru BK',
            email: t.email,
            role: 'Guru/Sekolah',
            school: t.schoolName || '',
            date: 'Hari Ini',
            status: 'Aktif',
            isPersisted: false
          })
        }
      }
    }

    const rawAccs = localStorage.getItem('tanggap_user_accounts')
    if (rawAccs) {
      const accs = JSON.parse(rawAccs)
      for (const a of accs) {
        if (a.email && !baseList.some(u => u.email.toLowerCase() === a.email.toLowerCase())) {
          baseList.unshift({
            id: 'local-' + Date.now(),
            name: a.name || 'Pengguna Baru',
            email: a.email,
            role: a.role === 'Guru BK' || a.role === 'Guru/Sekolah' ? 'Guru/Sekolah' : 'Siswa',
            school: a.school || '',
            date: 'Hari Ini',
            status: 'Aktif',
            isPersisted: false
          })
        }
      }
    }
  } catch {}

  return baseList
}

const users = ref<UserItem[]>(getInitialUserList())

const saveUsersCache = () => {
  try {
    localStorage.setItem(USERS_CACHE_KEY, JSON.stringify(users.value))
  } catch {}
}

onMounted(async () => {
  // Bersihkan cache lama yang mungkin berisi data/ID palsu dari versi sebelumnya.
  try {
    localStorage.removeItem(LEGACY_USERS_CACHE_KEY)
  } catch {}

  if (isMockMode()) {
    try {
      const rawApproved = localStorage.getItem('tanggap_approved_teacher_emails')
      if (rawApproved) {
        const approved = JSON.parse(rawApproved)
        for (const t of approved) {
          if (!users.value.some(u => u.email.toLowerCase() === t.email.toLowerCase())) {
            users.value.unshift({
              id: t.id || 'guru-' + Date.now(),
              name: t.picName || 'Guru BK',
              email: t.email,
              role: 'Guru/Sekolah',
              school: t.schoolName || '',
              date: 'Hari Ini',
              status: 'Aktif',
              isPersisted: false
            })
          }
        }
      }
    } catch (e) {
      console.warn('Error reading approved teachers:', e)
    }

    try {
      const rawAccounts = localStorage.getItem('tanggap_user_accounts')
      if (rawAccounts) {
        const accs = JSON.parse(rawAccounts)
        for (const a of accs) {
          if (!users.value.some(u => u.email.toLowerCase() === a.email.toLowerCase())) {
            users.value.unshift({
              id: 'user-' + Date.now(),
              name: a.name || 'Pengguna Baru',
              email: a.email,
              role: a.role === 'Guru BK' || a.role === 'Guru/Sekolah' ? 'Guru/Sekolah' : 'Siswa',
              school: a.school || '',
              date: 'Hari Ini',
              status: 'Aktif',
              isPersisted: false
            })
          }
        }
      }
    } catch {}

    saveUsersCache()
    return
  }

  try {
    const res = await api.get<{ success?: boolean; data?: any[] }>('users')
    const apiUsers = res?.data || (Array.isArray(res) ? res : [])
    users.value = Array.isArray(apiUsers) ? apiUsers.map(mapApiUser) : []
    saveUsersCache()
  } catch (err) {
    loadErrorMsg.value =
      err instanceof Error
        ? `Gagal memuat daftar pengguna dari server: ${err.message}`
        : 'Gagal memuat daftar pengguna dari server.'
  }
})

const toggleSort = () => {
  sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
}

const filteredUsers = computed(() => {
  let list = [...users.value]
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(
      u =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.school || '').toLowerCase().includes(q)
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
const newUser = ref<Partial<UserItem>>({
  name: '',
  email: '',
  role: 'Siswa',
  status: 'Aktif',
  phone: '',
  gender: '',
  school: ''
})
const addUserErrorMsg = ref('')
const isSubmittingUser = ref(false)

const resetNewUserForm = () => {
  newUser.value = {
    name: '',
    email: '',
    role: 'Siswa',
    status: 'Aktif',
    phone: '',
    gender: '',
    school: ''
  }
}

const openAddUserModal = () => {
  addUserErrorMsg.value = ''
  resetNewUserForm()
  isAddModalOpen.value = true
}

const getErrorMessage = (err: unknown, fallback: string): string => {
  return err instanceof Error && err.message ? err.message : fallback
}

const submitAddUser = async () => {
  addUserErrorMsg.value = ''

  if (!newUser.value.name?.trim() || !newUser.value.email?.trim()) {
    addUserErrorMsg.value = 'Nama lengkap dan alamat email wajib diisi.'
    return
  }

  const payload = {
    name: newUser.value.name.trim(),
    email: newUser.value.email.trim().toLowerCase(),
    role: newUser.value.role === 'Guru/Sekolah' ? 'Guru/Sekolah' : 'Siswa',
    status: newUser.value.status === 'Nonaktif' ? 'Nonaktif' : 'Aktif',
    phone: newUser.value.phone?.trim() || undefined,
    gender: newUser.value.gender?.trim() || undefined,
    school: newUser.value.school?.trim() || undefined
  }

  isSubmittingUser.value = true

  try {
    if (isMockMode()) {
      users.value.unshift({
        id: 'local-' + Date.now(),
        name: payload.name,
        email: payload.email,
        role: payload.role as 'Siswa' | 'Guru/Sekolah',
        school: payload.school || '',
        phone: payload.phone || '',
        gender: payload.gender || '',
        date: 'Hari Ini',
        status: payload.status as 'Aktif' | 'Nonaktif',
        isPersisted: false
      })
    } else {
      const res = await api.post<{ success?: boolean; data?: any }>('users', payload)

      if (!res?.data?.id) {
        throw new Error('Server tidak mengembalikan data pengguna yang tersimpan.')
      }

      users.value.unshift(mapApiUser(res.data))
    }

    saveUsersCache()
    isAddModalOpen.value = false
    resetNewUserForm()
  } catch (err) {
    // Modal tetap terbuka dan daftar tidak berubah jika penyimpanan gagal.
    addUserErrorMsg.value = getErrorMessage(err, 'Gagal menambahkan pengguna. Silakan coba lagi.')
  } finally {
    isSubmittingUser.value = false
  }
}

const isDetailModalOpen = ref(false)
const selectedUser = ref<UserItem | null>(null)
const actionErrorMsg = ref('')
const isActionPending = ref(false)

const openDetail = (user: UserItem) => {
  actionErrorMsg.value = ''
  selectedUser.value = user
  isDetailModalOpen.value = true
}

const toggleUserStatus = async () => {
  const user = selectedUser.value
  if (!user || user.role === 'Admin') return

  const nextStatus: 'Aktif' | 'Nonaktif' = user.status === 'Aktif' ? 'Nonaktif' : 'Aktif'
  actionErrorMsg.value = ''
  isActionPending.value = true

  try {
    if (!isMockMode() && user.isPersisted === true) {
      await api.patch(`users/${user.id}/status`, { status: nextStatus })
    }

    user.status = nextStatus
    saveUsersCache()
  } catch (err) {
    actionErrorMsg.value = getErrorMessage(err, 'Gagal mengubah status pengguna. Data tidak diubah.')
  } finally {
    isActionPending.value = false
  }
}

const changeUserRole = async (newRole: 'Siswa' | 'Guru/Sekolah') => {
  const user = selectedUser.value
  if (!user || user.role === 'Admin') return

  actionErrorMsg.value = ''
  isActionPending.value = true

  try {
    if (!isMockMode() && user.isPersisted === true) {
      await api.put(`users/${user.id}`, { role: newRole })
    }

    user.role = newRole
    saveUsersCache()
  } catch (err) {
    actionErrorMsg.value = getErrorMessage(err, 'Gagal mengubah role pengguna. Data tidak diubah.')
  } finally {
    isActionPending.value = false
  }
}

const isDeleteModalOpen = ref(false)
const userToDelete = ref<UserItem | null>(null)
const isDeleting = ref(false)
const deleteErrorMsg = ref('')

const isQuickTeacherModalOpen = ref(false)
const isQuickTeacherSubmitting = ref(false)
const quickTeacherErrorMsg = ref('')
const quickTeacherSuccessMsg = ref('')
const isCredentialsCopied = ref(false)
const quickTeacherResult = ref<{
  user: { id?: number | string; name: string; email: string; role: string; school?: string; status?: string }
  school: { id?: number | string; name: string }
  classroom: { id?: number | string; name: string; classCode: string }
  isNewUser: boolean
  defaultPassword?: string
} | null>(null)

const quickTeacherForm = ref({
  name: '',
  email: '',
  schoolName: '',
  classCode: '',
  password: 'Tanggap123!'
})

const openQuickTeacherModal = () => {
  quickTeacherErrorMsg.value = ''
  quickTeacherSuccessMsg.value = ''
  quickTeacherResult.value = null
  isCredentialsCopied.value = false
  quickTeacherForm.value = {
    name: '',
    email: '',
    schoolName: '',
    classCode: '',
    password: 'Tanggap123!'
  }
  isQuickTeacherModalOpen.value = true
}

const closeQuickTeacherModal = () => {
  isQuickTeacherModalOpen.value = false
}

const copyQuickTeacherCredentials = async () => {
  if (!quickTeacherResult.value) return
  const data = quickTeacherResult.value
  const text = `📋 *DATA AKUN GURU & KODE KELAS TANGGAP.ORG*
Nama Guru: ${data.user.name}
Email: ${data.user.email}
Password: ${data.defaultPassword || 'Tanggap123!'}
Sekolah: ${data.school.name}
Role Akun: ${data.user.role}
Kode Kelas Siswa: *${data.classroom.classCode}*

Link Login Guru: https://tanggap.org/masuk
Siswa dapat memasukkan Kode Kelas di atas saat registrasi atau di fitur gamifikasi Tanggap.org.`

  try {
    if (navigator?.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
    } else {
      const textArea = document.createElement('textarea')
      textArea.value = text
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
    }
    isCredentialsCopied.value = true
    setTimeout(() => {
      isCredentialsCopied.value = false
    }, 3000)
  } catch (err) {
    console.error('Gagal menyalin kredensial:', err)
  }
}

const submitQuickTeacher = async () => {
  const cleanClassCode = quickTeacherForm.value.classCode.replace(/[^A-Za-z0-9]/g, '').toUpperCase()
  if (
    !quickTeacherForm.value.name.trim() ||
    !quickTeacherForm.value.email.trim() ||
    !quickTeacherForm.value.schoolName.trim() ||
    !cleanClassCode
  ) {
    quickTeacherErrorMsg.value = 'Mohon lengkapi Nama Guru, Email, Nama Sekolah, dan Kode Kelas.'
    return
  }

  if (cleanClassCode.length !== 6) {
    quickTeacherErrorMsg.value = 'Kode kelas (token siswa) harus tepat 6 karakter huruf/angka.'
    return
  }

  isQuickTeacherSubmitting.value = true
  quickTeacherErrorMsg.value = ''
  quickTeacherSuccessMsg.value = ''

  try {
    const payload = {
      name: quickTeacherForm.value.name.trim(),
      email: quickTeacherForm.value.email.trim(),
      schoolName: quickTeacherForm.value.schoolName.trim(),
      classCode: quickTeacherForm.value.classCode.trim().toUpperCase(),
      password: quickTeacherForm.value.password ? quickTeacherForm.value.password.trim() : 'Tanggap123!'
    }

    let responseData: any = null
    const fromServer = !isMockMode()

    if (fromServer) {
      const res = await api.post<{ success: boolean; message: string; data: any }>('admin/quick-provision-teacher', payload)

      if (!res?.data?.user?.id) {
        throw new Error('Server tidak mengembalikan data akun guru yang tersimpan.')
      }

      responseData = res.data
      quickTeacherSuccessMsg.value = res.message || 'Akun Guru dan Kode Kelas berhasil disiapkan!'
    }

    if (!responseData) {
      responseData = {
        user: {
          id: 'quick-' + Date.now(),
          name: payload.name,
          email: payload.email,
          role: 'Guru/Sekolah',
          school: payload.schoolName,
          status: 'Aktif'
        },
        school: {
          id: 1,
          name: payload.schoolName
        },
        classroom: {
          id: 1,
          name: `Kelas BK - ${payload.schoolName}`,
          classCode: payload.classCode
        },
        isNewUser: true,
        defaultPassword: payload.password
      }
      quickTeacherSuccessMsg.value = `Akun Guru (${payload.email}) dan Kode Kelas (${payload.classCode}) berhasil disiapkan!`
    }

    quickTeacherResult.value = responseData

    const existingIndex = users.value.findIndex(u => u.email.toLowerCase() === payload.email.toLowerCase())
    if (existingIndex !== -1) {
      users.value[existingIndex] = {
        ...users.value[existingIndex],
        name: payload.name,
        role: 'Guru/Sekolah',
        status: 'Aktif',
        isPersisted: fromServer
      }
    } else {
      users.value.unshift({
        id: responseData.user.id,
        name: payload.name,
        email: payload.email,
        role: 'Guru/Sekolah',
        date: 'Hari Ini',
        status: 'Aktif',
        isPersisted: fromServer
      })
    }

    saveUsersCache()

    try {
      const rawApproved = localStorage.getItem('tanggap_approved_teacher_emails')
      const approvedList = rawApproved ? JSON.parse(rawApproved) : []
      if (!approvedList.some((t: any) => t.email.toLowerCase() === payload.email.toLowerCase())) {
        approvedList.push({
          id: responseData.user.id,
          picName: payload.name,
          email: payload.email,
          schoolName: payload.schoolName,
          classCode: payload.classCode
        })
        localStorage.setItem('tanggap_approved_teacher_emails', JSON.stringify(approvedList))
      }
    } catch {}
  } catch (err: any) {
    console.error('Error quickProvisionTeacher:', err)
    quickTeacherErrorMsg.value = err?.message || 'Terjadi kesalahan saat memproses akun guru dan kode kelas.'
  } finally {
    isQuickTeacherSubmitting.value = false
  }
}

const confirmDeleteUser = (user: UserItem) => {
  deleteErrorMsg.value = ''
  userToDelete.value = user
  isDeleteModalOpen.value = true
}

const executeDeleteUser = async () => {
  const target = userToDelete.value
  if (!target) return

  const targetId = target.id
  const targetEmail = target.email
  deleteErrorMsg.value = ''
  isDeleting.value = true

  try {
    if (!isMockMode() && target.isPersisted === true) {
      await api.delete(`users/${targetId}`)
    }

    users.value = users.value.filter(u => String(u.id) !== String(targetId))
    saveUsersCache()

    try {
      const raw = localStorage.getItem('tanggap_user_accounts')
      if (raw) {
        const list = JSON.parse(raw)
        const updated = list.filter((u: any) => u.email !== targetEmail)
        localStorage.setItem('tanggap_user_accounts', JSON.stringify(updated))
      }
    } catch {}

    isDeleteModalOpen.value = false
    if (selectedUser.value && String(selectedUser.value.id) === String(targetId)) {
      isDetailModalOpen.value = false
    }
  } catch (err) {
    // Baris tetap ada jika server menolak/gagal menghapus.
    deleteErrorMsg.value = getErrorMessage(err, 'Gagal menghapus pengguna. Data tidak dihapus.')
  } finally {
    isDeleting.value = false
  }
}
</script>

