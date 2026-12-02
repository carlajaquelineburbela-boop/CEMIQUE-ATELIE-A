"use client";

import { useSyncExternalStore } from "react";
import { InscricaoForm } from "@/components/inscricao-form";
import { activityBySlug } from "@/data/cemique";

const subscribe = (callback: () => void) => {
  window.addEventListener("popstate", callback);
  window.addEventListener("hashchange", callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener("hashchange", callback);
  };
};

const getSnapshot = () => new URLSearchParams(window.location.search).get("atividade") ?? "";
const getServerSnapshot = () => "";

export function InscricaoFormFromQuery() {
  const activitySlug = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const activity = activitySlug ? activityBySlug(activitySlug) : undefined;

  return (
    <InscricaoForm
      key={activity?.slug ?? "default"}
      defaultActivitySlug={activity?.slug}
    />
  );
}
