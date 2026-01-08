// Active Game Screen - Handles multiple game types

const GAME_CONFIG: any = {
  tictactoe: { name: 'Tic-Tac-Toe', icon: 'grid_3x3' },
  'truth-or-dare': { name: 'Truth or Dare', icon: 'local_fire_department' },
  'would-you-rather': { name: 'Would You Rather', icon: 'thumbs_up_down' }
}

export default function GameActive(): string {
  setTimeout(() => initGameActive(), 100)

  const gameId = (window as any).activeGameId || 'tictactoe'
  const config = GAME_CONFIG[gameId] || GAME_CONFIG.tictactoe

  return `
    <div class="bg-background-dark min-h-screen flex flex-col overflow-hidden relative">
      <!-- Background Pattern -->
      <div class="fixed inset-0 z-0 opacity-20 pointer-events-none" style="background-image: radial-gradient(#2bee6c 1px, transparent 1px); background-size: 24px 24px;"></div>

      <!-- Header -->
      <header class="relative z-10 flex items-center justify-between p-4 pb-2 bg-transparent">
        <button onclick="navigateTo('/chat')" class="flex size-10 items-center justify-center rounded-full bg-surface-dark/50 text-white backdrop-blur-md transition-transform active:scale-95">
          <span class="material-symbols-outlined text-[24px]">arrow_back</span>
        </button>
        <div class="flex flex-col items-center">
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-primary">${config.icon}</span>
            <h2 class="text-white text-lg font-bold leading-tight tracking-tight">${config.name}</h2>
          </div>
        </div>
        <button class="flex size-10 items-center justify-center rounded-full bg-surface-dark/50 text-white backdrop-blur-md transition-transform active:scale-95">
          <span class="material-symbols-outlined text-[24px]">more_vert</span>
        </button>
      </header>

      <!-- Connection Status Overlay -->
      <div class="absolute top-20 left-1/2 -translate-x-1/2 z-20">
         <div class="flex items-center gap-1 px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm border border-white/10">
          <span class="material-symbols-outlined text-[14px] text-primary">wifi</span>
          <span class="text-[10px] text-white/80 font-medium">Connected</span>
        </div>
      </div>

      <!-- Mini Video Chat Overlay -->
      <div class="absolute top-24 right-4 z-30 flex flex-col gap-4">
        <!-- Partner Video -->
        <div class="relative w-24 h-32 rounded-xl bg-black border border-white/20 shadow-2xl overflow-hidden">
           <video id="gameRemoteVideo" autoplay playsinline class="w-full h-full object-cover"></video>
           <div class="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/60 rounded text-[10px] text-white/80">Partner</div>
        </div>
        <!-- Local Video -->
        <div class="relative w-24 h-32 rounded-xl bg-black border border-white/20 shadow-2xl overflow-hidden">
           <video id="gameLocalVideo" autoplay playsinline muted class="w-full h-full object-cover transform scale-x-[-1]"></video>
           <div class="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/60 rounded text-[10px] text-white/80">You</div>
        </div>
      </div>

      <!-- Main Game Container -->
      <main id="gameContainer" class="flex-1 flex flex-col relative z-10 w-full max-w-md mx-auto px-6 pt-6">
        <!-- Game Content Injected Here -->
        <div class="flex items-center justify-center h-full">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </main>

      <!-- Chat & Controls -->
      <footer class="relative z-10 bg-surface-dark border-t border-white/5 p-4 pb-8 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
        <div class="flex items-center gap-3">
          <div class="relative flex-1">
            <input id="gameChatInput" class="w-full bg-background-dark text-white text-sm rounded-xl py-3 pl-4 pr-10 border border-transparent focus:border-primary/50 focus:ring-0 outline-none placeholder-white/20 transition-all" placeholder="Chat..." type="text" />
            <button id="gameSendBtn" class="absolute right-2 top-1/2 -translate-y-1/2 text-primary/80 hover:text-primary p-1">
              <span class="material-symbols-outlined text-[20px]">send</span>
            </button>
          </div>
          <button onclick="navigateTo('/chat')" class="flex shrink-0 items-center justify-center size-12 rounded-xl bg-danger/10 text-danger border border-danger/20 active:scale-95 transition-transform">
            <span class="material-symbols-outlined">logout</span>
          </button>
        </div>
      </footer>
    </div>
  `
}

async function initGameActive() {
  const container = document.getElementById('gameContainer')
  const gameId = (window as any).activeGameId || 'tictactoe'

  if (!container) return

  try {
    const webrtc = await import('../lib/webrtc.js')

    // Video Streams
    const localVideo = document.getElementById('gameLocalVideo') as HTMLVideoElement
    const remoteVideo = document.getElementById('gameRemoteVideo') as HTMLVideoElement

    // getLocalStream is async and returns existing or new stream
    const localStream = await webrtc.getLocalStream()
    const remoteStream = webrtc.getRemoteStream()

    if (localVideo && localStream) {
      localVideo.srcObject = localStream
    }
    if (remoteVideo && remoteStream) {
      remoteVideo.srcObject = remoteStream
    }

    // Game Logic Map
    const games: any = {
      'tictactoe': initTicTacToe,
      'truth-or-dare': initTruthOrDare,
      'would-you-rather': initWouldYouRather
    }

    if (games[gameId]) {
      games[gameId](container, webrtc)
      if (gameId === 'tictactoe') {
        webrtc.sendGameRequestState(gameId)
      }
    } else {
      container.innerHTML = '<p class="text-white text-center">Game not found</p>'
    }

    // Chat handling
    const chatInput = document.getElementById('gameChatInput') as HTMLInputElement
    const sendBtn = document.getElementById('gameSendBtn')

    // We can reuse chat logic or simply send messages
    if (sendBtn && chatInput) {
      const send = () => {
        if (chatInput.value.trim()) {
          webrtc.sendMessage(chatInput.value)
          chatInput.value = ''
        }
      }
      sendBtn.onclick = send
      chatInput.onkeydown = (e) => { if (e.key === 'Enter') send() }
    }

    // Handle game end
    webrtc.off('game-ended')
    webrtc.on('game-ended', () => {
      alert('Partner left the game')
      window.navigateTo('/chat')
    })

  } catch (err) {
    console.error('Failed to init game:', err)
  }
}

// ==================== TIC TAC TOE ====================
function initTicTacToe(container: HTMLElement, webrtc: any) {
  let board = Array(9).fill(null)
  let mySymbol = ''
  let isMyTurn = false
  let gameOver = false

  // Render Board
  const render = () => {
    const cells = board.map((cell, i) => `
      <button data-index="${i}" class="cell flex items-center justify-center rounded-xl bg-background-dark border border-white/5 hover:bg-white/5 transition-colors aspect-square ${cell || !isMyTurn ? 'cursor-default' : 'cursor-pointer'}">
        ${cell === 'X' ? '<span class="material-symbols-outlined text-primary text-5xl">close</span>' :
        cell === 'O' ? '<span class="material-symbols-outlined text-white text-5xl">radio_button_unchecked</span>' : ''}
      </button>
    `).join('')

    // Debug Overlay Logic
    const myId = webrtc.getSocketId()
    const debugHTML = `
      <div class="fixed bottom-0 left-0 z-50 w-full p-2 text-[10px] text-white/50 font-mono text-center bg-black/80 backdrop-blur">
        ID: ${myId?.substr(0, 4)}... | Sym: ${mySymbol || '?'} | Turn: ${isMyTurn} | State: ${!!board}
      </div>
    `

    container.innerHTML = `
      <div class="flex justify-center mb-6">
        <div class="flex items-center gap-2 px-4 py-2 rounded-full ${isMyTurn ? 'bg-primary/20 border-primary/30' : 'bg-white/5 border-white/10'} border transition-colors">
          <span class="material-symbols-outlined ${isMyTurn ? 'text-primary' : 'text-white/40'} text-xl">play_circle</span>
          <span class="${isMyTurn ? 'text-primary' : 'text-white/40'} font-bold text-sm">${isMyTurn ? `Your Turn (${mySymbol})` : `Opponent Turn`}</span>
        </div>
      </div>
      <div class="aspect-square w-full max-w-[340px] mx-auto grid grid-cols-3 gap-3 p-3 bg-surface-dark/80 backdrop-blur-xl rounded-2xl border border-white/5 shadow-2xl">
        ${cells}
      </div>
      <div class="mt-6 text-center">
        <button id="resetGameBtn" class="hidden px-4 py-2 bg-white/10 rounded-full text-white text-sm font-medium hover:bg-white/20">Play Again</button>
      </div>
      ${debugHTML}
    `

    // Bind events
    if (!gameOver && isMyTurn) {
      container.querySelectorAll('.cell').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-index') || '0')
          // Optimistic local check to prevent spam
          if (!board[idx]) {
            makeMove(idx)
          }
        })
      })
    }

    // Reset
    const reset = document.getElementById('resetGameBtn')
    if (reset) reset.onclick = () => {
      webrtc.sendGameMove('tictactoe', { type: 'reset' })
    }
  }

  const makeMove = (index: number) => {
    // Only send move, let server update state
    console.log('👉 Sending move:', index)
    webrtc.sendGameMove('tictactoe', { type: 'move', index })
  }

  webrtc.on('game-state', (payload: any) => {
    console.log('📥 Received game state:', payload)
    if (payload.gameId !== 'tictactoe') return
    const state = payload.state

    board = state.board
    const myId = webrtc.getSocketId()
    console.log('🆔 My ID:', myId, 'Current Turn:', state.turn)

    if (state.players && myId) {
      mySymbol = state.players[myId] || ''
    }

    if (state.turn && myId) {
      isMyTurn = state.turn === myId
      console.log('⏱️ Is My Turn:', isMyTurn)
    }

    gameOver = state.isOver

    render()

    // Toast Notification System
    const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
      const toast = document.createElement('div')
      const colors = {
        success: 'bg-primary text-background-dark border-primary',
        error: 'bg-danger text-white border-danger',
        info: 'bg-surface-light text-white border-white/10'
      }
      toast.className = `fixed top-24 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full shadow-2xl border ${colors[type]} font-bold text-sm animate-bounce-in flex items-center gap-2 pointer-events-none`
      toast.innerHTML = `
        <span class="material-symbols-outlined text-[18px]">${type === 'success' ? 'check_circle' : type === 'error' ? 'error' : 'info'}</span>
        <span>${message}</span>
      `
      document.body.appendChild(toast)
      setTimeout(() => {
        toast.style.opacity = '0'
        toast.style.transform = 'translate(-50%, -20px)'
        setTimeout(() => toast.remove(), 300)
      }, 3000)
    }

    if (gameOver) {
      // Delay toast slightly
      setTimeout(() => {
        if (state.winner === myId) showToast('You Won! 🎉', 'success')
        else if (state.winner === 'draw') showToast('It\'s a Draw! 🤝', 'info')
        else showToast('You Lost! 💀', 'error')

        const resetBtn = document.getElementById('resetGameBtn')
        if (resetBtn) {
          resetBtn.classList.remove('hidden')
          resetBtn.classList.add('animate-pulse')
        }
      }, 500)
    }
  })

  // Initial render
  render()

  // Robustness: Retry hydration if needed
  let retryCount = 0
  const retryInterval = setInterval(() => {
    // If we haven't received our symbol or state seems empty/default
    if ((!mySymbol && retryCount < 5)) {
      console.log('🔄 Retrying state request...')
      webrtc.sendGameRequestState('tictactoe')
      retryCount++
    } else {
      clearInterval(retryInterval)
    }
  }, 1000)
}

// ==================== TRUTH OR DARE ====================
function initTruthOrDare(container: HTMLElement, webrtc: any) {
  const QUESTIONS = [
    { type: 'Truth', text: 'What is your biggest fear?' },
    { type: 'Dare', text: 'Do 10 pushups on camera.' },
    { type: 'Truth', text: 'Who was your first crush?' },
    { type: 'Dare', text: 'Sing a song loudly.' },
    { type: 'Truth', text: 'Have you ever lied to get out of trouble?' },
    { type: 'Dare', text: 'Balance something on your head for 10 seconds.' }
  ]

  let currentCard: any = null

  const render = () => {
    container.innerHTML = `
      <div class="flex flex-col items-center gap-6">
        ${currentCard ? `
          <div class="w-full bg-surface-dark border border-white/10 rounded-2xl p-8 text-center animate-slide-up shadow-2xl">
             <span class="inline-block px-3 py-1 rounded-full bg-${currentCard.type === 'Truth' ? 'accent-blue' : 'accent-red'}/20 text-${currentCard.type === 'Truth' ? 'accent-blue' : 'accent-red'} text-sm font-bold mb-4">
               ${currentCard.type}
             </span>
             <h3 class="text-white text-2xl font-bold leading-tight mb-2">${currentCard.text}</h3>
             <p class="text-white/40 text-sm">Your turn to answer!</p>
          </div>
        ` : `
          <div class="w-full bg-surface-dark/50 border border-white/5 rounded-2xl p-12 text-center">
             <p class="text-white/40">Tap a button to challenge your partner!</p>
          </div>
        `}

    <div class="grid grid-cols-2 gap-4 w-full">
      <button id="truthBtn" class="bg-accent-blue/10 hover:bg-accent-blue/20 text-accent-blue border border-accent-blue/20 rounded-xl py-4 font-bold text-lg transition-all active:scale-95">
        Truth
        </button>
        <button id="dareBtn" class="bg-accent-rose/10 hover:bg-accent-rose/20 text-accent-rose border border-accent-rose/20 rounded-xl py-4 font-bold text-lg transition-all active:scale-95">
          Dare
          </button>
          </div>
          </div>
            `

    document.getElementById('truthBtn')!.onclick = () => sendChallenge('Truth')
    document.getElementById('dareBtn')!.onclick = () => sendChallenge('Dare')
  }

  const sendChallenge = (type: string) => {
    const relevant = QUESTIONS.filter(q => q.type === type)
    const q = relevant[Math.floor(Math.random() * relevant.length)]
    webrtc.sendGameMove('truth-or-dare', { type: 'challenge', card: q })
    // Validating generic type usage for webrtc
    // Simulating local "sent" state or waiting? Usually you pick for PARTNER.
    // Let's say I pick for partner.
    container.innerHTML += `<p class="mt-4 text-center text-white/50 animate-pulse">Waiting for partner...</p>`
  }

  webrtc.on('game-move', (gameId: string, move: any) => {
    if (gameId !== 'truth-or-dare') return
    if (move.type === 'challenge') {
      currentCard = move.card
      render()
    }
  })

  render()
}

// ==================== WOULD YOU RATHER ====================
function initWouldYouRather(container: HTMLElement, webrtc: any) {
  const PAIRS = [
    ['Be invisible', 'Can fly'],
    ['Explore space', 'Explore the ocean'],
    ['Always be cold', 'Always be hot'],
    ['Give up phone', 'Give up internet'],
    ['Smartest person', 'Richest person']
  ]

  let currentPair: string[] | null = null
  let myChoice = -1
  let partnerChoice = -1

  const render = () => {
    container.innerHTML = `
            <div class="flex flex-col gap-4 w-full h-full justify-center">
                ${currentPair ? `
                    <button id="optA" class="${myChoice === 0 ? 'bg-primary text-background-dark' : 'bg-surface-dark text-white'} w-full p-6 rounded-2xl border border-white/10 font-bold text-xl transition-all hover:scale-[1.02] active:scale-95 shadow-lg relative overflow-hidden group">
                       ${currentPair[0]}
                       ${partnerChoice === 0 ? '<div class="absolute right-4 top-1/2 -translate-y-1/2 size-8 bg-white/20 rounded-full flex items-center justify-center"><span class="material-symbols-outlined text-sm">person</span></div>' : ''}
                    </button>
                    
                    <div class="flex items-center justify-center gap-4 text-white/20 font-bold text-sm">OR</div>
                    
                    <button id="optB" class="${myChoice === 1 ? 'bg-primary text-background-dark' : 'bg-surface-dark text-white'} w-full p-6 rounded-2xl border border-white/10 font-bold text-xl transition-all hover:scale-[1.02] active:scale-95 shadow-lg relative overflow-hidden">
                       ${currentPair[1]}
                       ${partnerChoice === 1 ? '<div class="absolute right-4 top-1/2 -translate-y-1/2 size-8 bg-white/20 rounded-full flex items-center justify-center"><span class="material-symbols-outlined text-sm">person</span></div>' : ''}
                    </button>
                    
                    <button id="nextQ" class="mt-8 mx-auto flex items-center gap-2 text-white/40 hover:text-white px-4 py-2 bg-white/5 rounded-full text-sm">
                        <span class="material-symbols-outlined">refresh</span> Next Question
                    </button>
                ` : `
                    <div class="text-center p-8 bg-surface-dark rounded-2xl border border-white/5">
                        <span class="material-symbols-outlined text-5xl text-accent-teal mb-4">thumbs_up_down</span>
                        <h3 class="text-2xl font-bold text-white mb-2">Would You Rather?</h3>
                        <button id="startBtn" class="mt-4 bg-primary text-background-dark px-6 py-3 rounded-xl font-bold hover:bg-primary-dark">Start</button>
                    </div>
                `}
            </div>
        `

    if (currentPair) {
      document.getElementById('optA')!.onclick = () => choose(0)
      document.getElementById('optB')!.onclick = () => choose(1)
      document.getElementById('nextQ')!.onclick = next
    } else {
      document.getElementById('startBtn')!.onclick = next
    }
  }

  const choose = (idx: number) => {
    myChoice = idx
    webrtc.sendGameMove('would-you-rather', { type: 'choice', idx })
    render()
  }

  const next = () => {
    const pair = PAIRS[Math.floor(Math.random() * PAIRS.length)]
    webrtc.sendGameMove('would-you-rather', { type: 'new', pair })
    // Optimistic update
    currentPair = pair
    myChoice = -1
    partnerChoice = -1
    render()
  }

  webrtc.on('game-move', (gameId: string, move: any) => {
    if (gameId !== 'would-you-rather') return

    if (move.type === 'new') {
      currentPair = move.pair
      myChoice = -1
      partnerChoice = -1
      render()
    } else if (move.type === 'choice') {
      partnerChoice = move.idx
      render()
    }
  })

  render()
}
