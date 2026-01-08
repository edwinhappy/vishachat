// Games List Bottom Sheet - with game invite functionality

export default function Games(): string {
  // Initialize game handlers after page loads
  setTimeout(() => initGamesPage(), 100)

  return `
    <div class="relative w-full h-screen flex flex-col items-center justify-center bg-surface-darker">
      <!-- Simulated Video Background -->
      <div class="absolute inset-0 z-0">
        <div class="w-full h-full bg-gradient-to-br from-accent-purple/10 via-background-dark to-accent-blue/10 opacity-60"></div>
        <div class="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80"></div>
      </div>

      <!-- Waiting Overlay (shown when waiting for partner) -->
      <div id="waitingOverlay" class="hidden absolute inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center">
        <div class="bg-surface-dark rounded-2xl p-6 text-center max-w-xs mx-4 border border-white/10">
          <div class="size-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
            <span class="material-symbols-outlined text-primary text-3xl animate-bounce">sports_esports</span>
          </div>
          <h3 class="text-white text-lg font-bold mb-2">Waiting for Partner</h3>
          <p class="text-white/60 text-sm mb-4">Your partner is deciding...</p>
          <button id="cancelInviteBtn" class="text-danger text-sm font-medium hover:underline">Cancel</button>
        </div>
      </div>

      <!-- Bottom Sheet Overlay Wrapper -->
      <div class="absolute inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-sm transition-opacity duration-300">
        <!-- Bottom Sheet Content -->
        <div class="w-full bg-surface-darker rounded-t-[32px] shadow-2xl overflow-hidden flex flex-col max-h-[85vh] animate-slide-up">
          <!-- Handle & Header -->
          <div class="pt-4 pb-2 px-6 bg-surface-darker sticky top-0 z-20">
            <div class="flex items-center justify-center w-full mb-6 cursor-grab">
              <div class="h-1.5 w-12 rounded-full bg-white/20"></div>
            </div>
            <div class="flex items-center justify-between mb-2">
              <h2 class="text-white tracking-tight text-2xl font-bold leading-tight">Choose a Game</h2>
              <button onclick="navigateTo('/chat')" class="flex items-center justify-center size-8 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors">
                <span class="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <p class="text-white/50 text-sm font-medium">Break the ice with a fun activity.</p>
          </div>

          <!-- Scrollable List -->
          <div class="overflow-y-auto px-4 pb-8 pt-2 flex flex-col gap-3 no-scrollbar">
            <!-- Tic-Tac-Toe (Blue Accent) -->
            <div class="group relative flex items-center gap-4 bg-[#1c1c1f] hover:bg-[#252529] transition-all duration-200 p-4 rounded-2xl border border-white/5 shadow-sm">
              <div class="relative flex items-center justify-center rounded-xl bg-accent-blue/10 shrink-0 size-14 group-hover:scale-105 transition-transform duration-200">
                <span class="material-symbols-outlined text-accent-blue text-[28px]">grid_3x3</span>
              </div>
              <div class="flex flex-col flex-1 min-w-0">
                <h3 class="text-white text-lg font-bold leading-tight truncate">Tic-Tac-Toe</h3>
                <p class="text-white/40 text-sm font-normal leading-normal line-clamp-1 mt-0.5">Classic strategy game.</p>
              </div>
              <div class="shrink-0">
                <button data-game="tictactoe" class="game-btn flex items-center justify-center rounded-full h-9 px-5 bg-primary hover:bg-primary-dark text-background-dark text-sm font-bold shadow-glow transition-all active:scale-95">
                  Play
                </button>
              </div>
            </div>

            <!-- Truth or Dare (Purple Accent) -->
            <div class="group relative flex items-center gap-4 bg-[#1c1c1f] hover:bg-[#252529] transition-all duration-200 p-4 rounded-2xl border border-white/5 shadow-sm">
              <div class="relative flex items-center justify-center rounded-xl bg-accent-purple/10 shrink-0 size-14 group-hover:scale-105 transition-transform duration-200">
                <span class="material-symbols-outlined text-accent-purple text-[28px]">local_fire_department</span>
              </div>
              <div class="flex flex-col flex-1 min-w-0">
                <h3 class="text-white text-lg font-bold leading-tight truncate">Truth or Dare</h3>
                <p class="text-white/40 text-sm font-normal leading-normal line-clamp-1 mt-0.5">Challenge your new friend.</p>
              </div>
              <div class="shrink-0">
                <button data-game="truth-or-dare" class="game-btn flex items-center justify-center rounded-full h-9 px-5 bg-primary/10 hover:bg-primary/20 text-primary text-sm font-bold transition-all active:scale-95 border border-primary/20">
                  Play
                </button>
              </div>
            </div>

            <!-- Would You Rather (Teal Accent) -->
            <div class="group relative flex items-center gap-4 bg-[#1c1c1f] hover:bg-[#252529] transition-all duration-200 p-4 rounded-2xl border border-white/5 shadow-sm">
              <div class="relative flex items-center justify-center rounded-xl bg-accent-teal/10 shrink-0 size-14 group-hover:scale-105 transition-transform duration-200">
                <span class="material-symbols-outlined text-accent-teal text-[28px]">thumbs_up_down</span>
              </div>
              <div class="flex flex-col flex-1 min-w-0">
                <h3 class="text-white text-lg font-bold leading-tight truncate">Would You Rather</h3>
                <p class="text-white/40 text-sm font-normal leading-normal line-clamp-1 mt-0.5">Tough choices await!</p>
              </div>
              <div class="shrink-0">
                <button data-game="would-you-rather" class="game-btn flex items-center justify-center rounded-full h-9 px-5 bg-primary/10 hover:bg-primary/20 text-primary text-sm font-bold transition-all active:scale-95 border border-primary/20">
                  Play
                </button>
              </div>
            </div>
          </div>

          <!-- Bottom spacing -->
          <div class="h-6 bg-surface-darker"></div>
        </div>
      </div>
    </div>
  `
}

async function initGamesPage() {
  const waitingOverlay = document.getElementById('waitingOverlay')
  const cancelInviteBtn = document.getElementById('cancelInviteBtn')
  const gameButtons = document.querySelectorAll('.game-btn')

  try {
    const webrtc = await import('../lib/webrtc.js')

    // Handle game button clicks
    gameButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const gameId = btn.getAttribute('data-game')
        if (gameId) {
          // Show waiting overlay
          if (waitingOverlay) waitingOverlay.classList.remove('hidden')

          // Send invite to partner
          webrtc.sendGameInvite(gameId)
        }
      })
    })

    // Cancel invite
    if (cancelInviteBtn) {
      cancelInviteBtn.onclick = () => {
        if (waitingOverlay) waitingOverlay.classList.add('hidden')
      }
    }

    // Listen for game responses
    webrtc.on('game-accepted', (gameId: string) => {
      if (waitingOverlay) waitingOverlay.classList.add('hidden')
      console.log('Partner accepted! Starting game:', gameId)
    })

    webrtc.on('game-declined', () => {
      if (waitingOverlay) waitingOverlay.classList.add('hidden')
      // Could show a toast here
      console.log('Partner declined the game')
    })

    webrtc.on('game-start', (gameId: string) => {
      console.log('Game starting:', gameId)
        // Set active game ID globally
        ; (window as any).activeGameId = gameId
      window.navigateTo('/game')
    })

  } catch (err) {
    console.error('Failed to init games page:', err)
  }
}
