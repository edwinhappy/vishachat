// Privacy Settings Screen

export default function Privacy(): string {
    return `
    <div class="relative mx-auto flex h-full min-h-screen w-full max-w-md flex-col overflow-x-hidden bg-background-dark">
      <!-- Header -->
      <div class="sticky top-0 z-50 flex items-center justify-between bg-background-dark/80 px-4 py-3 backdrop-blur-md">
        <button onclick="navigateTo('/profile')" class="flex size-10 items-center justify-center rounded-full hover:bg-white/10 transition-colors">
          <span class="material-symbols-outlined text-[24px] text-white">arrow_back_ios_new</span>
        </button>
        <h2 class="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10 text-white">Privacy & Safety</h2>
      </div>

      <!-- Scrollable Content -->
      <div class="flex flex-col px-4 pb-12 pt-2 gap-6 thin-scrollbar overflow-y-auto">
        <!-- Profile Visibility Section -->
        <div class="flex flex-col gap-2">
          <h3 class="ml-1 text-sm font-semibold uppercase tracking-wider text-gray-400">Profile Visibility</h3>
          <div class="overflow-hidden rounded-xl bg-surface-dark shadow-sm border border-white/5">
            <!-- Item: Who can see profile -->
            <div class="border-b border-white/5 p-4">
              <div class="flex flex-col gap-3">
                <label class="text-base font-medium leading-normal text-white">Who can see my profile?</label>
                <div class="relative">
                  <select class="w-full appearance-none rounded-lg bg-background-dark border border-transparent px-4 py-3 pr-10 text-base text-white focus:border-primary focus:ring-0 outline-none">
                    <option value="everyone">Everyone</option>
                    <option value="friends">Friends Only</option>
                    <option value="nobody">No One</option>
                  </select>
                  <span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">expand_more</span>
                </div>
              </div>
            </div>
            <!-- Item: Online Status -->
            <div class="flex items-center justify-between border-b border-white/5 px-4 py-4 hover:bg-white/5 transition-colors cursor-pointer">
              <div class="flex flex-col pr-4">
                <span class="text-base font-medium text-white">Show Online Status</span>
                <span class="text-xs text-gray-500">Let others know when you're active</span>
              </div>
              <label class="toggle-switch">
                <input type="checkbox" checked />
                <div class="toggle-track"></div>
              </label>
            </div>
            <!-- Item: Friend Requests -->
            <div class="flex items-center justify-between px-4 py-4 hover:bg-white/5 transition-colors cursor-pointer">
              <div class="flex flex-col pr-4">
                <span class="text-base font-medium text-white">Allow Friend Requests</span>
                <span class="text-xs text-gray-500">Receive requests from strangers</span>
              </div>
              <label class="toggle-switch">
                <input type="checkbox" />
                <div class="toggle-track"></div>
              </label>
            </div>
          </div>
        </div>

        <!-- Safety & Blocking Section -->
        <div class="flex flex-col gap-2">
          <h3 class="ml-1 text-sm font-semibold uppercase tracking-wider text-gray-400">Safety & Security</h3>
          <div class="overflow-hidden rounded-xl bg-surface-dark shadow-sm border border-white/5">
            <!-- Item: Blur Video -->
            <div class="flex items-center justify-between border-b border-white/5 px-4 py-4 hover:bg-white/5 transition-colors cursor-pointer">
              <div class="flex items-center gap-3 pr-4">
                <div class="flex size-8 items-center justify-center rounded-full bg-primary/20 text-primary">
                  <span class="material-symbols-outlined text-[20px]">blur_on</span>
                </div>
                <div class="flex flex-col">
                  <span class="text-base font-medium text-white">Blur Video Initially</span>
                  <span class="text-xs text-gray-500">Safety blur until you tap to reveal</span>
                </div>
              </div>
              <label class="toggle-switch">
                <input type="checkbox" checked />
                <div class="toggle-track"></div>
              </label>
            </div>
            <!-- Item: NSFW Filter -->
            <div class="flex items-center justify-between border-b border-white/5 px-4 py-4 hover:bg-white/5 transition-colors cursor-pointer">
              <div class="flex items-center gap-3 pr-4">
                <div class="flex size-8 items-center justify-center rounded-full bg-primary/20 text-primary">
                  <span class="material-symbols-outlined text-[20px]">security</span>
                </div>
                <div class="flex flex-col">
                  <span class="text-base font-medium text-white">Strict NSFW Filter</span>
                  <span class="text-xs text-gray-500">Auto-block inappropriate content</span>
                </div>
              </div>
              <label class="toggle-switch">
                <input type="checkbox" checked />
                <div class="toggle-track"></div>
              </label>
            </div>
            <!-- Item: Blocked Users -->
            <button class="flex w-full items-center justify-between px-4 py-4 hover:bg-white/5 transition-colors active:bg-white/10">
              <div class="flex flex-col items-start">
                <span class="text-base font-medium text-white">Blocked Users</span>
                <span class="text-xs text-gray-500">12 users blocked</span>
              </div>
              <span class="material-symbols-outlined text-gray-500">chevron_right</span>
            </button>
          </div>
        </div>

        <!-- Hardware Access Section -->
        <div class="flex flex-col gap-2">
          <h3 class="ml-1 text-sm font-semibold uppercase tracking-wider text-gray-400">Hardware Permissions</h3>
          <div class="overflow-hidden rounded-xl bg-surface-dark shadow-sm border border-white/5">
            <!-- Camera -->
            <div class="flex items-center justify-between border-b border-white/5 px-4 py-4">
              <div class="flex flex-col pr-4">
                <span class="text-base font-medium text-white">Camera Access</span>
                <span class="text-xs text-gray-500">Ask before every chat</span>
              </div>
              <label class="toggle-switch">
                <input type="checkbox" checked />
                <div class="toggle-track"></div>
              </label>
            </div>
            <!-- Mic -->
            <div class="flex items-center justify-between px-4 py-4">
              <div class="flex flex-col pr-4">
                <span class="text-base font-medium text-white">Microphone Access</span>
              </div>
              <label class="toggle-switch">
                <input type="checkbox" checked />
                <div class="toggle-track"></div>
              </label>
            </div>
          </div>
        </div>

        <!-- Data & Danger Zone -->
        <div class="flex flex-col gap-2">
          <h3 class="ml-1 text-sm font-semibold uppercase tracking-wider text-gray-400">Data & Account</h3>
          <div class="overflow-hidden rounded-xl bg-surface-dark shadow-sm border border-white/5 divide-y divide-white/5">
            <button class="flex w-full items-center justify-between px-4 py-4 hover:bg-white/5 transition-colors">
              <span class="text-base font-medium text-white">Download My Data</span>
              <span class="material-symbols-outlined text-gray-500">chevron_right</span>
            </button>
            <button class="flex w-full items-center justify-between px-4 py-4 hover:bg-danger/10 transition-colors group">
              <span class="text-base font-medium text-danger group-hover:text-danger transition-colors">Clear Chat History</span>
              <span class="material-symbols-outlined text-danger/50 group-hover:text-danger/70">delete</span>
            </button>
            <button class="flex w-full items-center justify-between px-4 py-4 hover:bg-danger/10 transition-colors group">
              <span class="text-base font-medium text-danger group-hover:text-danger transition-colors">Delete Account</span>
              <span class="material-symbols-outlined text-danger/50 group-hover:text-danger/70">warning</span>
            </button>
          </div>
        </div>

        <!-- Footer -->
        <div class="mt-4 flex flex-col items-center justify-center gap-2 pb-8 opacity-60">
          <span class="text-center text-xs text-gray-500">
            Your privacy is important to us. <br />
            <a class="underline hover:text-primary transition-colors cursor-pointer">Read Community Guidelines</a>
          </span>
          <span class="text-[10px] text-gray-600">Version 2.4.0</span>
        </div>
      </div>
    </div>
  `
}
