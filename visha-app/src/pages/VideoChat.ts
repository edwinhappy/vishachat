// Video Chat Screen - Active Call with WebRTC

export default function VideoChat(): string {
  // Initialize WebRTC connection after page loads
  setTimeout(() => {
    initVideoChat()
  }, 100)

  return `
    <div class="relative w-full h-screen flex flex-col overflow-hidden">
      <!-- Background Video (Stranger) -->
      <div class="absolute inset-0 w-full h-full z-0 bg-surface-darker">
        <video id="remoteVideo" autoplay playsinline class="w-full h-full object-cover"></video>
        <!-- Fallback when no remote stream -->
        <div id="waitingOverlay" class="absolute inset-0 bg-gradient-to-br from-accent-purple/10 via-surface-dark to-accent-teal/10 flex flex-col items-center justify-center">
          <div class="size-20 rounded-full bg-surface-dark/50 border border-white/10 flex items-center justify-center mb-4 animate-pulse">
            <span class="material-symbols-outlined text-white/40" style="font-size: 48px;">person_search</span>
          </div>
          <p id="statusText" class="text-white/60 text-lg font-medium">Finding someone...</p>
          <div class="mt-4 flex gap-1">
            <div class="size-2 rounded-full bg-primary animate-bounce" style="animation-delay: 0s"></div>
            <div class="size-2 rounded-full bg-primary animate-bounce" style="animation-delay: 0.1s"></div>
            <div class="size-2 rounded-full bg-primary animate-bounce" style="animation-delay: 0.2s"></div>
          </div>
        </div>
        <!-- Gradient Overlay for readability -->
        <div class="absolute inset-0 video-gradient pointer-events-none"></div>
      </div>

      <!-- Game Invite Modal -->
      <div id="gameInviteModal" class="hidden absolute inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center">
        <div class="bg-surface-dark rounded-2xl p-6 text-center max-w-sm mx-4 border border-white/10 shadow-2xl animate-fade-in">
          <div class="size-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
            <span class="material-symbols-outlined text-primary text-3xl">sports_esports</span>
          </div>
          <h3 class="text-white text-xl font-bold mb-2">Game Invite!</h3>
          <p class="text-white/60 text-sm mb-2">Your partner wants to play:</p>
          <p id="gameInviteName" class="text-primary text-lg font-bold mb-6">Tic-Tac-Toe</p>
          <div class="flex gap-3 justify-center">
            <button id="declineGameBtn" class="flex-1 h-12 rounded-xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-all active:scale-95">
              Decline
            </button>
            <button id="acceptGameBtn" class="flex-1 h-12 rounded-xl bg-primary text-background-dark font-bold shadow-glow hover:bg-primary-dark transition-all active:scale-95">
              Play!
            </button>
          </div>
        </div>
      </div>

      <!-- Top Area: Safe Zone & Controls -->
      <div class="absolute top-0 left-0 w-full z-30 pt-safe">
        <div class="flex items-start justify-between p-4 pt-12 md:pt-6">
          <!-- Top Left: Game Button -->
          <button onclick="navigateTo('/games')" class="glass-panel group flex items-center justify-center gap-2 h-10 px-4 rounded-full hover:bg-surface-dark/80 active:scale-95 transition-all duration-200">
            <span class="material-symbols-outlined text-primary group-hover:animate-bounce" style="font-size: 20px;">sports_esports</span>
            <span class="text-sm font-bold tracking-wide text-white">Game</span>
          </button>
          
          <!-- Top Center: Connection Status -->
          <div id="connectionStatus" class="glass-panel px-3 py-1 rounded-full flex items-center gap-2">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
            </span>
            <span class="text-[10px] font-semibold uppercase tracking-wider text-white/80">Connecting</span>
          </div>
          
          <!-- Online count -->
          <div class="glass-panel px-3 py-1 rounded-full">
            <span id="onlineCount" class="text-xs font-medium text-white/70">0 online</span>
          </div>
        </div>
      </div>

      <!-- Floating Self View (Top Right) -->
      <div class="absolute top-20 right-4 z-40 w-[100px] h-[150px] md:w-[120px] md:h-[180px] rounded-xl overflow-hidden shadow-2xl border-2 border-white/20 bg-background-dark">
        <video id="localVideo" autoplay muted playsinline class="w-full h-full object-cover"></video>
        <div class="absolute bottom-2 left-0 w-full flex justify-center">
          <div id="micIndicator" class="bg-black/50 backdrop-blur-sm rounded-full p-1">
            <span class="material-symbols-outlined text-white text-[14px] block">mic</span>
          </div>
        </div>
      </div>

      <!-- Chat Overlay Area -->
      <div id="chatContainer" class="absolute bottom-32 left-0 w-full px-4 z-20 pointer-events-none">
        <div id="chatMessages" class="flex flex-col items-start gap-2 max-w-[80%] md:max-w-[50%]">
          <!-- Messages will be inserted here -->
        </div>
      </div>

      <!-- Bottom Controls Dock -->
      <div class="absolute bottom-0 left-0 w-full z-30 pb-safe">
        <div class="flex items-end justify-between px-4 pb-6 pt-4 gap-3">
          <!-- Left Group: Media Controls -->
          <div class="flex items-center gap-2">
            <!-- Mic Toggle -->
            <button id="micToggle" aria-label="Toggle Microphone" class="glass-panel w-12 h-12 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors relative">
              <span class="material-symbols-outlined" style="font-size: 22px;">mic</span>
              <span id="micIndicatorDot" class="absolute top-1 right-1 size-2 rounded-full bg-primary"></span>
            </button>
            <!-- Camera Toggle -->
            <button id="camToggle" aria-label="Toggle Camera" class="glass-panel w-12 h-12 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors relative">
              <span class="material-symbols-outlined" style="font-size: 22px;">videocam</span>
              <span id="camIndicatorDot" class="absolute top-1 right-1 size-2 rounded-full bg-primary"></span>
            </button>
            <!-- Report -->
            <button aria-label="Report User" class="glass-panel w-12 h-12 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-danger/20 hover:border-danger/30 transition-colors">
              <span class="material-symbols-outlined" style="font-size: 22px;">flag</span>
            </button>
          </div>

          <!-- Center: Chat Input -->
          <div class="hidden md:flex glass-panel h-12 px-4 rounded-full items-center gap-2 flex-1 max-w-xs mx-4">
            <input id="chatInput" type="text" placeholder="Say something..." class="bg-transparent border-none outline-none text-white text-sm flex-1 placeholder:text-white/40" />
            <button id="sendMsgBtn" class="text-primary hover:text-primary-dark">
              <span class="material-symbols-outlined" style="font-size: 20px;">send</span>
            </button>
          </div>

          <!-- Right Group: Actions (End, Next) -->
          <div class="flex items-center gap-3">
            <!-- End Button -->
            <button id="endCallBtn" class="glass-panel h-14 px-6 rounded-2xl flex items-center gap-2 text-white hover:bg-danger/20 hover:text-danger hover:border-danger/50 transition-all active:scale-95">
              <span class="material-symbols-outlined filled" style="font-size: 24px;">call_end</span>
              <span class="text-sm font-bold hidden sm:block">End</span>
            </button>
            
            <!-- Next Button (Primary) -->
            <button id="nextBtn" class="relative h-14 pl-6 pr-8 rounded-2xl bg-primary text-background-dark flex items-center gap-3 shadow-glow hover:shadow-glow-lg hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden group">
              <div class="absolute inset-0 bg-white/20 translate-x-[-100%] skew-x-[-15deg] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>
              <span class="text-lg font-bold tracking-tight relative z-10">Next</span>
              <span class="material-symbols-outlined relative z-10" style="font-size: 28px;">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `
}

// Initialize video chat with WebRTC
async function initVideoChat() {
  const localVideo = document.getElementById('localVideo') as HTMLVideoElement
  const remoteVideo = document.getElementById('remoteVideo') as HTMLVideoElement
  const waitingOverlay = document.getElementById('waitingOverlay')
  const statusText = document.getElementById('statusText')
  const connectionStatus = document.getElementById('connectionStatus')
  const onlineCountEl = document.getElementById('onlineCount')
  const chatMessages = document.getElementById('chatMessages')
  const chatInput = document.getElementById('chatInput') as HTMLInputElement
  const sendMsgBtn = document.getElementById('sendMsgBtn')
  const endCallBtn = document.getElementById('endCallBtn')
  const nextBtn = document.getElementById('nextBtn')

  // Dynamic import of WebRTC client
  let webrtc: typeof import('../lib/webrtc.js')

  try {
    webrtc = await import('../lib/webrtc.js')
    console.log('✅ WebRTC module loaded')

    // FIRST: Get local stream (this sets it in the WebRTC module)
    if (statusText) statusText.textContent = 'Accessing camera...'
    const localStream = await webrtc.getLocalStream()
    console.log('✅ Local stream acquired')

    // Show local video
    if (localVideo && localStream) {
      localVideo.srcObject = localStream
    }

    // Setup mic and camera toggles
    const micToggle = document.getElementById('micToggle')
    const camToggle = document.getElementById('camToggle')
    const micIndicatorDot = document.getElementById('micIndicatorDot')
    const camIndicatorDot = document.getElementById('camIndicatorDot')

    let isMicOn = true
    let isCamOn = true

    if (micToggle) {
      micToggle.onclick = () => {
        const audioTrack = localStream.getAudioTracks()[0]
        if (audioTrack) {
          isMicOn = !isMicOn
          audioTrack.enabled = isMicOn
          const icon = micToggle.querySelector('.material-symbols-outlined')
          if (icon) icon.textContent = isMicOn ? 'mic' : 'mic_off'
          if (micIndicatorDot) {
            micIndicatorDot.style.backgroundColor = isMicOn ? '#2bee6c' : '#ef4444'
          }
          micToggle.classList.toggle('bg-danger/20', !isMicOn)
          console.log('🎤 Mic:', isMicOn ? 'ON' : 'OFF')
        }
      }
    }

    if (camToggle) {
      camToggle.onclick = () => {
        const videoTrack = localStream.getVideoTracks()[0]
        if (videoTrack) {
          isCamOn = !isCamOn
          videoTrack.enabled = isCamOn
          const icon = camToggle.querySelector('.material-symbols-outlined')
          if (icon) icon.textContent = isCamOn ? 'videocam' : 'videocam_off'
          if (camIndicatorDot) {
            camIndicatorDot.style.backgroundColor = isCamOn ? '#2bee6c' : '#ef4444'
          }
          camToggle.classList.toggle('bg-danger/20', !isCamOn)
          console.log('📹 Camera:', isCamOn ? 'ON' : 'OFF')
        }
      }
    }

    // SECOND: Initialize socket connection  
    if (statusText) statusText.textContent = 'Connecting to server...'
    await webrtc.initSocket()
    console.log('✅ Socket connected')

    // Event: Online count update
    webrtc.on('online-count', (count: number) => {
      if (onlineCountEl) onlineCountEl.textContent = `${count} online`
    })

    // Event: Queue joined
    webrtc.on('queue-joined', (position: number) => {
      console.log('📍 Queue position:', position)
      if (statusText) statusText.textContent = `In queue (${position})...`
      updateConnectionStatus('searching')
    })

    // Event: Match found
    webrtc.on('match-found', (partnerId: string) => {
      console.log('🎉 Match found:', partnerId)
      if (statusText) statusText.textContent = 'Match found! Connecting...'
      updateConnectionStatus('connecting')
    })

    // Event: Remote stream received
    webrtc.on('remote-stream', (stream: MediaStream) => {
      console.log('📹 Remote stream received')
      if (remoteVideo) {
        remoteVideo.srcObject = stream
        if (waitingOverlay) waitingOverlay.style.display = 'none'
      }
    })

    // Event: Call connected
    webrtc.on('call-connected', () => {
      console.log('✅ Call connected!')
      updateConnectionStatus('connected')
      if (waitingOverlay) waitingOverlay.style.display = 'none'
    })

    // Event: Peer left
    webrtc.on('peer-left', () => {
      console.log('👋 Peer left')
      if (remoteVideo) remoteVideo.srcObject = null
      if (waitingOverlay) waitingOverlay.style.display = 'flex'
      if (statusText) statusText.textContent = 'Partner disconnected. Finding new match...'
      updateConnectionStatus('searching')
      // Auto-rejoin queue
      webrtc.joinQueue()
    })

    // Event: Chat message received
    webrtc.on('chat-message', (message: string) => {
      addChatMessage(message, false)
    })

    // Button handlers
    if (endCallBtn) {
      endCallBtn.onclick = () => {
        webrtc.endCall()
        webrtc.stopLocalStream()
        window.navigateTo('/')
      }
    }

    if (nextBtn) {
      nextBtn.onclick = () => {
        console.log('⏭️ Next button clicked')
        if (remoteVideo) remoteVideo.srcObject = null
        if (waitingOverlay) waitingOverlay.style.display = 'flex'
        if (statusText) statusText.textContent = 'Finding someone new...'
        updateConnectionStatus('searching')
        webrtc.nextMatch()
      }
    }

    if (sendMsgBtn && chatInput) {
      const sendMessage = () => {
        const msg = chatInput.value.trim()
        if (msg) {
          webrtc.sendMessage(msg)
          addChatMessage(msg, true)
          chatInput.value = ''
        }
      }
      sendMsgBtn.onclick = sendMessage
      chatInput.onkeydown = (e) => {
        if (e.key === 'Enter') sendMessage()
      }
    }

    // Game invite handlers
    const gameInviteModal = document.getElementById('gameInviteModal')
    const gameInviteName = document.getElementById('gameInviteName')
    const acceptGameBtn = document.getElementById('acceptGameBtn')
    const declineGameBtn = document.getElementById('declineGameBtn')
    let pendingGameId: string | null = null

    const GAME_NAMES: Record<string, string> = {
      'tictactoe': 'Tic-Tac-Toe',
      'truth-or-dare': 'Truth or Dare',
      'would-you-rather': 'Would You Rather'
    }

    webrtc.on('game-invite', (gameId: string) => {
      console.log('🎮 Game invite received:', gameId)
      pendingGameId = gameId
      if (gameInviteModal) gameInviteModal.classList.remove('hidden')
      if (gameInviteName) gameInviteName.textContent = GAME_NAMES[gameId] || gameId
    })

    if (acceptGameBtn) {
      acceptGameBtn.onclick = () => {
        if (pendingGameId) {
          webrtc.acceptGame(pendingGameId)
          if (gameInviteModal) gameInviteModal.classList.add('hidden')
        }
      }
    }

    if (declineGameBtn) {
      declineGameBtn.onclick = () => {
        if (pendingGameId) {
          webrtc.declineGame(pendingGameId)
          if (gameInviteModal) gameInviteModal.classList.add('hidden')
          pendingGameId = null
        }
      }
    }

    webrtc.on('game-start', (gameId: string) => {
      console.log('🎮 Game starting:', gameId)
        ; (window as any).activeGameId = gameId
      window.navigateTo('/game')
    })

    // THIRD: Check call status or Join Queue
    if (webrtc.isInCall() && webrtc.getRemoteStream()) {
      console.log('🔄 Restoring active video call...')
      if (waitingOverlay) {
        waitingOverlay.classList.add('hidden')
        waitingOverlay.style.display = 'none' // Ensure hidden
      }
      if (statusText) statusText.textContent = 'Connected'
      updateConnectionStatus('connected')

      // Restore remote video
      const remoteStream = webrtc.getRemoteStream()
      if (remoteVideo && remoteStream) {
        remoteVideo.srcObject = remoteStream
      }
    } else {
      // Join queue if not in call
      if (statusText) statusText.textContent = 'Finding someone...'
      updateConnectionStatus('searching')
      webrtc.joinQueue()
      console.log('✅ Joined queue')
    }

  } catch (err) {
    console.error('❌ WebRTC init failed:', err)
    if (statusText) statusText.textContent = 'Connection failed. Please refresh.'
  }

  function updateConnectionStatus(status: 'searching' | 'connecting' | 'connected') {
    if (!connectionStatus) return
    const dot = connectionStatus.querySelector('.relative.flex.h-2.w-2 > span:last-child')
    const pingDot = connectionStatus.querySelector('.animate-ping')
    const text = connectionStatus.querySelector('span:last-child')

    const colors: Record<string, string> = {
      searching: 'bg-amber-400',
      connecting: 'bg-blue-400',
      connected: 'bg-primary'
    }
    const labels: Record<string, string> = {
      searching: 'Searching',
      connecting: 'Connecting',
      connected: 'Live'
    }

    if (dot) {
      dot.className = `relative inline-flex rounded-full h-2 w-2 ${colors[status]}`
    }
    if (pingDot) {
      (pingDot as HTMLElement).className = `animate-ping absolute inline-flex h-full w-full rounded-full ${colors[status]} opacity-75`
    }
    if (text) text.textContent = labels[status]
  }

  function addChatMessage(message: string, isMine: boolean) {
    if (!chatMessages) return
    const div = document.createElement('div')
    div.className = `glass-panel px-4 py-2 rounded-2xl ${isMine ? 'rounded-tr-sm self-end bg-primary/20' : 'rounded-tl-sm'} animate-fade-in`
    div.innerHTML = `<p class="text-sm font-medium text-white/90">${escapeHtml(message)}</p>`
    chatMessages.appendChild(div)
    // Keep only last 5 messages
    while (chatMessages.children.length > 5) {
      chatMessages.removeChild(chatMessages.children[0])
    }
  }

  function escapeHtml(text: string): string {
    const div = document.createElement('div')
    div.textContent = text
    return div.innerHTML
  }
}
