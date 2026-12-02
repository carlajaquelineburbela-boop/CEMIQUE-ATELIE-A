// Public route registry: the single list of pages the site exposes.
//
// Every public page must be registered here with a stable `id`.
// The id keys seo.config.json overrides and stays the same when the URL
// changes. Dynamic paths ("/blog/[slug]") must provide `entries` so the
// static export, sitemap and hreflang alternates know every public URL.

import type { RouteDefinition } from "./types.ts";

export const routes = [
  {
    id: "home",
    name: "Início",
    path: "/",
    changeFrequency: "weekly",
    priority: 1,
  },
  {
    id: "sobre",
    name: "Sobre o CEMIQUE",
    path: "/sobre",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    id: "experiencias",
    name: "Experiências",
    path: "/experiencias",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    id: "programacao",
    name: "Programação",
    path: "/programacao",
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    id: "inscricao",
    name: "Inscrição",
    path: "/inscricao",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    id: "espaco",
    name: "O espaço",
    path: "/espaco",
    changeFrequency: "monthly",
    priority: 0.7,
  },
] satisfies RouteDefinition[];

export type RouteId = (typeof routes)[number]["id"];
