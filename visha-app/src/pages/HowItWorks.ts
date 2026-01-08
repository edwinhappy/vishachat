// How It Works Page - 3-step guide

export default function HowItWorks(): string {
    return `
    <div class="flex-1 flex flex-col w-full max-w-[480px] mx-auto relative min-h-screen">
      <!-- Header -->
      <header class="px-6 pt-10 pb-2 flex flex-col items-center">
        <h1 class="text-3xl md:text-4xl font-extrabold tracking-tight text-center leading-tight text-white">
          Start Chatting in <br />
          <span class="text-primary relative inline-block">
            Seconds
            <!-- Decorative underline -->
            <svg class="absolute -bottom-1 left-0 w-full h-2 text-primary/30" preserveAspectRatio="none" viewBox="0 0 100 10">
              <path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" stroke-width="2"></path>
            </svg>
          </span>
        </h1>
        <p class="mt-4 text-center text-gray-400 text-sm font-normal leading-relaxed max-w-xs mx-auto">
          Connect instantly with people around the world in three simple steps.
        </p>
      </header>

      <!-- Vertical Spacer -->
      <div class="h-6"></div>

      <!-- Steps Timeline -->
      <main class="flex-1 px-5 w-full">
        <div class="flex flex-col relative space-y-2">
          
          <!-- Step 1 -->
          <div class="group relative flex gap-5 pb-8">
            <!-- Vertical Connector Line -->
            <div class="absolute left-[27px] top-14 bottom-0 w-[2px] bg-white/10"></div>
            <!-- Icon Column -->
            <div class="relative shrink-0 z-10 pt-1">
              <div class="flex items-center justify-center w-14 h-14 rounded-2xl bg-surface-dark border border-white/10 shadow-sm group-hover:border-primary/50 group-hover:shadow-glow transition-all duration-300">
                <span class="material-symbols-outlined text-white text-[28px]">videocam</span>
              </div>
              <!-- Step Badge -->
              <div class="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-[10px] font-extrabold text-background-dark shadow-sm border-2 border-background-dark z-20">
                1
              </div>
            </div>
            <!-- Content Column -->
            <div class="pt-2 pb-2">
              <h2 class="text-lg font-bold text-white mb-1.5">Grant Access</h2>
              <p class="text-gray-400 text-sm leading-relaxed pr-2">
                Allow camera & mic access to connect. We prioritize your privacy and anonymity.
              </p>
            </div>
          </div>

          <!-- Step 2 -->
          <div class="group relative flex gap-5 pb-8">
            <div class="absolute left-[27px] top-14 bottom-0 w-[2px] bg-white/10"></div>
            <div class="relative shrink-0 z-10 pt-1">
              <div class="flex items-center justify-center w-14 h-14 rounded-2xl bg-surface-dark border border-white/10 shadow-sm group-hover:border-primary/50 group-hover:shadow-glow transition-all duration-300">
                <span class="material-symbols-outlined text-white text-[28px]">face</span>
              </div>
              <div class="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-[10px] font-extrabold text-background-dark shadow-sm border-2 border-background-dark z-20">
                2
              </div>
            </div>
            <div class="pt-2 pb-2">
              <h2 class="text-lg font-bold text-white mb-1.5">Check Your Look</h2>
              <p class="text-gray-400 text-sm leading-relaxed pr-2">
                Preview your video feed to make sure you're ready to shine before going live.
              </p>
            </div>
          </div>

          <!-- Step 3 -->
          <div class="group relative flex gap-5">
            <div class="relative shrink-0 z-10 pt-1">
              <div class="flex items-center justify-center w-14 h-14 rounded-2xl bg-surface-dark border border-white/10 shadow-sm group-hover:border-primary/50 group-hover:shadow-glow transition-all duration-300">
                <span class="material-symbols-outlined text-white text-[28px]">bolt</span>
              </div>
              <div class="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-[10px] font-extrabold text-background-dark shadow-sm border-2 border-background-dark z-20">
                3
              </div>
            </div>
            <div class="pt-2 pb-2">
              <h2 class="text-lg font-bold text-white mb-1.5">Instant Match</h2>
              <p class="text-gray-400 text-sm leading-relaxed pr-2">
                Tap start and meet someone new instantly. Skip anytime to find your vibe.
              </p>
            </div>
          </div>
        </div>
      </main>

      <!-- Spacer -->
      <div class="h-10"></div>

      <!-- Footer / CTA -->
      <footer class="px-5 pb-8 pt-4 bg-background-dark sticky bottom-0 z-50">
        <div class="absolute -top-12 left-0 w-full h-12 bg-gradient-to-t from-background-dark to-transparent pointer-events-none"></div>
        <div class="flex flex-col gap-4">
          <!-- Safety Note -->
          <div class="flex items-center justify-center gap-2">
            <span class="material-symbols-outlined text-primary text-base">verified_user</span>
            <p class="text-gray-400 text-xs font-medium text-center">
              Safety First: Moderated & Secure Environment
            </p>
          </div>
          <!-- Main CTA -->
          <button onclick="navigateTo('/auth')" class="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 bg-primary hover:bg-primary-dark active:scale-[0.98] transition-all duration-200 text-background-dark text-lg font-bold leading-normal tracking-wide shadow-glow">
            <span class="mr-2">Get Started</span>
            <span class="material-symbols-outlined text-[20px] font-bold">arrow_forward</span>
          </button>
        </div>
      </footer>
    </div>
  `
}
