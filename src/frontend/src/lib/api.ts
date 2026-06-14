// This file previously contained REST API helpers calling /api/* routes.
// Those routes do NOT exist on the Caffeine/Internet Computer platform.
// All data operations now go through the Motoko canister via useActor(createActor).
// See src/hooks/useBackend.ts for all data hooks.

export {};
