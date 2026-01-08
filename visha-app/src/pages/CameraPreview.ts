// Self Camera Preview Page - with real camera

export default function CameraPreview(): string {
  // Initialize camera on page load
  setTimeout(() => {
    initCameraPreview()
  }, 100)

  return `
    <div class="relative h-screen w-full flex flex-col justify-between overflow-hidden">
      <!-- Background Video Feed -->
      <div class="absolute inset-0 z-0 bg-background-dark">
        <video id="localVideo" autoplay muted playsinline class="w-full h-full object-cover"></video>
        <!-- Gradient Overlays for Readability -->
        <div class="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/70 to-transparent pointer-events-none"></div>
        <div class="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-background-dark via-background-dark/80 to-transparent pointer-events-none"></div>
      </div>

      <!-- Top Navigation Bar -->
      <div class="relative z-20 flex items-center justify-between p-4 pt-12">
        <button onclick="navigateTo('/auth')" class="btn-icon">
          <span class="material-symbols-outlined text-[24px]">close</span>
        </button>
        <div class="flex gap-3">
          <div class="flex items-center gap-1.5 rounded-full bg-black/20 backdrop-blur-md px-3 py-1.5 border border-white/5">
            <div class="h-2 w-2 rounded-full bg-primary animate-pulse"></div>
            <span class="text-xs font-medium text-white/90">Live Preview</span>
          </div>
          <button class="btn-icon">
            <span class="material-symbols-outlined text-[24px]">tune</span>
          </button>
        </div>
      </div>

      <!-- Main Content Area -->
      <div class="relative z-20 flex flex-col items-center justify-end w-full pb-8 px-4 gap-6">
        <!-- Helper Text Bubble -->
        <div class="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/5 shadow-sm">
          <p class="text-white text-sm font-medium text-center">✨ You look great! Ready to meet someone new?</p>
        </div>

        <!-- Floating Control Pill -->
        <div class="flex items-center gap-2 p-1.5 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 shadow-lg">
          <!-- Mic Toggle -->
          <button id="micToggle" class="group relative flex h-14 w-14 items-center justify-center rounded-full transition-all hover:bg-white/10 active:bg-white/20">
            <span class="material-symbols-outlined text-white group-hover:text-primary transition-colors text-[24px]">mic</span>
            <span class="absolute top-3 right-3 h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_rgba(43,238,108,0.8)]"></span>
          </button>
          <div class="h-8 w-px bg-white/10"></div>
          <!-- Camera Toggle -->
          <button id="camToggle" class="group relative flex h-14 w-14 items-center justify-center rounded-full transition-all hover:bg-white/10 active:bg-white/20">
            <span class="material-symbols-outlined filled text-white group-hover:text-primary transition-colors text-[24px]">videocam</span>
            <span class="absolute top-3 right-3 h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_rgba(43,238,108,0.8)]"></span>
          </button>
          <div class="h-8 w-px bg-white/10"></div>
          <!-- Flip Camera -->
          <button id="flipCamera" class="group flex h-14 w-14 items-center justify-center rounded-full transition-all hover:bg-white/10 active:bg-white/20">
            <span class="material-symbols-outlined text-white group-active:rotate-180 transition-transform duration-500 text-[24px]">flip_camera_ios</span>
          </button>
        </div>

        <!-- Primary Action Button -->
        <button id="startChatBtn" class="group relative flex w-full max-w-[400px] cursor-pointer items-center justify-center overflow-hidden rounded-2xl h-14 bg-primary hover:bg-primary-dark active:scale-[0.98] transition-all duration-200 shadow-glow hover:shadow-glow-lg">
          <div class="flex items-center gap-2 relative z-10">
            <span class="text-background-dark text-lg font-bold leading-normal tracking-wide">Start Chatting</span>
            <span class="material-symbols-outlined text-background-dark text-[22px] group-hover:translate-x-1 transition-transform">chat_bubble</span>
          </div>
        </button>

        <!-- Safe Area Spacer -->
        <div class="h-1 w-full"></div>
      </div>
    </div>
  `
}

// Initialize camera preview
async function initCameraPreview() {
  const video = document.getElementById('localVideo') as HTMLVideoElement
  if (!video) return

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
      audio: true
    })

    video.srcObject = stream

      // Store stream globally for later use
      ; (window as any).localStream = stream

    // Setup button handlers
    setupMediaControls(stream)
  } catch (err) {
    console.error('Camera access denied:', err)
    video.style.display = 'none'
  }
}

function setupMediaControls(stream: MediaStream) {
  const micToggle = document.getElementById('micToggle')
  const camToggle = document.getElementById('camToggle')
  const startBtn = document.getElementById('startChatBtn')

  if (micToggle) {
    micToggle.onclick = () => {
      const audioTrack = stream.getAudioTracks()[0]
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled
        const icon = micToggle.querySelector('.material-symbols-outlined')
        const dot = micToggle.querySelector('.bg-primary')
        if (icon) icon.textContent = audioTrack.enabled ? 'mic' : 'mic_off'
        if (dot) (dot as HTMLElement).style.display = audioTrack.enabled ? 'block' : 'none'
      }
    }
  }

  if (camToggle) {
    camToggle.onclick = () => {
      const videoTrack = stream.getVideoTracks()[0]
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled
        const icon = camToggle.querySelector('.material-symbols-outlined')
        const dot = camToggle.querySelector('.bg-primary')
        if (icon) icon.textContent = videoTrack.enabled ? 'videocam' : 'videocam_off'
        if (dot) (dot as HTMLElement).style.display = videoTrack.enabled ? 'block' : 'none'
      }
    }
  }

  if (startBtn) {
    startBtn.onclick = () => {
      window.navigateTo('/chat')
    }
  }
}
