<script>
  import { onMount } from "svelte";
  import { animate } from "motion";

  let activeTab = "memory"; // 'memory' or 'time'

  function switchTab(tab) {
    activeTab = tab;
  }

  onMount(() => {
    animate(
      ".problem-content",
      { opacity: [0, 1], y: [10, 0] },
      { duration: 0.4 },
    );
  });
</script>

<section class="px-6 py-12 max-w-md mx-auto">
  <h2 class="text-2xl font-bold text-center mb-8">
    Quel est ton plus grand ennemi ?
  </h2>

  <!-- Toggle Switch -->
  <div class="flex gap-3 mb-8">
    <button
      class="flex-1 py-3 px-4 rounded-xl font-semibold transition-all {activeTab ===
      'memory'
        ? 'bg-kurama-orange text-white'
        : 'bg-kurama-card text-gray-400 hover:bg-white/5'}"
      onclick={() => switchTab("memory")}
    >
      🧠 La Mémoire
    </button>
    <button
      class="flex-1 py-3 px-4 rounded-xl font-semibold transition-all {activeTab ===
      'time'
        ? 'bg-kurama-orange text-white'
        : 'bg-kurama-card text-gray-400 hover:bg-white/5'}"
      onclick={() => switchTab("time")}
    >
      ⏳ Le Temps
    </button>
  </div>

  <!-- Content -->
  {#if activeTab === "memory"}
    <div
      class="problem-content bg-kurama-card rounded-2xl p-6 border border-white/10"
    >
      <h3 class="text-xl font-bold mb-3 text-kurama-orange">
        Tu as l'impression d'avoir un panier percé à la place du cerveau ?
      </h3>
      <p class="text-gray-300 mb-4">
        Tu lis ton cours 10 fois, tu penses le connaître... et le jour J, trou
        noir. Ce n'est pas ta faute, c'est ta méthode. La lecture passive ne
        marche pas.
      </p>
      <div class="bg-black/30 rounded-xl p-4 border-l-4 border-kurama-orange">
        <p class="text-sm font-semibold text-white mb-2">
          💡 La Solution Kurama
        </p>
        <p class="text-sm text-gray-400">
          L'algorithme de répétition espacée te repose la question pile au
          moment où ton cerveau allait l'effacer. Tu retiens pour de vrai, en y
          passant 3x moins de temps.
        </p>
      </div>
    </div>
  {:else}
    <div
      class="problem-content bg-kurama-card rounded-2xl p-6 border border-white/10"
    >
      <h3 class="text-xl font-bold mb-3 text-kurama-orange">
        Ta journée est finie avant même d'avoir commencé ?
      </h3>
      <p class="text-gray-300 mb-4">
        Entre le transport, l'école et la maison, tu n'as pas 2 heures pour
        t'asseoir. Kurama transforme tes 15 minutes de trajet en session de
        révision intense.
      </p>
      <div class="bg-black/30 rounded-xl p-4 border-l-4 border-kurama-orange">
        <p class="text-sm font-semibold text-white mb-2">
          💡 La Solution Kurama
        </p>
        <p class="text-sm text-gray-400">
          Révise dans le Gbaka, valide ton BAC. Pas besoin de sortir les
          cahiers. Une main, un pouce, 5 minutes. Chaque minute compte.
        </p>
      </div>
    </div>
  {/if}
</section>
