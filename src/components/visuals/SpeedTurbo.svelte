<div class="relative w-full h-40 flex items-center justify-center overflow-hidden">
  <div class="absolute inset-0 flex justify-center items-center opacity-20">
    <div class="w-[200%] h-1 bg-white rotate-45 translate-y-[-20px] animate-slide"></div>
    <div class="w-[200%] h-1 bg-white rotate-45 translate-y-[20px] animate-slide" style="animation-delay: 0.2s"></div>
  </div>
  
  <svg viewBox="0 0 200 200" class="w-32 h-32 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] z-10">
    <path d="M110 20 L60 100 L95 100 L85 180 L145 90 L105 90 L110 20Z" 
          fill="white" stroke="#FF6B00" stroke-width="2">
      <animate attributeName="fill" values="white;#FF6B00;white" dur="0.5s" repeatCount="indefinite" />
    </path>
  </svg>
</div>

<style>
  @keyframes slide {
    0% { transform: translateX(-100%) rotate(-45deg); }
    100% { transform: translateX(100%) rotate(-45deg); }
  }
  .animate-slide {
    animation: slide 1s linear infinite;
  }
</style>
