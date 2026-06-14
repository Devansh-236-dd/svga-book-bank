/**
 * useAnonActor — drop-in replacement for useActor from @caffeineai/core-infrastructure.
 *
 * ROOT CAUSE FIX: The platform's useActor always calls useInternetIdentity(),
 * which throws "InternetIdentityProvider is not present" when no II provider
 * wraps the tree. This app uses JWT email/password auth — never Internet Identity.
 *
 * We bypass the broken dependency by calling createActorWithConfig directly,
 * which creates an anonymous canister actor without any II context requirement.
 *
 * This hook returns the same { actor, isFetching } shape as useActor so it
 * is a complete drop-in replacement everywhere in the codebase.
 */
import type { Backend } from "@/backend";
import { createActor } from "@/backend";
import { createActorWithConfig } from "@caffeineai/core-infrastructure";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

const ACTOR_QUERY_KEY = "svga_anon_actor";

// createActorWithConfig has a generic signature; we cast so TS is happy
type AnyCreateActor = Parameters<typeof createActorWithConfig>[0];

export function useAnonActor(): { actor: Backend | null; isFetching: boolean } {
  const queryClient = useQueryClient();

  const actorQuery = useQuery<Backend | null>({
    queryKey: [ACTOR_QUERY_KEY],
    // Cast through unknown to satisfy TS — the runtime type IS Backend
    queryFn: async () => {
      try {
        const result = await createActorWithConfig(
          createActor as unknown as AnyCreateActor,
        );
        return result as unknown as Backend;
      } catch (err) {
        // If canister config is unavailable (e.g. not yet deployed),
        // return null so dependent queries degrade gracefully rather than crashing.
        console.warn(
          "[useAnonActor] Actor creation failed — app will use cached sessions:",
          err,
        );
        return null;
      }
    },
    staleTime: Number.POSITIVE_INFINITY,
    gcTime: Number.POSITIVE_INFINITY,
    retry: 3,
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 8000),
  });

  // When the actor is ready, invalidate all dependent queries so they re-run
  useEffect(() => {
    if (actorQuery.data) {
      queryClient.invalidateQueries({
        predicate: (q) => !q.queryKey.includes(ACTOR_QUERY_KEY),
      });
    }
  }, [actorQuery.data, queryClient]);

  return {
    actor: actorQuery.data ?? null,
    isFetching: actorQuery.isFetching,
  };
}
