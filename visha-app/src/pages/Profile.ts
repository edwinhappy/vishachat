// User Profile Page

export default function Profile(): string {
    return `
    <div class="relative flex min-h-screen w-full flex-col max-w-md mx-auto overflow-hidden bg-background-dark">
      <!-- Top App Bar -->
      <header class="flex items-center justify-between p-4 pt-6 bg-transparent z-10">
        <div class="w-10"></div>
        <h2 class="text-lg font-bold leading-tight tracking-tight flex-1 text-center text-white">Profile</h2>
        <div class="flex w-10 items-center justify-end">
          <button onclick="navigateTo('/privacy')" class="flex items-center justify-center text-white hover:text-primary transition-colors">
            <span class="material-symbols-outlined" style="font-size: 24px;">settings</span>
          </button>
        </div>
      </header>

      <!-- Main Content Scroll Area -->
      <main class="flex-1 overflow-y-auto no-scrollbar pb-24">
        <!-- Profile Header -->
        <div class="flex flex-col items-center pt-2 pb-6 px-4">
          <div class="relative mb-4">
            <div class="w-28 h-28 rounded-full bg-gradient-to-br from-primary/20 to-accent-purple/20 border-4 border-background-dark shadow-xl flex items-center justify-center">
              <span class="material-symbols-outlined text-white/60" style="font-size: 48px;">person</span>
            </div>
            <div class="absolute bottom-1 right-1 w-6 h-6 bg-primary rounded-full border-4 border-background-dark flex items-center justify-center" title="Online"></div>
          </div>
          <h1 class="text-2xl font-bold tracking-tight mb-1 text-white">AlexVisha99</h1>
          <div class="flex items-center gap-2 mb-1">
            <span class="inline-block w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <p class="text-gray-400 text-sm font-medium">Online Now</p>
          </div>
          <p class="text-gray-500 text-xs font-medium">Joined March 2023</p>
        </div>

        <!-- Actions Bar -->
        <div class="grid grid-cols-2 gap-3 px-6 mb-8">
          <button class="flex items-center justify-center gap-2 h-12 rounded-xl bg-primary text-background-dark font-bold text-sm shadow-glow hover:brightness-110 transition-all active:scale-95">
            <span class="material-symbols-outlined" style="font-size: 20px;">edit</span>
            Edit Profile
          </button>
          <button class="flex items-center justify-center gap-2 h-12 rounded-xl bg-surface-dark text-white font-bold text-sm hover:bg-white/10 transition-all active:scale-95">
            <span class="material-symbols-outlined" style="font-size: 20px;">share</span>
            Share
          </button>
        </div>

        <!-- Interests Section -->
        <div class="px-5 mb-8">
          <div class="flex items-center justify-between mb-3">
            <h3 class="text-lg font-bold text-white">Interests</h3>
            <button class="text-primary text-sm font-bold hover:underline">Edit</button>
          </div>
          <div class="flex flex-wrap gap-2">
            <div class="flex items-center px-4 py-2 rounded-lg bg-surface-dark/50 border border-white/5">
              <span class="text-sm font-medium text-white">🎵 Music</span>
            </div>
            <div class="flex items-center px-4 py-2 rounded-lg bg-surface-dark/50 border border-white/5">
              <span class="text-sm font-medium text-white">🎮 Gaming</span>
            </div>
            <div class="flex items-center px-4 py-2 rounded-lg bg-surface-dark/50 border border-white/5">
              <span class="text-sm font-medium text-white">☕ Chill</span>
            </div>
            <div class="flex items-center px-4 py-2 rounded-lg bg-surface-dark/50 border border-white/5">
              <span class="text-sm font-medium text-white">🎬 Movies</span>
            </div>
            <button class="flex items-center justify-center w-9 h-9 rounded-lg border border-dashed border-gray-600 text-gray-500 hover:text-primary hover:border-primary transition-colors">
              <span class="material-symbols-outlined" style="font-size: 20px;">add</span>
            </button>
          </div>
        </div>

        <!-- Menu Groups -->
        <div class="px-5 space-y-6">
          <!-- Preferences Group -->
          <div>
            <h4 class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 ml-1">Preferences</h4>
            <div class="bg-surface-dark rounded-xl overflow-hidden shadow-sm">
              <button class="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors border-b border-white/5">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-full bg-accent-blue/20 text-accent-blue flex items-center justify-center">
                    <span class="material-symbols-outlined" style="font-size: 18px;">tune</span>
                  </div>
                  <span class="text-sm font-semibold text-white">Matching Filters</span>
                </div>
                <span class="material-symbols-outlined text-gray-500" style="font-size: 20px;">chevron_right</span>
              </button>
              <button class="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-full bg-accent-purple/20 text-accent-purple flex items-center justify-center">
                    <span class="material-symbols-outlined" style="font-size: 18px;">notifications</span>
                  </div>
                  <span class="text-sm font-semibold text-white">Notifications</span>
                </div>
                <span class="material-symbols-outlined text-gray-500" style="font-size: 20px;">chevron_right</span>
              </button>
            </div>
          </div>

          <!-- Safety Group -->
          <div>
            <h4 class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 ml-1">Safety & Privacy</h4>
            <div class="bg-surface-dark rounded-xl overflow-hidden shadow-sm">
              <button onclick="navigateTo('/safety')" class="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors border-b border-white/5">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                    <span class="material-symbols-outlined" style="font-size: 18px;">security</span>
                  </div>
                  <span class="text-sm font-semibold text-white">Safety Center</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-[10px] font-bold bg-primary/20 text-primary px-2 py-0.5 rounded uppercase">New</span>
                  <span class="material-symbols-outlined text-gray-500" style="font-size: 20px;">chevron_right</span>
                </div>
              </button>
              <button class="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-full bg-accent-orange/20 text-accent-orange flex items-center justify-center">
                    <span class="material-symbols-outlined" style="font-size: 18px;">block</span>
                  </div>
                  <span class="text-sm font-semibold text-white">Blocked Users</span>
                </div>
                <span class="material-symbols-outlined text-gray-500" style="font-size: 20px;">chevron_right</span>
              </button>
            </div>
          </div>

          <!-- Danger / Account Actions -->
          <div class="pt-2 pb-6 flex flex-col items-center gap-4">
            <button onclick="navigateTo('/')" class="text-danger font-bold text-sm py-2 px-4 rounded-lg hover:bg-danger/10 transition-colors">
              Log Out
            </button>
            <p class="text-xs text-gray-600">Version 2.4.0 (Build 102)</p>
          </div>
        </div>
      </main>

      <!-- Bottom Navigation -->
      <nav class="absolute bottom-0 w-full bg-background-dark/90 backdrop-blur-md border-t border-white/10 pb-5 pt-3 px-6 z-50">
        <div class="flex items-center justify-between">
          <button onclick="navigateTo('/')" class="flex flex-col items-center gap-1 w-12 text-gray-500 hover:text-white transition-colors">
            <span class="material-symbols-outlined" style="font-size: 26px;">home</span>
          </button>
          <button class="flex flex-col items-center gap-1 w-12 text-gray-500 hover:text-white transition-colors relative">
            <span class="absolute -top-1 -right-1 w-2.5 h-2.5 bg-danger rounded-full border-2 border-background-dark"></span>
            <span class="material-symbols-outlined" style="font-size: 26px;">chat_bubble</span>
          </button>
          <button class="flex flex-col items-center gap-1 w-12 text-primary transition-colors">
            <span class="material-symbols-outlined filled" style="font-size: 26px;">person</span>
          </button>
        </div>
      </nav>
    </div>
  `
}
