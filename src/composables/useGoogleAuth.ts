import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '../services/authService'

const GOOGLE_CLIENT_ID =
  (import.meta as any).env?.VITE_GOOGLE_CLIENT_ID ||
  '354097984425-4gbg3j9e2jes4cl3cs39dr98kap2huqc.apps.googleusercontent.com'

export function getRedirectPathByRole(role?: string): string {
  const r = String(role || '').toLowerCase()
  if (r.includes('admin')) return '/dashboard_admin'
  if (r.includes('guru') || r.includes('teacher') || r.includes('sekolah')) return '/dashboard_guru'
  return '/dashboard'
}

function loadGoogleScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window !== 'undefined' && (window as any).google?.accounts) {
      resolve()
      return
    }
    const existingScript = document.getElementById('google-jssdk')
    if (existingScript) {
      existingScript.addEventListener('load', () => resolve())
      existingScript.addEventListener('error', () => reject(new Error('Gagal memuat Google Sign-In SDK')))
      return
    }
    const script = document.createElement('script')
    script.id = 'google-jssdk'
    script.src = 'https://accounts.google.com/gsi/client'
    script.async = true
    script.defer = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Gagal memuat Google Sign-In SDK'))
    document.head.appendChild(script)
  })
}

export function useGoogleAuth() {
  const router = useRouter()
  const isGoogleLoading = ref(false)

  const initGoogleOneTap = (onError: (msg: string) => void) => {
    loadGoogleScript()
      .then(() => {
        const google = (window as any).google
        if (google?.accounts?.id) {
          google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            callback: async (response: any) => {
              if (response?.credential) {
                isGoogleLoading.value = true
                try {
                  const res = await authService.loginWithGoogle({
                    credential: response.credential,
                  })
                  const userRole = res.user?.role || 'Siswa'
                  router.push(getRedirectPathByRole(userRole))
                } catch (err: any) {
                  console.error('One Tap error:', err)
                  onError(err?.message || 'Login dengan Google gagal di server.')
                } finally {
                  isGoogleLoading.value = false
                }
              }
            },
          })
          google.accounts.id.prompt()
        }
      })
      .catch(() => {
        // Silent catch; retried when button is clicked
      })
  }

  const triggerGoogleOAuth = async (onError: (msg: string) => void) => {
    onError('')
    isGoogleLoading.value = true

    try {
      await loadGoogleScript()
      const google = (window as any).google

      if (!google?.accounts?.oauth2) {
        throw new Error('Layanan Google Sign-In belum siap. Silakan muat ulang halaman.')
      }

      const tokenClient = google.accounts.oauth2.initTokenClient({
        client_id: GOOGLE_CLIENT_ID,
        scope: 'email profile openid',
        prompt: 'select_account',
        callback: async (tokenResponse: any) => {
          if (tokenResponse.error) {
            isGoogleLoading.value = false
            if (tokenResponse.error === 'access_denied') {
              return
            }
            onError('Gagal autentikasi Google: ' + tokenResponse.error)
            return
          }

          try {
            const res = await authService.loginWithGoogle({
              access_token: tokenResponse.access_token,
            })
            const userRole = res.user?.role || 'Siswa'
            router.push(getRedirectPathByRole(userRole))
          } catch (loginErr: any) {
            console.error('Google backend auth error:', loginErr)
            onError(loginErr?.message || 'Login dengan Google gagal di server.')
          } finally {
            isGoogleLoading.value = false
          }
        },
        error_callback: (err: any) => {
          isGoogleLoading.value = false
          if (err?.type === 'popup_closed' || err?.type === 'user_cancel') {
            return
          }
          if (err?.type === 'popup_blocked_by_browser') {
            onError('Jendela login Google diblokir peramban. Silakan izinkan pop-up di browser Anda.')
            return
          }
          console.warn('Google popup notice:', err)
        },
      })

      tokenClient.requestAccessToken({ prompt: 'select_account' })
    } catch (err: any) {
      isGoogleLoading.value = false
      console.error('Google Sign-in exception:', err)
      onError(err?.message || 'Gagal memulai login dengan Google.')
    }
  }

  return {
    isGoogleLoading,
    getRedirectPathByRole,
    initGoogleOneTap,
    triggerGoogleOAuth,
  }
}
