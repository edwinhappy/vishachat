// Authentication Options Page

export default function Auth(): string {
    return `
    <div class="relative flex min-h-screen w-full flex-col overflow-hidden">
      <!-- Background Gradient Decoration -->
      <div class="absolute top-[-10%] left-[-10%] w-[50%] h-[40%] bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div class="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[80px] pointer-events-none"></div>

      <!-- Hero Section -->
      <div class="flex-1 flex flex-col items-center justify-center px-6 pt-8 pb-4 z-10">
        <!-- Hero Visual -->
        <div class="relative mb-10 group">
          <!-- Glow effect behind the image -->
          <div class="absolute -inset-4 bg-primary/20 rounded-full blur-2xl opacity-60 group-hover:opacity-80 transition-opacity duration-700 animate-pulse"></div>
          <!-- Main Image Container -->
          <div class="relative w-40 h-40 md:w-48 md:h-48 rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-surface-dark flex items-center justify-center">
            <div class="w-full h-full bg-gradient-to-br from-primary/20 to-accent-teal/20 flex items-center justify-center">
              <span class="material-symbols-outlined text-primary" style="font-size: 64px;">connect_without_contact</span>
            </div>
          </div>
          <!-- Floating Badge -->
          <div class="absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 bg-background-dark border border-primary/30 rounded-full shadow-lg whitespace-nowrap">
            <span class="material-symbols-outlined text-primary text-[16px]">verified_user</span>
            <span class="text-primary text-[10px] font-bold tracking-widest uppercase">Safe & Secure</span>
          </div>
        </div>

        <!-- Headlines -->
        <div class="text-center max-w-md mx-auto space-y-3">
          <h1 class="text-white text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1]">
            Meet New <br />
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-teal">People Instantly</span>
          </h1>
          <p class="text-gray-400 text-base md:text-lg font-medium leading-relaxed px-4">
            Join thousands of users online right now. <br class="hidden sm:block" />No account required to start matching.
          </p>
        </div>
      </div>

      <!-- Action Sheet / Buttons Section -->
      <div class="relative w-full z-20">
        <!-- Glassmorphism Container for Actions -->
        <div class="bg-surface-dark border-t border-white/5 rounded-t-[2rem] px-6 pt-8 pb-10 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.5)]">
          <div class="max-w-md mx-auto flex flex-col gap-4">
            
            <!-- Primary Action: Guest Mode -->
            <button onclick="navigateTo('/camera')" class="relative w-full group overflow-hidden rounded-xl bg-primary h-14 shadow-glow hover:shadow-glow-lg transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]">
              <div class="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
              <div class="relative flex items-center justify-center gap-2 h-full px-6">
                <span class="material-symbols-outlined text-background-dark font-bold">rocket_launch</span>
                <span class="text-background-dark text-lg font-bold tracking-tight">Continue as Guest</span>
              </div>
            </button>

            <!-- Divider -->
            <div class="flex items-center gap-4 py-1">
              <div class="h-px flex-1 bg-white/10"></div>
              <span class="text-xs font-semibold text-gray-500 uppercase tracking-wider">or sign in</span>
              <div class="h-px flex-1 bg-white/10"></div>
            </div>

            <!-- Secondary Actions Stack -->
            <div class="grid grid-cols-1 gap-3">
              <!-- Google Sign In -->
              <button class="flex items-center justify-center w-full h-12 gap-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors duration-200 group active:scale-[0.98]">
                <svg class="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                </svg>
                <span class="text-sm font-semibold text-white group-hover:text-white">Sign in with Google</span>
              </button>

              <!-- Email Sign In -->
              <button class="flex items-center justify-center w-full h-12 gap-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors duration-200 group active:scale-[0.98]">
                <span class="material-symbols-outlined text-gray-400 group-hover:text-white text-[20px]">mail</span>
                <span class="text-sm font-semibold text-white group-hover:text-white">Sign in with Email</span>
              </button>
            </div>

            <!-- Footer / Legal -->
            <p class="text-center text-[11px] leading-relaxed text-gray-500 mt-2 px-6">
              By continuing, you acknowledge that you have read and agree to our 
              <a class="text-gray-400 hover:text-primary underline decoration-gray-600 underline-offset-2 transition-colors cursor-pointer">Terms of Service</a> 
              & 
              <a class="text-gray-400 hover:text-primary underline decoration-gray-600 underline-offset-2 transition-colors cursor-pointer">Privacy Policy</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  `
}
