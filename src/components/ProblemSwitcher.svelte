<script>
  import { onMount } from "svelte";
  import { animate } from "motion";
  import BrainGlitch from "./visuals/BrainGlitch.svelte";
  import SpeedTurbo from "./visuals/SpeedTurbo.svelte";

  let activeTab = "memory"; // 'memory' or 'time'

  function switchTab(tab) {
    activeTab = tab;
    
    // Animation seulement si l'élément existe
    const card = document.querySelector(".problem-card");
    if (card) {
      animate(card, { scale: [0.95, 1], opacity: [0.9, 1] }, { duration: 0.3 });
    }
  }

  onMount(() => {
    // Animation d'entrée initiale
    const card = document.querySelector(".problem-card");
    if (card) {
      animate(card, { opacity: [0, 1], y: [10, 0] }, { duration: 0.4 });
    }
  });
</script>

<section class="px-6 py-12 max-w-md mx-auto">
  <h2 class="text-2xl font-bold text-center mb-8">
    Quel est ton plus grand ennemi ?
  </h2>

  <!-- Toggle Switch -->
  <div class="flex bg-white/5 p-1 rounded-2xl mb-8 border border-white/10 relative">
    <div class="absolute top-1 bottom-1 rounded-xl bg-kurama-card border border-white/10 shadow-sm transition-all duration-300 ease-out w-[calc(50%-4px)]"
         style="left: {activeTab === 'memory' ? '4px' : 'calc(50% + 0px)'}">
    </div>
    
    <button
      class="flex-1 py-3 px-4 rounded-xl font-bold text-sm z-10 transition-colors {activeTab === 'memory' ? 'text-white' : 'text-gray-400'}"
      onclick={() => switchTab("memory")}
    >
      🧠 Mémoire
    </button>
    <button
      class="flex-1 py-3 px-4 rounded-xl font-bold text-sm z-10 transition-colors {activeTab === 'time' ? 'text-white' : 'text-gray-400'}"
      onclick={() => switchTab("time")}
    >
      ⏳ Temps
    </button>
  </div>

  <!-- Content -->
  <div class="problem-card bg-kurama-card border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative min-h-[340px]">
    {#if activeTab === "memory"}
      <div class="bg-gradient-to-b from-black/40 to-transparent pt-4">
        <BrainGlitch />
      </div>
      
      <div class="p-6 pt-2 relative z-10">
        <h3 class="text-xl font-bold mb-2 text-white leading-tight">
          Tu apprends, <span class="text-red-500">tu oublies.</span>
        </h3>
        <p class="text-gray-400 text-sm mb-4 leading-relaxed">
          Le "par cœur" t'épuise. Arrivé devant la copie : trou noir. C'est frustrant, non ?
        </p>
        
        <div class="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
          <div class="w-8 h-8 rounded-full bg-kurama-orange/20 flex items-center justify-center text-kurama-orange font-bold">✓</div>
          <div class="text-xs text-gray-300">
            Solution : <span class="text-white font-bold">Répétition Espacée</span>
          </div>
        </div>
      </div>
    {:else}
      <div class="bg-gradient-to-b from-black/40 to-transparent pt-4">
        <SpeedTurbo />
      </div>
      
      <div class="p-6 pt-2 relative z-10">
        <h3 class="text-xl font-bold mb-2 text-white leading-tight">
          Ta journée est <span class="text-yellow-400">trop courte.</span>
        </h3>
        <p class="text-gray-400 text-sm mb-4 leading-relaxed">
          Transport, école, maison... Tu n'as pas 2h pour te poser. Tu culpabilises de ne pas réviser.
        </p>
        
        <div class="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
          <div class="w-8 h-8 rounded-full bg-kurama-orange/20 flex items-center justify-center text-kurama-orange font-bold">✓</div>
          <div class="text-xs text-gray-300">
            Solution : <span class="text-white font-bold">Mode Offline (Gbaka)</span>
          </div>
        </div>
      </div>
    {/if}
  </div>
</section>
