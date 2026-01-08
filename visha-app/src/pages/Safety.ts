// Safety & Trust Page

export default function Safety(): string {
    return `
    <div class="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto">
      <!-- Top App Bar -->
      <header class="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md border-b border-white/5 p-4 flex items-center justify-between transition-all duration-300">
        <button onclick="navigateTo('/')" class="flex size-10 items-center justify-center rounded-full active:bg-white/10 transition-colors">
          <span class="material-symbols-outlined text-white" style="font-size: 24px;">arrow_back</span>
        </button>
        <h2 class="text-base font-bold leading-tight tracking-tight text-center text-white">Safety & Trust</h2>
        <div class="size-10"></div>
      </header>

      <main class="flex-1 flex flex-col p-5 pb-24 gap-6">
        <!-- Hero Section -->
        <section class="flex flex-col gap-2 pt-2">
          <div class="inline-flex self-start items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
            <span class="material-symbols-outlined text-primary text-sm">verified_user</span>
            <span class="text-xs font-bold text-primary tracking-wide uppercase">Safety First</span>
          </div>
          <h1 class="text-4xl font-extrabold tracking-tight leading-[1.1] text-white">
            Your Safety is <br /> <span class="text-primary">Our Vibe.</span>
          </h1>
          <p class="text-gray-400 text-base font-medium leading-relaxed max-w-[90%]">
            We built this space for fun, not fear. Here is how we keep things chill, transparent, and totally in your control.
          </p>
        </section>

        <!-- Feature Cards Stack -->
        <section class="flex flex-col gap-4">
          <!-- Card 1: Preview Mode -->
          <div class="group relative overflow-hidden rounded-xl bg-surface-dark p-1 border border-white/5 shadow-sm hover:shadow-md transition-all duration-300">
            <div class="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div class="flex flex-col h-full relative z-10">
              <div class="p-5 flex flex-col gap-2">
                <div class="size-10 rounded-full bg-background-dark flex items-center justify-center text-primary mb-1 shadow-inner border border-white/5">
                  <span class="material-symbols-outlined">visibility</span>
                </div>
                <h3 class="text-xl font-bold text-white">Preview Mode</h3>
                <p class="text-gray-400 text-sm leading-relaxed">See a blurred glimpse of who's there before you connect fully. No unwanted surprises.</p>
              </div>
              <div class="mt-auto px-5 pb-5">
                <div class="w-full h-32 rounded-lg bg-gradient-to-br from-accent-purple/20 to-accent-teal/20 border border-white/10 shadow-inner relative overflow-hidden">
                  <div class="absolute inset-0 backdrop-blur-md bg-black/30 flex items-center justify-center">
                    <div class="bg-black/60 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2 border border-white/10">
                      <span class="block size-2 rounded-full bg-primary animate-pulse"></span>
                      <span class="text-xs font-semibold text-white">Previewing...</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Card 2: One-Tap Control -->
          <div class="group relative overflow-hidden rounded-xl bg-surface-dark p-5 border border-white/5 shadow-sm flex items-center gap-4">
            <div class="flex-1 flex flex-col gap-1">
              <div class="flex items-center gap-2 mb-1">
                <div class="size-8 rounded-full bg-danger/10 flex items-center justify-center text-danger">
                  <span class="material-symbols-outlined text-sm">flag</span>
                </div>
                <h3 class="text-lg font-bold text-white">One-Tap Control</h3>
              </div>
              <p class="text-gray-400 text-sm leading-relaxed">Report bad vibes instantly. We handle the rest while you skip ahead.</p>
            </div>
            <div class="shrink-0 flex flex-col gap-2">
              <button class="size-12 rounded-full bg-danger text-white shadow-lg shadow-danger/20 flex items-center justify-center hover:scale-105 transition-transform">
                <span class="material-symbols-outlined">report</span>
              </button>
            </div>
          </div>

          <!-- Card 3: Consent Based Games -->
          <div class="group relative overflow-hidden rounded-xl bg-surface-dark p-1 border border-white/5 shadow-sm">
            <div class="flex flex-col sm:flex-row h-full">
              <div class="p-5 flex flex-col gap-2 flex-1">
                <div class="size-10 rounded-full bg-background-dark flex items-center justify-center text-primary mb-1 shadow-inner border border-white/5">
                  <span class="material-symbols-outlined">sports_esports</span>
                </div>
                <h3 class="text-xl font-bold text-white">Games on Your Terms</h3>
                <p class="text-gray-400 text-sm leading-relaxed">Multiplayer games only start when <span class="text-primary font-bold">both</span> of you say "Yes".</p>
              </div>
              <div class="p-5 pt-0 sm:pt-5 sm:pl-0 flex items-center justify-center">
                <div class="bg-background-dark rounded-xl p-3 border border-white/5 w-full sm:w-auto flex items-center gap-3">
                  <div class="flex flex-col gap-1">
                    <span class="text-xs font-bold text-gray-500 uppercase tracking-wider">Request</span>
                    <span class="text-sm font-semibold text-white">Play Trivia?</span>
                  </div>
                  <div class="h-6 w-10 bg-primary rounded-full relative ml-auto cursor-pointer">
                    <div class="absolute right-0.5 top-0.5 size-5 bg-white rounded-full shadow-sm"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Trust Indicators -->
        <section class="py-2">
          <h4 class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 px-1">Trust Features</h4>
          <div class="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            <div class="shrink-0 flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-dark border border-white/5">
              <span class="material-symbols-outlined text-primary text-lg">shield_person</span>
              <span class="text-xs font-semibold text-white">24/7 Moderation</span>
            </div>
            <div class="shrink-0 flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-dark border border-white/5">
              <span class="material-symbols-outlined text-primary text-lg">lock</span>
              <span class="text-xs font-semibold text-white">Encrypted Chats</span>
            </div>
            <div class="shrink-0 flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-dark border border-white/5">
              <span class="material-symbols-outlined text-primary text-lg">no_accounts</span>
              <span class="text-xs font-semibold text-white">No Data Selling</span>
            </div>
            <div class="shrink-0 flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-dark border border-white/5">
              <span class="material-symbols-outlined text-primary text-lg">block</span>
              <span class="text-xs font-semibold text-white">Strict Bans</span>
            </div>
          </div>
        </section>
      </main>

      <!-- Fixed Bottom Action -->
      <div class="fixed bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-background-dark via-background-dark to-transparent z-40 max-w-md mx-auto pointer-events-none">
        <button onclick="navigateTo('/auth')" class="pointer-events-auto w-full bg-primary hover:bg-primary-dark active:scale-[0.98] transition-all text-background-dark font-bold text-lg py-4 rounded-xl shadow-glow flex items-center justify-center gap-2 group">
          <span>Got it, Start Chatting</span>
          <span class="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </button>
      </div>
    </div>
  `
}
