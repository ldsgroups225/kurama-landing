<script>
  import { onMount } from "svelte";
  import { animate, stagger } from "motion";

  onMount(() => {
    // L'animation d'entrée des bulles (inchangée)
    animate(
      ".chat-bubble",
      { opacity: [0, 1], x: [-20, 0] },
      { delay: stagger(0.3), duration: 0.5 }
    );
  });
</script>

<section class="px-4 py-10 max-w-md mx-auto">
  <div class="flex items-center justify-between mb-6">
    <h2 class="text-xl font-bold">Déjà validé sur WhatsApp 🇨🇮</h2>
    <span class="text-xs bg-kurama-green/20 text-kurama-green px-2 py-1 rounded-full">
      +2000 Élèves
    </span>
  </div>

  <div class="relative mx-auto border-gray-800 bg-gray-800 border-[8px] rounded-[2.5rem] h-[500px] w-full max-w-[320px] shadow-xl">
    <div class="w-[80px] h-[18px] bg-gray-800 top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 absolute z-20"></div>
    
    <div class="h-full w-full bg-[#0b141a] rounded-[2rem] overflow-hidden relative">
      <div class="bg-[#1f2c34] p-3 pt-8 flex items-center gap-3 border-b border-white/5">
        <div class="w-8 h-8 rounded-full bg-kurama-green/20 flex items-center justify-center text-xs">🦊</div>
        <div>
          <p class="text-xs font-bold text-white">Groupe Kurama 🇨🇮</p>
          <p class="text-[10px] text-gray-400">2,405 membres</p>
        </div>
      </div>

      <div class="p-3 space-y-4 overflow-y-auto h-[380px] pb-10">
        <div class="chat-bubble group flex gap-3 opacity-0 cursor-default">
      <div class="relative shrink-0">
        <div class="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-xs font-bold text-white border-2 border-[#0b141a]">
          AD
        </div>
        <div class="absolute -bottom-1 -right-1 w-5 h-5 bg-kurama-green rounded-full flex items-center justify-center shadow-sm border border-[#0b141a] group-hover:scale-110 transition-transform duration-200">
            <svg class="w-2.5 h-2.5 text-white fill-current ml-0.5" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        </div>
      </div>

      <div class="bg-[#1f2c34] p-3 rounded-lg rounded-tl-none max-w-[85%] text-sm shadow-sm relative">

        <div class="flex items-center gap-2 mb-2 pb-2 border-b border-white/5">
            <span class="text-[10px] font-bold text-kurama-green uppercase tracking-wide">Audio • 0:14</span>

            <div class="flex items-end gap-[2px] h-3">
                <div class="w-1 bg-kurama-orange/50 rounded-full h-1 group-hover:animate-wave"></div>
                <div class="w-1 bg-kurama-orange/70 rounded-full h-2 group-hover:animate-wave" style="animation-delay: 0.1s"></div>
                <div class="w-1 bg-kurama-orange rounded-full h-3 group-hover:animate-wave" style="animation-delay: 0.2s"></div>
                <div class="w-1 bg-kurama-orange/70 rounded-full h-2 group-hover:animate-wave" style="animation-delay: 0.3s"></div>
                <div class="w-1 bg-kurama-orange/50 rounded-full h-1 group-hover:animate-wave" style="animation-delay: 0.4s"></div>
            </div>
        </div>

        <p class="text-white/90 leading-relaxed">
          Ma moyenne est passée de 09 à 14 grâce aux fiches du canal ! 🔥 Mais pardon, sortez l'appli, c'est galère de chercher les vieux cours.
        </p>
        <span class="text-[10px] text-gray-400 block text-right mt-1">19:42</span>
      </div>
    </div>

    <div class="chat-bubble group flex gap-3 opacity-0 cursor-default">
      <div class="relative shrink-0">
        <div class="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold text-white border-2 border-[#0b141a]">
          CB
        </div>
        <div class="absolute -bottom-1 -right-1 w-5 h-5 bg-kurama-green rounded-full flex items-center justify-center shadow-sm border border-[#0b141a] group-hover:scale-110 transition-transform duration-200">
            <svg class="w-2.5 h-2.5 text-white fill-current ml-0.5" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        </div>
      </div>

      <div class="bg-[#1f2c34] p-3 rounded-lg rounded-tl-none max-w-[85%] text-sm shadow-sm">
        <div class="flex items-center gap-2 mb-2 pb-2 border-b border-white/5">
            <span class="text-[10px] font-bold text-kurama-green uppercase tracking-wide">Audio • 0:23</span>
            <div class="flex items-end gap-[2px] h-3">
                <div class="w-1 bg-kurama-orange/50 rounded-full h-1 group-hover:animate-wave"></div>
                <div class="w-1 bg-kurama-orange/70 rounded-full h-3 group-hover:animate-wave" style="animation-delay: 0.1s"></div>
                <div class="w-1 bg-kurama-orange rounded-full h-2 group-hover:animate-wave" style="animation-delay: 0.2s"></div>
                <div class="w-1 bg-kurama-orange/70 rounded-full h-3 group-hover:animate-wave" style="animation-delay: 0.15s"></div>
                <div class="w-1 bg-kurama-orange/50 rounded-full h-1 group-hover:animate-wave" style="animation-delay: 0.4s"></div>
            </div>
        </div>

        <p class="text-white/90 leading-relaxed">
          Je viens d'arriver, j'ai raté le début de l'année. Il me faut l'app pour tout rattraper ! On peut déjà payer ? 😅
        </p>
        <span class="text-[10px] text-gray-400 block text-right mt-1">19:45</span>
      </div>
        </div>
      </div>

      <div class="absolute bottom-0 w-full bg-[#1f2c34] p-2 flex gap-2 items-center">
        <div class="w-6 h-6 rounded-full bg-gray-600/50"></div>
        <div class="h-6 flex-1 rounded-full bg-gray-600/20"></div>
      </div>
    </div>
  </div>

  <div class="mt-6 text-center">
    <p class="text-sm text-gray-400 mb-3">En attendant l'app, rejoins le canal :</p>
    <a href="https://whatsapp.com/channel/0029Vb6aQieAu3aUTQlERA08" target="_blank" class="inline-flex items-center gap-2 text-kurama-green font-semibold hover:underline hover:scale-105 transition-transform">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
        Rejoindre le groupe d'étude
    </a>
  </div>
</section>

<style>
    /* Définition de l'animation Keyframes en CSS pur.
       C'est ultra-léger et ne consomme pas de JS.
    */
    @keyframes wave {
        0%, 100% { height: 4px; }
        50% { height: 12px; }
    }

    /* Classe utilitaire pour l'animation */
    .animate-wave {
        animation: wave 1s ease-in-out infinite;
    }
</style>
