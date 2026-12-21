// free signals: https://194-242-56-10.sslip.io/m/gh
import type { NextConfig } from "next";

// hosted builds serve the recorded fork snapshot (lib/snapshot.ts): ship data/ with the API functions
const nextConfig: NextConfig = { outputFileTracingIncludes: { "/api/**/*": ["./data/**/*"] }, agentRules: false } as NextConfig;

export default nextConfig;
