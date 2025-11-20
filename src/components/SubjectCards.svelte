<script>
  const subjects = [
    {
      icon: "📐",
      name: "Mathématiques",
      topic: "Thalès & Pythagore",
      color: "bg-blue-500",
    },
    { icon: "🧬", name: "SVT", topic: "Immunologie", color: "bg-green-500" },
    {
      icon: "🌍",
      name: "Histoire-Géo",
      topic: "Guerre Froide",
      color: "bg-yellow-500",
    },
    {
      icon: "🤔",
      name: "Philosophie",
      topic: "La Conscience",
      color: "bg-purple-500",
    },
    {
      icon: "⚗️",
      name: "Physique-Chimie",
      topic: "Électricité",
      color: "bg-red-500",
    },
    {
      icon: "🇫🇷",
      name: "Français",
      topic: "Argumentation",
      color: "bg-pink-500",
    },
  ];
</script>

<section class="py-12 max-w-md mx-auto">
  <div class="px-6 mb-6">
    <h2 class="text-xl font-bold mb-2">Tout est là. Conforme Min. Educ.</h2>
    <p class="text-sm text-gray-400">Programme officiel ivoirien complet</p>
  </div>

  <!-- Horizontal Scroll Container -->
  <div class="overflow-x-auto scrollbar-hide px-6">
    <div class="flex gap-4 pb-4">
      {#each subjects as subject}
        <div
          class="shrink-0 w-40 bg-kurama-card rounded-xl p-4 border border-white/10 hover:border-kurama-orange/50 transition-all cursor-pointer group"
        >
          <div
            class="w-12 h-12 rounded-lg {subject.color} flex items-center justify-center text-2xl mb-3 group-hover:scale-110 transition-transform"
          >
            {subject.icon}
          </div>
          <h3 class="font-semibold text-sm mb-1">{subject.name}</h3>
          <p class="text-xs text-gray-400">{subject.topic}</p>
        </div>
      {/each}
    </div>
  </div>

  <!-- Scroll Hint -->
  <div class="px-6 mt-2">
    <p class="text-xs text-gray-500 text-center">← Glisse pour voir plus →</p>
  </div>
</section>

<style>
  /* Hide scrollbar but keep functionality */
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
</style>
