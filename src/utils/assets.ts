/**
 * Bouwt een URL naar een bestand in `public/`, rekening houdend met de
 * base path. Op GitHub Pages draait de app onder
 * /mats-wereldreiziger-game-nu/ - zonder deze helper zouden alle
 * media-bestanden 404 geven.
 */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const clean = path.replace(/^\/+/, '');
  return `${base.endsWith('/') ? base : `${base}/`}${clean}`;
}

/** Controleert (met een HEAD-verzoek) of een bestand bestaat. */
export async function assetExists(path: string): Promise<boolean> {
  try {
    const response = await fetch(assetUrl(path), { method: 'HEAD' });
    return response.ok;
  } catch {
    return false;
  }
}
