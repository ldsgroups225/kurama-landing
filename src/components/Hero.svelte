<script>
    import { spring } from "svelte/motion";
    import Cube3D from "./Cube3D.svelte";

    let isFlipped = false;

    // Animation physique simple
    function toggleFlip() {
        isFlipped = !isFlipped;
    }
</script>

<section
    class="pt-28 px-6 max-w-md mx-auto min-h-[80svh] flex flex-col justify-center text-center relative"
>
    <Cube3D />
    
    <h1 class="text-4xl font-extrabold leading-tight mb-4">
        Ton examen.<br />
        <span class="text-kurama-orange">Dans ta poche.</span>
    </h1>
    <p class="text-gray-400 mb-8 text-lg">
        Arrête de recopier tes cours. Joue avec le programme officiel ivoirien.
    </p>

    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
        class="perspective-1000 w-full h-64 cursor-pointer relative group"
        onclick={toggleFlip}
    >
        <div
            class="relative w-full h-full transition-all duration-500 transform-style-3d {isFlipped
                ? 'rotate-y-180'
                : ''}"
        >
            <div
                class="absolute w-full h-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 flex flex-col items-center justify-center backface-hidden shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] group-hover:border-kurama-orange/50 transition-colors duration-300"
            >
                <div class="absolute top-4 right-4 text-2xl opacity-20">🦊</div>
                <span class="text-xs font-bold text-gray-500 uppercase mb-2"
                    >Philo • Tle A/D</span
                >
                <h3 class="text-xl font-semibold">
                    Qu'est-ce que la conscience ?
                </h3>
                <p
                    class="mt-4 text-sm text-kurama-orange opacity-80 animate-pulse"
                >
                    (Touche pour voir la réponse)
                </p>
            </div>

            <div
                class="absolute w-full h-full bg-gradient-to-br from-kurama-orange to-orange-700 rounded-3xl p-6 flex flex-col items-center justify-center backface-hidden rotate-y-180 shadow-[0_20px_50px_-12px_rgba(255,107,0,0.5)]"
            >
                <span class="text-xs font-bold text-white/70 uppercase mb-2"
                    >Réponse</span
                >
                <p class="text-lg font-medium text-white leading-relaxed">
                    C'est la connaissance immédiate ou réfléchie que l'homme a
                    de lui-même et du monde.
                </p>
                <div class="mt-4 text-2xl">✅</div>
            </div>
        </div>
    </div>
</section>

<style>
    /* Utilitaires CSS pour la 3D manquants dans Tailwind par défaut */
    .perspective-1000 {
        perspective: 1000px;
    }
    .transform-style-3d {
        transform-style: preserve-3d;
    }
    .backface-hidden {
        backface-visibility: hidden;
    }
    .rotate-y-180 {
        transform: rotateY(180deg);
    }
</style>
