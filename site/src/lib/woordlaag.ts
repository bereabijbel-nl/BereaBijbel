// Schakelaar voor de woordlaag: de koppeling tussen Nederlandse en grondtekstwoorden en de
// Nederlandse glossen en definities uit Dodson. Die zijn door een model gemaakt en door niemand
// nagekeken. Besluit 2026-11-30: standaard uit, tot er iemand met kennis van het Grieks is die ze
// wil nakijken. Aanzetten kan met één regel: PUBLIC_WOORDLAAG=true. De data blijft staan.
export const toonWoordlaag = import.meta.env.PUBLIC_WOORDLAAG === "true";
