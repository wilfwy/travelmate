"use client";
import { useUserStore, usePlanStore } from "@/store/useAppStore";

const FEATURE_MAP: Record<string, ("explorer" | "nomad")[]> = {
  serendipity: ["explorer", "nomad"],
  flight_companion: ["explorer", "nomad"],
  wallet: ["explorer", "nomad"],
  boost: ["explorer", "nomad"],
  unlimited_swipes: ["explorer", "nomad"],
  who_is_there: ["nomad"],
  locals_first: ["nomad"],
  unlimited_itineraries: ["nomad"],
};

export function usePremiumGate(feature: string) {
  const { plan, upgrade } = usePlanStore();
  const required = FEATURE_MAP[feature];
  if (!required) return { canAccess: true, showModal: () => {} };
  const canAccess = plan === "Premium";
  return {
    canAccess,
    showModal: upgrade,
  };
}
