<script>
  let email = "";
  let selectedClass = "";
  let submitted = false;
  let loading = false;
  let error = "";

  async function handleSubmit() {
    if (email && selectedClass) {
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
          submitted = true;
        } else {
          error = data.error || "Une erreur est survenue";
        }
      } catch (err) {
        error = "Impossible de se connecter. Vérifie ta connexion.";
      } finally {
        loading = false;
      }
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
          class="p-3 rounded-lg border border-white/10 font-bold transition-all {selectedClass ===
          classe
            ? 'bg-kurama-orange text-white border-transparent scale-105'
            : 'bg-kurama-card hover:bg-white/5'}"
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
        class="w-full bg-kurama-card border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-kurama-orange transition-colors"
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
        disabled={!email || !selectedClass || loading}
        class="w-full bg-white text-black font-bold rounded-xl p-4 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98] transition-all"
      >
        {loading ? "⏳ Inscription..." : "Débloquer mon accès 🚀"}
      </button>
    </div>
  {:else}
    <div
      class="bg-kurama-green/10 border border-kurama-green/20 rounded-2xl p-8 animate-in fade-in zoom-in duration-300"
    >
      <div class="text-4xl mb-4">🎉</div>
      <h3 class="text-xl font-bold text-white mb-2">Tu es sur la liste !</h3>
      <p class="text-gray-400 text-sm">
        On te prévient dès que l'arène est ouverte.
      </p>
      <button
        class="mt-6 text-kurama-orange font-semibold text-sm hover:underline"
        onclick={() =>
          window.open(
            "https://wa.me/?text=J%27ai%20trouv%C3%A9%20une%20app%20pour%20r%C3%A9viser%20le%20BAC%20en%20jouant%20!%20Viens%20voir%20:%20kurama.app",
            "_blank",
          )}
      >
        Inviter mon groupe d'étude sur WhatsApp
      </button>
    </div>
  {/if}
</section>
