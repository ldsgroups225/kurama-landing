<script>
  import { onMount } from "svelte";
  import confetti from 'canvas-confetti';

  let email = "";
  let selectedClass = "";
  let submitted = false;
  let loading = false;
  let error = "";
  let shake = false;
  let emailError = false;
  let classError = false;
  
  // Sécurité anti-spam
  let submitCount = 0;
  let isBlocked = false;

  onMount(() => {
    // Vérification au chargement de la page
    const storedCount = localStorage.getItem("kurama_sub_count");
    if (storedCount) {
      submitCount = parseInt(storedCount);
    }
    
    // Si plus de 2 tentatives, on bloque directement
    if (submitCount >= 2) {
      isBlocked = true;
      submitted = true; // On affiche l'écran de succès directement
    }
  });

  async function handleSubmit() {
    // 1. Validation visuelle (Vibration si vide)
    if (!email || !selectedClass) {
      shake = true;
      emailError = !email;
      classError = !selectedClass;
      setTimeout(() => {
        shake = false;
        emailError = false;
        classError = false;
      }, 500);
      return;
    }

    // 2. Vérification de sécurité avant envoi
    if (isBlocked) return;

    loading = true;
    error = "";

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          classLevel: selectedClass,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // 3. Succès & Mise à jour sécurité
        submitted = true;
        const newCount = submitCount + 1;
        localStorage.setItem("kurama_sub_count", newCount.toString());
        
        // 🎉 Confetti explosion!
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#FF6B00', '#ffffff', '#25D366']
        });
        
        // Si c'est la 2ème fois, on le bloque pour le futur
        if (newCount >= 2) {
          isBlocked = true;
        }
      } else {
        error = data.error || "Une erreur est survenue";
      }
    } catch (err) {
      error = "Impossible de se connecter. Vérifie ta connexion.";
    } finally {
      loading = false;
    }
  }
</script>

<section class="px-6 py-12 max-w-md mx-auto text-center">
  {#if !submitted}
    <h2 class="text-2xl font-bold mb-6">Rejoins le Dojo 🥋</h2>
    <p class="text-gray-400 mb-8">
      Choisis ta classe pour débloquer ton accès prioritaire.
    </p>

    <div class="grid grid-cols-2 gap-3 mb-6">
      {#each ["3ème", "2nde", "1ère", "Tle"] as classe}
        <button
          class="p-3 rounded-lg border font-bold transition-all {selectedClass === classe
            ? 'bg-kurama-orange text-white border-transparent scale-105'
            : classError ? 'bg-kurama-card border-red-500 border-2 animate-shake' : 'bg-kurama-card border-white/10 hover:bg-white/5'}"
          onclick={() => (selectedClass = classe)}
        >
          {classe}
        </button>
      {/each}
    </div>

    <div class="flex flex-col gap-4">
      <input
        type="email"
        bind:value={email}
        placeholder="Ton email ou WhatsApp"
        class="w-full bg-kurama-card border rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-kurama-orange transition-all {emailError ? 'border-red-500 border-2 animate-shake' : 'border-white/10'}"
      />

      {#if error}
        <div
          class="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-red-400 text-sm"
        >
          {error}
        </div>
      {/if}

      <button
        onclick={handleSubmit}
        class="w-full bg-kurama-orange text-white font-bold rounded-xl p-4 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(255,107,0,0.3)] {shake ? 'animate-shake bg-red-500' : ''} {loading ? 'opacity-70' : ''}"
      >
        {loading ? "⏳ Inscription..." : "Débloquer mon accès 🚀"}
      </button>
    </div>
  {:else}
    <div
      class="bg-kurama-green/10 border border-kurama-green/20 rounded-2xl p-8 animate-in fade-in zoom-in duration-300 relative overflow-hidden"
    >
      {#if isBlocked && submitCount >= 2}
        <div class="text-4xl mb-4">🧘</div>
        <h3 class="text-xl font-bold text-white mb-2">Doucement tigre !</h3>
        <p class="text-gray-300 text-sm mb-6">
          Tu es déjà bien inscrit sur la liste. Inutile de spammer, ta place est réservée au chaud.
        </p>
      {:else}
        <div class="text-4xl mb-4">🎉</div>
        <h3 class="text-xl font-bold text-white mb-2">Tu es sur la liste !</h3>
        <p class="text-gray-400 text-sm mb-6">
          On te prévient dès que l'arène est ouverte.
        </p>
      {/if}
      
      <button
        class="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-transform hover:scale-105"
        onclick={() =>
          window.open(
            "https://wa.me/?text=J%27ai%20trouv%C3%A9%20une%20app%20pour%20r%C3%A9viser%20le%20BAC%20en%20jouant%20!%20Viens%20voir%20:%20kurama.app",
            "_blank",
          )}
      >
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
        Inviter le groupe d'étude
      </button>
    </div>
  {/if}
</section>

<style>
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }
  .animate-shake { 
    animation: shake 0.2s ease-in-out 2; 
  }
</style>
