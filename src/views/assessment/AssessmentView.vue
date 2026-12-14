<template>
  <div>
    <DashboardLayout v-if="!hasSchoolCode">
      <div class="space-y-5 sm:space-y-6 select-none">

        <div class="bg-white rounded-3xl p-6 sm:p-8 md:px-10 md:py-8 border border-slate-200/80 shadow-xs">
          <div class="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-8">
            <div class="w-full md:w-7/12 text-center md:text-left space-y-3">
              <h1 class="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#1C368D] leading-tight">
                Pengukuran Skill Resolusi Konflik
              </h1>

              <div class="flex justify-center md:hidden py-1">
                <svg class="w-48 h-auto select-none" viewBox="0 0 320 260" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="160" cy="130" r="110" fill="#EFF6FF" />
                  <path d="M62 175C58 142 78 118 104 126C95 152 78 170 62 175Z" fill="#93C5FD" opacity="0.65" />
                  <path d="M48 140C52 110 74 94 94 106C82 128 65 136 48 140Z" fill="#60A5FA" opacity="0.55" />
                  <path d="M258 175C262 142 242 118 216 126C225 152 242 170 258 175Z" fill="#93C5FD" opacity="0.65" />
                  <path d="M272 140C268 110 246 94 226 106C238 128 255 136 272 140Z" fill="#60A5FA" opacity="0.55" />
                  <rect x="98" y="42" width="124" height="172" rx="14" fill="#FFFFFF" stroke="#93C5FD" stroke-width="3" />
                  <rect x="130" y="30" width="60" height="22" rx="6" fill="#60A5FA" />
                  <circle cx="160" cy="37" r="3" fill="#FFFFFF" />
                  <path d="M114 78L119 83L127 74" stroke="#1E40AF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
                  <rect x="136" y="75" width="68" height="7" rx="3.5" fill="#93C5FD" />
                  <path d="M114 106L119 111L127 102" stroke="#1E40AF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
                  <rect x="136" y="103" width="68" height="7" rx="3.5" fill="#93C5FD" />
                  <path d="M114 134L119 139L127 130" stroke="#1E40AF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
                  <rect x="136" y="131" width="52" height="7" rx="3.5" fill="#93C5FD" />
                  <path d="M114 162L119 167L127 158" stroke="#1E40AF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
                  <rect x="136" y="159" width="44" height="7" rx="3.5" fill="#93C5FD" />
                  <circle cx="222" cy="176" r="38" fill="#1E40AF" />
                  <circle cx="222" cy="176" r="42" stroke="#FFFFFF" stroke-width="4" />
                  <rect x="207" y="172" width="30" height="24" rx="5" fill="#FFFFFF" />
                  <path d="M213 172V164C213 159.029 217.029 155 222 155C226.971 155 231 159.029 231 164V172" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />
                  <circle cx="222" cy="182" r="2.5" fill="#1E40AF" />
                  <rect x="220.8" y="183" width="2.4" height="6" rx="1.2" fill="#1E40AF" />
                </svg>
              </div>

              <p class="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl mx-auto md:mx-0">
                Melalui pengukuran keterampilan resolusi konflik, melalui evaluasi diri dan kelompok untuk memantau efektivitas program.
              </p>
            </div>

            <div class="hidden md:flex md:w-5/12 justify-end items-center">
              <svg class="w-56 lg:w-64 h-auto select-none" viewBox="0 0 320 260" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="160" cy="130" r="110" fill="#EFF6FF" />
                <path d="M62 175C58 142 78 118 104 126C95 152 78 170 62 175Z" fill="#93C5FD" opacity="0.65" />
                <path d="M48 140C52 110 74 94 94 106C82 128 65 136 48 140Z" fill="#60A5FA" opacity="0.55" />
                <path d="M258 175C262 142 242 118 216 126C225 152 242 170 258 175Z" fill="#93C5FD" opacity="0.65" />
                <path d="M272 140C268 110 246 94 226 106C238 128 255 136 272 140Z" fill="#60A5FA" opacity="0.55" />
                <rect x="98" y="42" width="124" height="172" rx="14" fill="#FFFFFF" stroke="#93C5FD" stroke-width="3" />
                <rect x="130" y="30" width="60" height="22" rx="6" fill="#60A5FA" />
                <circle cx="160" cy="37" r="3" fill="#FFFFFF" />
                <path d="M114 78L119 83L127 74" stroke="#1E40AF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
                <rect x="136" y="75" width="68" height="7" rx="3.5" fill="#93C5FD" />
                <path d="M114 106L119 111L127 102" stroke="#1E40AF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
                <rect x="136" y="103" width="68" height="7" rx="3.5" fill="#93C5FD" />
                <path d="M114 134L119 139L127 130" stroke="#1E40AF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
                <rect x="136" y="131" width="52" height="7" rx="3.5" fill="#93C5FD" />
                <path d="M114 162L119 167L127 158" stroke="#1E40AF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
                <rect x="136" y="159" width="44" height="7" rx="3.5" fill="#93C5FD" />
                <circle cx="222" cy="176" r="38" fill="#1E40AF" />
                <circle cx="222" cy="176" r="42" stroke="#FFFFFF" stroke-width="4" />
                <rect x="207" y="172" width="30" height="24" rx="5" fill="#FFFFFF" />
                <path d="M213 172V164C213 159.029 217.029 155 222 155C226.971 155 231 159.029 231 164V172" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />
                <circle cx="222" cy="182" r="2.5" fill="#1E40AF" />
                <rect x="220.8" y="183" width="2.4" height="6" rx="1.2" fill="#1E40AF" />
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/80 shadow-xs space-y-7 sm:space-y-8">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">

            <div class="md:col-span-7 flex items-start gap-4 sm:gap-5">
              <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#EEF4FF] text-[#1E40AF] flex items-center justify-center shrink-0">
                <svg class="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path fill-rule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z" clip-rule="evenodd" />
                </svg>
              </div>

              <div class="space-y-2.5 flex-1">
                <h2 class="text-base sm:text-lg font-extrabold text-[#1C368D]">
                  Assessment Belum Dapat Diakses
                </h2>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-md">
                  Untuk mengikuti assessment, kamu perlu bergabung ke kelas terlebih dahulu. Masukkan kode kelas yang diberikan oleh guru atau sekolahmu.
                </p>
                <div class="pt-1.5">
                  <router-link
                    to="/dashboard"
                    class="inline-flex items-center gap-2 bg-[#1E40AF] hover:bg-blue-800 active:scale-95 text-white font-bold px-6 py-3 rounded-xl shadow-sm transition-all text-xs sm:text-sm"
                  >
                    <span>Gabung kelas</span>
                    <span>→</span>
                  </router-link>
                </div>
              </div>
            </div>

            <div class="md:col-span-5 border-t border-slate-200/80 pt-6 md:pt-0 md:border-t-0 md:border-l md:pl-8 space-y-4">
              <h3 class="text-sm sm:text-base font-extrabold text-[#1C368D]">
                Kenapa perlu bergabung kelas?
              </h3>

              <div class="space-y-3.5">
                <div class="flex items-center gap-3.5">
                  <div class="w-9 h-9 rounded-full bg-[#EEF4FF] text-[#1E40AF] flex items-center justify-center shrink-0">
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.375 2.25c-1.035 0-1.875.84-1.875 1.875v15.75c0 1.035.84 1.875 1.875 1.875h.75c1.035 0 1.875-.84 1.875-1.875V4.125c0-1.036-.84-1.875-1.875-1.875h-.75zM9.75 8.625c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-.75a1.875 1.875 0 01-1.875-1.875V8.625zM3 13.125c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v6.75c0 1.035-.84 1.875-1.875 1.875h-.75A1.875 1.875 0 013 19.875v-6.75z" />
                    </svg>
                  </div>
                  <span class="text-xs sm:text-sm text-slate-600 font-medium leading-snug">
                    Mengakses semua fitur pembelajaran.
                  </span>
                </div>

                <div class="flex items-center gap-3.5">
                  <div class="w-9 h-9 rounded-full bg-[#EEF4FF] text-[#1E40AF] flex items-center justify-center shrink-0">
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M4.5 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM14.25 8.625a3.375 3.375 0 116.75 0 3.375 3.375 0 01-6.75 0zM1.5 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM17.25 19.128l-.001.144a2.25 2.25 0 01-.233.96 10.088 10.088 0 005.06-1.01.75.75 0 00.42-.643 4.875 4.875 0 00-6.957-4.611 8.586 8.586 0 011.71 5.157v.003z" />
                    </svg>
                  </div>
                  <span class="text-xs sm:text-sm text-slate-600 font-medium leading-snug">
                    Mendapatkan pendampingan dari guru.
                  </span>
                </div>

                <div class="flex items-center gap-3.5">
                  <div class="w-9 h-9 rounded-full bg-[#EEF4FF] text-[#1E40AF] flex items-center justify-center shrink-0">
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path fill-rule="evenodd" d="M12.516 2.17a.75.75 0 00-1.032 0 11.209 11.209 0 01-7.877 3.08.75.75 0 00-.722.515A12.74 12.74 0 002.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 00.374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 00-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08zm3.094 8.016a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clip-rule="evenodd" />
                    </svg>
                  </div>
                  <span class="text-xs sm:text-sm text-slate-600 font-medium leading-snug">
                    Data perkembanganmu lebih terpantau.
                  </span>
                </div>
              </div>
            </div>

          </div>

          <div class="bg-[#F0F5FF] rounded-2xl p-4 sm:p-5 border border-blue-100/80 flex items-center gap-3.5 sm:gap-4">
            <div class="w-9 h-9 rounded-full bg-white text-[#1E40AF] border border-blue-200/70 flex items-center justify-center shrink-0 shadow-2xs">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 01.67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 11-.671-1.34l.041-.022zM12 9a.75.75 0 100-1.5.75.75 0 000 1.5z" clip-rule="evenodd" />
              </svg>
            </div>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Assessment hanya dapat diakses oleh siswa yang sudah bergabung dalam kelas. Jika kamu sudah memiliki kode kelas, pastikan kode tersebut benar dan aktif.
            </p>
          </div>
        </div>

      </div>
    </DashboardLayout>

    <!-- STATE 1 to 3: Sudah Masuk Kode (Assessment Intro, Quiz, Result) -->
    <template v-else>
      <!-- STEP 1: Assessment Intro / Landing (Matching New UI) -->
      <DashboardLayout v-if="currentStep === 'intro'">
        <!-- HERO / TOP CARD: Assessment Skill Resolusi Konflik -->
        <div class="bg-white rounded-3xl md:rounded-[36px] p-6 sm:p-8 md:p-12 border border-slate-200/80 shadow-xs">
          <div class="flex flex-col-reverse lg:flex-row items-center justify-between gap-8 lg:gap-12">
            <!-- Left Side: Title, Subtitle, CTA Button -->
            <div class="w-full lg:w-7/12 text-center lg:text-left flex flex-col items-center lg:items-start">
              <h1 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1E40AF] leading-tight mb-4">
                Assessment Skill Resolusi Konflik
              </h1>
              <p class="text-slate-600 text-sm sm:text-base md:text-[17px] leading-relaxed mb-8 max-w-xl">
                Melalui pengukuran keterampilan resolusi konflik , melalui evaluasi diri, dan kelompok untuk memantau efektivitas program.
              </p>
              <button
                @click="startAssessment()"
                type="button"
                class="bg-[#1E40AF] hover:bg-blue-800 text-white font-bold px-8 py-3.5 rounded-xl shadow-md transition-all active:scale-95 inline-flex items-center gap-2 cursor-pointer focus:outline-none text-sm sm:text-base"
              >
                <span>Mulai Assessment</span>
                <span class="text-lg">→</span>
              </button>
            </div>

            <!-- Right Side: Clipboard Checklist Illustration with Leaves and Sparkles -->
            <div class="w-full lg:w-5/12 flex justify-center items-center relative py-2">
              <svg class="w-64 sm:w-72 md:w-80 h-auto select-none" viewBox="0 0 360 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                <!-- Background Glow / Circle -->
                <circle cx="180" cy="160" r="140" fill="#F0F7FF" />
                
                <!-- Leaves Left & Right -->
                <path d="M70 210C65 170 90 140 120 150C110 180 90 205 70 210Z" fill="#7DD3FC" opacity="0.6"/>
                <path d="M55 170C60 135 85 115 110 130C95 155 75 165 55 170Z" fill="#38BDF8" opacity="0.5"/>
                <path d="M290 210C295 170 270 140 240 150C250 180 270 205 290 210Z" fill="#7DD3FC" opacity="0.6"/>
                <path d="M305 170C300 135 275 115 250 130C265 155 285 165 305 170Z" fill="#38BDF8" opacity="0.5"/>

                <!-- Blue Backing Folder (Dark Blue Layer) -->
                <rect x="185" y="65" width="125" height="195" rx="14" transform="rotate(7 185 65)" fill="#1E40AF" opacity="0.95" />

                <!-- Main White Clipboard Sheet -->
                <rect x="110" y="60" width="145" height="205" rx="12" fill="#FFFFFF" stroke="#93C5FD" stroke-width="3" />

                <!-- Top Clipboard Clamp Header -->
                <rect x="145" y="46" width="75" height="28" rx="7" fill="#0284C7" />
                <path d="M172 40C172 36 175 33 182.5 33C190 33 193 36 193 40" stroke="#0284C7" stroke-width="4" stroke-linecap="round" fill="none" />
                <circle cx="182.5" cy="54" r="4" fill="#FFFFFF" />

                <!-- 4 Checklist Items -->
                <!-- Item 1 -->
                <rect x="126" y="96" width="16" height="16" rx="4" fill="#0284C7" />
                <path d="M129.5 104L133.5 108L139 101" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                <rect x="150" y="100" width="80" height="7" rx="3.5" fill="#93C5FD" />

                <!-- Item 2 -->
                <rect x="126" y="126" width="16" height="16" rx="4" fill="#0284C7" />
                <path d="M129.5 134L133.5 138L139 131" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                <rect x="150" y="130" width="85" height="7" rx="3.5" fill="#93C5FD" />

                <!-- Item 3 -->
                <rect x="126" y="156" width="16" height="16" rx="4" fill="#0284C7" />
                <path d="M129.5 164L133.5 168L139 161" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                <rect x="150" y="160" width="70" height="7" rx="3.5" fill="#93C5FD" />

                <!-- Item 4 -->
                <rect x="126" y="186" width="16" height="16" rx="4" fill="#0284C7" />
                <path d="M129.5 194L133.5 198L139 191" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                <rect x="150" y="190" width="82" height="7" rx="3.5" fill="#93C5FD" />

                <!-- Bottom Right Watermark Seal -->
                <circle cx="225" cy="235" r="13" fill="#BAE6FD" opacity="0.6" />

                <!-- Decorative floating particles -->
                <!-- Yellow Sparkle Top-Left -->
                <path d="M85 95Q85 103 77 103Q85 103 85 111Q85 103 93 103Q85 103 85 95Z" fill="#FBBF24" />
                <!-- Small Blue Sparkle / Circle -->
                <circle cx="95" cy="115" r="3" fill="#38BDF8" />
                <circle cx="120" cy="118" r="7" fill="#C7D2FE" opacity="0.7" />
                <circle cx="112" cy="132" r="4.5" fill="#1E40AF" />
                <circle cx="280" cy="85" r="4" fill="#38BDF8" opacity="0.8" />
              </svg>
            </div>
          </div>
        </div>

        <!-- SECTION 2: Pre-test & Post-test -->
        <div class="mt-10 md:mt-12">
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6">
            Pre-test & Post-test
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Card 1: Pre-test -->
            <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs flex flex-col justify-between hover:shadow-md transition-all">
              <div class="flex items-start gap-4 sm:gap-5 mb-6">
                <!-- Icon Pre-test: Clipboard with question mark -->
                <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-blue-100 flex items-center justify-center shrink-0 text-[#1E40AF] shadow-xs">
                  <svg class="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="8" y="7" width="20" height="24" rx="4" fill="#FFFFFF" stroke="#1E40AF" stroke-width="2.2" />
                    <rect x="13" y="4" width="10" height="5" rx="2" fill="#1E40AF" />
                    <circle cx="18" cy="17" r="4.5" stroke="#1E40AF" stroke-width="1.8" fill="none" />
                    <text x="18" y="19.5" text-anchor="middle" font-size="6" font-weight="bold" fill="#1E40AF">?</text>
                    <rect x="11" y="24" width="3" height="3" rx="0.5" fill="#1E40AF" />
                    <rect x="16" y="25" width="9" height="1.5" rx="0.75" fill="#93C5FD" />
                  </svg>
                </div>

                <div>
                  <h3 class="text-xl sm:text-2xl font-bold text-[#1E40AF] mb-1.5">
                    Pre-test
                  </h3>
                  <p class="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    Ukur sejauh mana pemahaman awalmu sebelum mulai mempelajari materi baru!
                  </p>
                </div>
              </div>

              <div class="flex flex-wrap items-center gap-3">
                <button
                  @click="startTest('pretest')"
                  type="button"
                  class="bg-[#1E40AF] hover:bg-blue-800 text-white font-bold px-6 sm:px-7 py-2.5 sm:py-3 rounded-xl shadow-xs transition-all active:scale-95 inline-flex items-center gap-2 text-sm sm:text-base cursor-pointer"
                >
                  <span>{{ testStatus.pretest ? 'Kerjakan Ulang Pre-test' : 'Mulai Pre-test' }}</span>
                  <span>→</span>
                </button>
                <span
                  v-if="testStatus.pretest"
                  class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200"
                >
                  ✓ Sudah Dikerjakan
                </span>
              </div>
            </div>

            <!-- Card 2: Post-test -->
            <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs flex flex-col justify-between hover:shadow-md transition-all">
              <div class="flex items-start gap-4 sm:gap-5 mb-6">
                <!-- Icon Post-test: Clipboard with star -->
                <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-blue-100 flex items-center justify-center shrink-0 text-[#1E40AF] shadow-xs">
                  <svg class="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="8" y="7" width="20" height="24" rx="4" fill="#FFFFFF" stroke="#1E40AF" stroke-width="2.2" />
                    <rect x="13" y="4" width="10" height="5" rx="2" fill="#1E40AF" />
                    <path d="M18 13L19.2 15.8L22 16.1L19.8 18L20.5 21L18 19.4L15.5 21L16.2 18L14 16.1L16.8 15.8L18 13Z" fill="#1E40AF" />
                    <rect x="11" y="24" width="3" height="3" rx="0.5" fill="#1E40AF" />
                    <rect x="16" y="25" width="9" height="1.5" rx="0.75" fill="#93C5FD" />
                  </svg>
                </div>

                <div>
                  <h3 class="text-xl sm:text-2xl font-bold text-[#1E40AF] mb-1.5">
                    Post-test
                  </h3>
                  <p class="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    Ukur peningkatan pemahaman dan keterampilanmu setelah mempelajari materi!
                  </p>
                </div>
              </div>

              <div class="flex flex-wrap items-center gap-3">
                <button
                  @click="startTest('posttest')"
                  type="button"
                  class="bg-[#1E40AF] hover:bg-blue-800 text-white font-bold px-6 sm:px-7 py-2.5 sm:py-3 rounded-xl shadow-xs transition-all active:scale-95 inline-flex items-center gap-2 text-sm sm:text-base cursor-pointer"
                >
                  <span>{{ testStatus.posttest ? 'Kerjakan Ulang Post-test' : 'Mulai Post-test' }}</span>
                  <span>→</span>
                </button>
                <span
                  v-if="testStatus.posttest"
                  class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200"
                >
                  ✓ Sudah Dikerjakan
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- SECTION 3: Apa yang akan kamu dapatkan? -->
        <div class="mt-10 md:mt-12">
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6">
            Apa yang akan kamu dapatkan?
          </h2>

          <!-- 4 Cards Grid (2x2 on mobile, 4 columns on desktop) -->
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <!-- Card 1: Meningkatkan kesadaran diri -->
            <div class="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-xs flex flex-col items-center text-center justify-center hover:shadow-md transition-all min-h-[190px]">
              <div class="w-14 h-14 bg-[#1E40AF] rounded-2xl flex items-center justify-center text-white mb-4 shadow-sm">
                <!-- User Avatars Icon -->
                <svg class="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
              <p class="font-bold text-[#1E40AF] text-xs sm:text-sm md:text-base leading-snug">
                Meningkatkan kesadaran diri
              </p>
            </div>

            <!-- Card 2: Membangun keterampilan sosial -->
            <div class="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-xs flex flex-col items-center text-center justify-center hover:shadow-md transition-all min-h-[190px]">
              <div class="w-14 h-14 bg-[#1E40AF] rounded-2xl flex items-center justify-center text-white mb-4 shadow-sm">
                <!-- Hammer & Wrench Icon -->
                <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
                </svg>
              </div>
              <p class="font-bold text-[#1E40AF] text-xs sm:text-sm md:text-base leading-snug">
                Membangun keterampilan sosial
              </p>
            </div>

            <!-- Card 3: Mendukung lingkungan sekolah yang lebih baik -->
            <div class="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-xs flex flex-col items-center text-center justify-center hover:shadow-md transition-all min-h-[190px]">
              <div class="w-14 h-14 bg-[#1E40AF] rounded-2xl flex items-center justify-center text-white mb-4 shadow-sm">
                <!-- Group of people Icon -->
                <svg class="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
                </svg>
              </div>
              <p class="font-bold text-[#1E40AF] text-xs sm:text-sm md:text-base leading-snug">
                Mendukung lingkungan sekolah yang lebih baik
              </p>
            </div>

            <!-- Card 4: Membantu kamu menghadapi konflik dengan lebih bijak -->
            <div class="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-xs flex flex-col items-center text-center justify-center hover:shadow-md transition-all min-h-[190px]">
              <div class="w-14 h-14 bg-[#1E40AF] rounded-2xl flex items-center justify-center text-white mb-4 shadow-sm">
                <!-- Lightbulb Icon -->
                <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <p class="font-bold text-[#1E40AF] text-xs sm:text-sm md:text-base leading-snug">
                Membantu kamu menghadapi konflik dengan lebih bijak
              </p>
            </div>
          </div>
        </div>
      </DashboardLayout>

      <!-- STEP 2: Interactive Questionnaire -->
      <AssessmentQuiz
        v-else-if="currentStep === 'quiz'"
        :category="activeCategory"
        @back="handleQuizBack"
        @complete="onQuizComplete"
      />

      <!-- STEP 3A: Assessment Result (Radar Chart) -->
      <AssessmentResult
        v-else-if="currentStep === 'result' && activeCategory === 'assessment' && calculatedResult"
        :result-data="calculatedResult"
        @back="handleResultBack"
      />

      <!-- STEP 3B: Pre-test / Post-test Result (5 Gaya Konflik) -->
      <div
        v-else-if="currentStep === 'result' && conflictStyleResult"
        class="min-h-screen bg-[#FAF9FF] font-sans text-slate-800 antialiased py-6 sm:py-10 md:py-12 px-4 sm:px-6 lg:px-8"
      >
        <div class="max-w-3xl mx-auto">
          <div class="mb-6">
            <button
              @click="handleResultBack"
              type="button"
              class="inline-flex items-center gap-2 text-slate-700 hover:text-[#1E40AF] font-medium text-base transition-colors cursor-pointer group focus:outline-none"
            >
              <span class="transform transition-transform group-hover:-translate-x-1 duration-200">←</span>
              <span>Kembali ke Halaman Assessment</span>
            </button>
          </div>

          <div class="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xs space-y-6">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <span class="px-3.5 py-1 rounded-full text-xs font-bold bg-[#EEF4FF] text-[#1E40AF] border border-blue-200/70">
                Hasil {{ activeCategory === 'pretest' ? 'Pre-test' : 'Post-test' }}
              </span>
              <span class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                ✓ Tersimpan
              </span>
            </div>

            <div>
              <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
                {{ conflictStyleResult.dominantStyle }}
              </h1>
              <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
                Berikut ringkasan profil gaya konflik berdasarkan jawaban {{ activeCategory === 'pretest' ? 'Pre-test' : 'Post-test' }} Anda.
              </p>
            </div>

            <div class="space-y-4 pt-2">
              <div
                v-for="item in conflictStyleBars"
                :key="item.key"
                class="space-y-1.5"
              >
                <div class="flex items-center justify-between text-xs sm:text-sm font-bold">
                  <span class="text-slate-800">{{ item.title }} <span class="font-medium text-slate-500">({{ item.label }})</span></span>
                  <span class="text-[#1E40AF]">{{ item.score }}%</span>
                </div>
                <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    class="h-full bg-[#1E40AF] rounded-full transition-all duration-500"
                    :style="{ width: `${item.score}%` }"
                  ></div>
                </div>
              </div>
            </div>

            <div class="pt-4 flex justify-end">
              <button
                @click="handleResultBack"
                type="button"
                class="px-6 py-3 rounded-xl bg-[#1E40AF] hover:bg-blue-800 text-white font-bold text-sm sm:text-base transition-all cursor-pointer active:scale-95"
              >
                Selesai & Kembali
              </button>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import DashboardLayout from '../../components/layouts/DashboardLayout.vue'
import AssessmentQuiz from '../../components/assessment/AssessmentQuiz.vue'
import AssessmentResult, { type PersonaResultData } from '../../components/assessment/AssessmentResult.vue'
import {
  assessmentService,
  type AssessmentCategory,
  type AssessmentQuestionItem,
  type AssessmentStatusResponse,
} from '../../services/assessmentService'

const router = useRouter()
const route = useRoute()
const currentStep = ref<'intro' | 'quiz' | 'result'>('intro')
const activeCategory = ref<AssessmentCategory>('assessment')
const progressPercent = ref(0)
const calculatedResult = ref<PersonaResultData | null>(null)
const conflictStyleResult = ref<{
  dominantStyle: string
  styleScores: Record<string, number>
} | null>(null)
const testStatus = ref<AssessmentStatusResponse>({
  assessment: null,
  pretest: null,
  posttest: null,
})
const hasSchoolCode = ref(false)

const conflictStyleMeta: Array<{ key: string; title: string; label: string }> = [
  { key: 'collaborating', title: 'Collaborating', label: 'Kolaborasi' },
  { key: 'compromising', title: 'Compromising', label: 'Kompromi' },
  { key: 'accommodating', title: 'Accommodating', label: 'Mengakomodasi' },
  { key: 'competitive', title: 'Competitive', label: 'Kompetitif' },
  { key: 'avoiding', title: 'Avoiding', label: 'Menghindar' },
]

const conflictStyleBars = computed(() => {
  const scores = conflictStyleResult.value?.styleScores || {}
  return conflictStyleMeta
    .map(meta => ({
      ...meta,
      score: Math.round(scores[meta.key] ?? 60),
    }))
    .sort((a, b) => b.score - a.score)
})

const loadTestStatus = async () => {
  try {
    testStatus.value = await assessmentService.getStatus()
  } catch {
    // Abaikan jika belum login atau offline
  }
}

const checkSchoolStatus = () => {
  if (route.query.status === 'locked') {
    hasSchoolCode.value = false
    return
  }
  if (route.query.status === 'unlocked') {
    hasSchoolCode.value = true
    return
  }

  const saved = localStorage.getItem('tanggap_school_code')
  hasSchoolCode.value = Boolean(saved && saved.trim().length >= 3)
}

// Sinkronkan step dengan query URL agar tombol Back browser & tombol Kembali selalu akurat
watch(
  () => [route.query.step, route.query.category],
  ([step, cat]) => {
    if (cat === 'pretest' || cat === 'posttest' || cat === 'assessment') {
      activeCategory.value = cat
    }
    if (step === 'quiz') {
      currentStep.value = 'quiz'
    } else if (step === 'result' && (calculatedResult.value || conflictStyleResult.value)) {
      currentStep.value = 'result'
    } else {
      currentStep.value = 'intro'
    }
  },
  { immediate: true }
)

watch(
  () => route.query.status,
  () => {
    checkSchoolStatus()
  }
)

onMounted(() => {
  checkSchoolStatus()
  loadTestStatus()
  window.addEventListener('storage', checkSchoolStatus)
})

onUnmounted(() => {
  window.removeEventListener('storage', checkSchoolStatus)
})

const startTest = (category: AssessmentCategory) => {
  activeCategory.value = category
  currentStep.value = 'quiz'
  router.push({
    path: '/assessment',
    query: { ...route.query, step: 'quiz', category }
  })
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const startAssessment = () => startTest('assessment')

// Kembali dari Quiz ke Halaman Awal Assessment
const handleQuizBack = () => {
  currentStep.value = 'intro'
  const newQuery = { ...route.query }
  delete newQuery.step
  delete newQuery.category
  router.push({
    path: '/assessment',
    query: newQuery
  })
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// Kembali dari Hasil Assessment ke Halaman Awal Assessment
const handleResultBack = () => {
  currentStep.value = 'intro'
  const newQuery = { ...route.query }
  delete newQuery.step
  delete newQuery.category
  router.push({
    path: '/assessment',
    query: newQuery
  })
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const computeLocalConflictStyles = (
  answers: Record<number, number>,
  questions: AssessmentQuestionItem[],
  scaleMax: number
) => {
  const buckets: Record<string, { total: number; count: number }> = {
    competitive: { total: 0, count: 0 },
    avoiding: { total: 0, count: 0 },
    accommodating: { total: 0, count: 0 },
    compromising: { total: 0, count: 0 },
    collaborating: { total: 0, count: 0 },
  }
  const midpoint = (scaleMax + 1) / 2
  const divisor = Math.max(1, scaleMax - 1)

  for (const q of questions) {
    const dim = q.dimension.toLowerCase()
    if (buckets[dim]) {
      buckets[dim].total += answers[q.id] ?? midpoint
      buckets[dim].count += 1
    }
  }

  const scores: Record<string, number> = {}
  for (const [key, b] of Object.entries(buckets)) {
    if (b.count === 0) {
      scores[key] = 60
    } else {
      const mean = b.total / b.count
      scores[key] = Math.round(((mean - 1) / divisor) * 80 + 20)
    }
  }

  const top = Object.entries(scores).sort((a, b) => b[1] - a[1])[0]?.[0] || 'collaborating'
  const topTitle = conflictStyleMeta.find(m => m.key === top)?.title || 'Collaborating'
  return {
    dominantStyle: `Dominan ${topTitle}`,
    styleScores: scores,
  }
}

const personaDefinitions: Record<string, {
  type: string
  title: string
  tagline: string
  description: string
  bgBadgeColor: string
}> = {
  mentor: {
    type: 'mentor',
    title: 'Mentor',
    tagline: 'Berperan sebagai pendamping yang fokus pada motivasi dan keseimbangan emosi.',
    description: 'Memiliki kecenderungan kuat pada peran pendampingan, perhatian terhadap kondisi emosional, serta penyesuaian materi dengan lingkungan sekitar.',
    bgBadgeColor: 'bg-blue-50 text-blue-700',
  },
  energizer: {
    type: 'energizer',
    title: 'Energizer',
    tagline: 'Menghidupkan interaksi sosial, antusiasme, dan semangat belajar.',
    description: 'Berorientasi pada keaktifan interaksi, membangun antusiasme bersama, serta mendorong perubahan perilaku sosial ke arah positif.',
    bgBadgeColor: 'bg-amber-50 text-amber-600',
  },
  pragmatist: {
    type: 'pragmatist',
    title: 'Pragmatist',
    tagline: 'Mengutamakan kesederhanaan, efektivitas praktis, dan sarana yang tersedia.',
    description: 'Cenderung memilih langkah yang sederhana, realistis, dan memaksimalkan sarana yang ada tanpa bergantung pada hal yang rumit.',
    bgBadgeColor: 'bg-emerald-50 text-emerald-700',
  },
  innovator: {
    type: 'innovator',
    title: 'Innovator',
    tagline: 'Terbuka pada teknologi digital, penalaran logis, dan visual modern.',
    description: 'Mengutamakan alur terstruktur, penguasaan teknologi digital visual, serta multimedia interaktif untuk hasil yang terukur.',
    bgBadgeColor: 'bg-indigo-50 text-indigo-700',
  },
  conformist: {
    type: 'conformist',
    title: 'Conformist',
    tagline: 'Konsisten mengikuti aturan baku, keteraturan, dan standar formal.',
    description: 'Menekankan ketepatan prosedur, kepatuhan pada kurikulum atau aturan formal, serta perencanaan yang rapi dan konsisten.',
    bgBadgeColor: 'bg-slate-100 text-slate-700',
  },
}

const computeLocalFivePersonas = (
  answers: Record<number, number>,
  questions: AssessmentQuestionItem[],
  scaleMax: number
): PersonaResultData => {
  const buckets: Record<string, { total: number; count: number }> = {
    mentor: { total: 0, count: 0 },
    energizer: { total: 0, count: 0 },
    pragmatist: { total: 0, count: 0 },
    innovator: { total: 0, count: 0 },
    conformist: { total: 0, count: 0 },
  }
  const midpoint = (scaleMax + 1) / 2

  for (const q of questions) {
    const dim = q.dimension.toLowerCase()
    if (buckets[dim]) {
      buckets[dim].total += answers[q.id] ?? midpoint
      buckets[dim].count += 1
    }
  }

  const rawTotals: Record<string, number> = {}
  const maxScores: Record<string, number> = {}
  const scores: Record<string, number> = {}

  for (const [key, b] of Object.entries(buckets)) {
    const maxForPersona = b.count > 0 ? b.count * scaleMax : 7 * scaleMax
    const total = b.count > 0 ? Math.round(b.total * 10) / 10 : Math.round(7 * midpoint * 10) / 10
    rawTotals[key] = total
    maxScores[key] = maxForPersona
    scores[key] = Math.round((total / Math.max(1, maxForPersona)) * 100)
  }

  const sorted = Object.entries(rawTotals).sort((a, b) => b[1] - a[1])
  const top1 = sorted[0]?.[0] || 'mentor'
  const top2 = sorted[1]?.[0] || 'innovator'
  const p1 = personaDefinitions[top1]
  const p2 = personaDefinitions[top2]

  return {
    scores,
    rawTotals,
    maxScores,
    dominantTraits: [p1, p2],
    summaryTitle: `Persona Utama: ${p1.title}`,
    summaryParagraphs: [
      `Hasil identifikasi menunjukkan kecenderungan utama pada Persona ${p1.title} (${rawTotals[top1]}/${maxScores[top1]} poin), diikuti Persona Sekunder ${p2.title} (${rawTotals[top2]}/${maxScores[top2]} poin).`,
      `Kesimpulan Strategis: ${p1.description} Dukungan fitur yang sejalan dengan karakter ${p1.title} serta pendekatan ${p2.title} akan memaksimalkan efektivitas pembelajaran dan pendampingan.`,
    ],
  }
}

const onQuizComplete = async (payload: {
  answers: Record<number, number>
  category: AssessmentCategory
  scaleMax: number
  questions: AssessmentQuestionItem[]
}) => {
  activeCategory.value = payload.category
  progressPercent.value = 100

  if (payload.category === 'assessment') {
    calculatedResult.value = computeLocalFivePersonas(
      payload.answers,
      payload.questions,
      payload.scaleMax
    )
    conflictStyleResult.value = null
  } else {
    calculatedResult.value = null
    conflictStyleResult.value = computeLocalConflictStyles(
      payload.answers,
      payload.questions,
      payload.scaleMax
    )
  }

  currentStep.value = 'result'
  router.push({
    path: '/assessment',
    query: { ...route.query, step: 'result', category: payload.category }
  })
  window.scrollTo({ top: 0, behavior: 'smooth' })

  try {
    const schoolCode = localStorage.getItem('tanggap_school_code') || undefined
    let currentUserId: string | number | undefined = undefined
    try {
      const rawUser = localStorage.getItem('tanggap_user')
      if (rawUser) {
        const u = JSON.parse(rawUser)
        if (u.id) currentUserId = u.id
      }
    } catch {}

    const res = await assessmentService.submitAssessment({
      answers: payload.answers,
      category: payload.category,
      scaleMax: payload.scaleMax,
      schoolCode,
      userId: currentUserId,
    })

    if (payload.category === 'assessment' && res.details?.scores) {
      calculatedResult.value = {
        scores: res.details.scores,
        rawTotals: res.details.rawTotals,
        maxScores: res.details.maxScores,
        dominantTraits: res.details.dominantTraits || calculatedResult.value?.dominantTraits || [],
        summaryTitle: res.details.summaryTitle || res.dominantStyle || 'Hasil Assessment',
        summaryParagraphs: res.details.summaryParagraphs || calculatedResult.value?.summaryParagraphs || [],
      }
    } else if (payload.category !== 'assessment' && res.details?.styleScores) {
      conflictStyleResult.value = {
        dominantStyle: res.dominantStyle || conflictStyleResult.value?.dominantStyle || 'Selesai',
        styleScores: res.details.styleScores,
      }
    }
    loadTestStatus()
  } catch (err) {
    console.warn('Backend assessment submission fallback:', err)
  }
}
</script>
