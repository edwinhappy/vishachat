// Landing Page - Hero section with CTA

export default function Landing(): string {
    return `
    <div class="relative flex h-full min-h-screen w-full flex-col overflow-hidden">
      <!-- Abstract Background Effects -->
      <div class="absolute inset-0 pointer-events-none z-0">
        <!-- Top Right Glow -->
        <div class="absolute -top-[10%] -right-[10%] w-[80%] h-[40%] bg-primary/10 blur-[100px] rounded-full mix-blend-screen"></div>
        <!-- Bottom Left Glow -->
        <div class="absolute -bottom-[10%] -left-[10%] w-[70%] h-[50%] bg-primary/5 blur-[80px] rounded-full mix-blend-screen"></div>
        <!-- Center subtle pulse area -->
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-glow-radial opacity-50"></div>
      </div>

      <!-- Header / TopAppBar -->
      <header class="relative z-10 flex items-center justify-between px-6 pt-12 pb-4">
        <div class="flex items-center gap-2">
          <!-- Logo Icon -->
          <div class="flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary">
            <span class="material-symbols-outlined" style="font-size: 20px;">bolt</span>
          </div>
          <h2 class="text-white text-xl font-bold tracking-tight">Visha</h2>
        </div>
        <button class="flex items-center justify-center size-10 rounded-full hover:bg-white/5 transition-colors text-white/80 hover:text-white">
          <span class="material-symbols-outlined">menu</span>
        </button>
      </header>

      <!-- Main Content Area -->
      <main class="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pb-20 w-full max-w-md mx-auto">
        <!-- Hero Visual / Graphic Placeholder -->
        <div class="mb-10 relative group">
          <div class="absolute inset-0 bg-primary/20 blur-xl rounded-full scale-110 group-hover:scale-125 transition-transform duration-700"></div>
          <div class="relative size-32 rounded-full bg-gradient-to-br from-surface-dark to-background-dark border border-white/10 flex items-center justify-center overflow-hidden shadow-2xl">
            <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1616004669527-775677465d64?q=80&w=200&auto=format&fit=crop')] bg-cover opacity-60 mix-blend-overlay"></div>
            <span class="material-symbols-outlined text-primary drop-shadow-[0_0_15px_rgba(43,238,108,0.5)]" style="font-size: 48px;">video_camera_front</span>
          </div>
          <!-- Floating badges -->
          <div class="absolute -right-4 top-0 bg-surface-dark border border-white/10 px-3 py-1 rounded-full flex items-center gap-1 shadow-lg animate-bounce">
            <div class="size-2 rounded-full bg-success animate-pulse"></div>
            <span class="text-[10px] font-bold text-white uppercase tracking-wider">Live</span>
          </div>
        </div>

        <!-- Headline -->
        <h1 class="text-white text-4xl md:text-[40px] font-extrabold leading-[1.1] tracking-tight text-center mb-4">
          Meet someone new. <br />
          <span class="text-primary">Instantly.</span>
        </h1>

        <!-- Subtext -->
        <p class="text-gray-400 text-base md:text-lg font-medium leading-relaxed text-center max-w-[320px] mb-10">
          Random video chats with real people, in real time. No sign-up required.
        </p>

        <!-- Primary CTA Button -->
        <div class="w-full max-w-[320px]">
          <button onclick="navigateTo('/auth')" class="group relative flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-6 bg-primary hover:bg-primary-dark transition-all duration-300 shadow-glow hover:shadow-glow-lg transform hover:-translate-y-0.5 active:translate-y-0 text-background-dark gap-3 text-lg font-bold leading-normal">
            <span class="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out skew-y-12"></span>
            <span class="material-symbols-outlined relative z-10" style="font-size: 24px;">videocam</span>
            <span class="relative z-10">Start Video Chat</span>
          </button>
        </div>

        <!-- Secondary Links -->
        <div class="mt-12 grid grid-cols-3 gap-4 w-full max-w-[340px] text-center">
          <a onclick="navigateTo('/safety')" class="flex flex-col items-center gap-2 group cursor-pointer">
            <div class="size-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 group-hover:text-primary group-hover:bg-primary/10 transition-colors">
              <span class="material-symbols-outlined" style="font-size: 20px;">shield</span>
            </div>
            <span class="text-xs font-semibold text-gray-500 group-hover:text-gray-300 transition-colors">Safety</span>
          </a>
          <a onclick="navigateTo('/how-it-works')" class="flex flex-col items-center gap-2 group cursor-pointer">
            <div class="size-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 group-hover:text-primary group-hover:bg-primary/10 transition-colors">
              <span class="material-symbols-outlined" style="font-size: 20px;">gavel</span>
            </div>
            <span class="text-xs font-semibold text-gray-500 group-hover:text-gray-300 transition-colors">Rules</span>
          </a>
          <a onclick="navigateTo('/how-it-works')" class="flex flex-col items-center gap-2 group cursor-pointer">
            <div class="size-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 group-hover:text-primary group-hover:bg-primary/10 transition-colors">
              <span class="material-symbols-outlined" style="font-size: 20px;">help</span>
            </div>
            <span class="text-xs font-semibold text-gray-500 group-hover:text-gray-300 transition-colors">How-to</span>
          </a>
        </div>
      </main>

      <!-- Stats / Trust Indicator Footer -->
      <footer class="relative z-10 py-6 px-6 text-center border-t border-white/5 bg-background-dark/50 backdrop-blur-sm">
        <p class="text-xs text-gray-500 font-medium flex items-center justify-center gap-2">
          <span class="size-2 bg-primary rounded-full animate-pulse"></span>
          <span class="text-gray-400">12,405</span> people online now
        </p>
      </footer>
    </div>
  `
}
