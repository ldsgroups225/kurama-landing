import type { APIRoute } from "astro";
import { getPrismaClient } from "../../lib/database";

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  console.log("[Waitlist API] Request received");
  try {
    const body = await request.json();
    const { email, classLevel } = body;
    console.log("[Waitlist API] Data:", { email, classLevel });

    // Validation
    if (!email || !classLevel) {
      return new Response(
        JSON.stringify({
          success: false,
          error: "Email et classe sont requis",
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        },
      );
    }

    // Email validation (basic)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?[0-9]{8,15}$/;

    if (!emailRegex.test(email) && !phoneRegex.test(email)) {
      return new Response(
        JSON.stringify({
          success: false,
          error: "Email ou numéro WhatsApp invalide",
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        },
      );
    }

    // Valid class levels
    const validClasses = ["3ème", "2nde", "1ère", "Tle"];
    if (!validClasses.includes(classLevel)) {
      return new Response(
        JSON.stringify({
          success: false,
          error: "Classe invalide",
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        },
      );
    }

    // Save to database (use upsert to handle duplicates gracefully)
    const client = getPrismaClient();
    const waitlistEntry = await client.waitlist.upsert({
      where: { email: email },
      update: { classLevel }, // Update class if they subscribe again
      create: {
        email,
        classLevel,
      },
    });

    return new Response(
      JSON.stringify({
        success: true,
        data: waitlistEntry,
      }),
      {
        status: 201,
        headers: { "Content-Type": "application/json" },
      },
    );
  } catch (error: any) {
    // Handle unique constraint violation (duplicate email)
    if (error.code === "P2002") {
      return new Response(
        JSON.stringify({
          success: false,
          error: "Cet email est déjà inscrit!",
        }),
        {
          status: 409,
          headers: { "Content-Type": "application/json" },
        },
      );
    }

    console.error("Waitlist API error:", error);
    console.error("Error details:", {
      message: error.message,
      code: error.code,
      stack: error.stack,
    });
    return new Response(
      JSON.stringify({
        success: false,
        error: "Une erreur est survenue. Réessaye!",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
};
