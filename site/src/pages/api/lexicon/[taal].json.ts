// Strong's woordenboek (Grieks of Hebreeuws) als JSON, voor de betekenissen bij een grondtekstwoord.
// Wordt pas opgehaald als iemand een woord aanklikt.
import fs from "node:fs";
import path from "node:path";
import type { APIRoute } from "astro";
import { toonWoordlaag } from "../../../lib/woordlaag";

export function getStaticPaths() {
	// greek.nl: Nederlandse glos en definitie (Dodson, vertaald), alleen voor nummers die al vertaald zijn
	// De Nederlandse laag staat alleen aan met PUBLIC_WOORDLAAG=true (zie lib/woordlaag.ts).
	const paden = [{ params: { taal: "greek" } }, { params: { taal: "hebrew" } }];
	return toonWoordlaag ? [...paden, { params: { taal: "greek.nl" } }] : paden;
}

export const GET: APIRoute = ({ params }) => {
	const bestand = path.join(process.cwd(), "..", "data", "lexicon", `${params.taal}.json`);
	return new Response(fs.readFileSync(bestand, "utf-8"), {
		headers: { "Content-Type": "application/json; charset=utf-8" },
	});
};
