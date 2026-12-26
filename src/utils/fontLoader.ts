import { FONT_MAP } from '../data/presets';

const loadedFamilies = new Set<string>();

function buildFamilyParam(family: string): string {
  const meta = FONT_MAP[family];
  const encoded = family.trim().replace(/\s+/g, '+');

  if (!meta) {
    return `family=${encoded}:wght@400;500;600;700`;
  }

  const weights = [...meta.weights].sort((a, b) => a - b);

  if (weights.length === 1 && weights[0] === 400) {
    return meta.hasItalic
      ? `family=${encoded}:ital@0;1`
      : `family=${encoded}`;
  }

  if (meta.hasItalic) {
    const italicWeights = meta.italicWeights
      ? [...meta.italicWeights].sort((a, b) => a - b)
      : weights;
    const upright = weights.map((w) => `0,${w}`);
    const italic = italicWeights.map((w) => `1,${w}`);
    return `family=${encoded}:ital,wght@${[...upright, ...italic].join(';')}`;
  }

  return `family=${encoded}:wght@${weights.join(';')}`;
}

export function buildGoogleFontsUrl(families: string[]): string {
  const unique = Array.from(new Set(families.filter(Boolean)));
  const params = unique.map(buildFamilyParam).join('&');
  return `https://fonts.googleapis.com/css2?${params}&display=swap`;
}

function injectFontLink(family: string): Promise<void> {
  return new Promise((resolve) => {
    const slug = family.toLowerCase().replace(/\s+/g, '-');
    const existing = document.querySelector<HTMLLinkElement>(
      `link[data-specimen-font="${slug}"]`
    );

    if (existing) {
      resolve();
      return;
    }

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = buildGoogleFontsUrl([family]);
    link.dataset.specimenFont = slug;
    link.onload = () => resolve();
    link.onerror = () => resolve();
    document.head.appendChild(link);
  });
}

export function areSpecimenFontsLoaded(families: string[]): boolean {
  return families.filter(Boolean).every((family) => loadedFamilies.has(family));
}

export async function loadSpecimenFonts(
  families: string[],
  timeoutMs = 1800
): Promise<void> {
  const unique = Array.from(new Set(families.filter(Boolean)));
  const toInject = unique.filter((family) => !loadedFamilies.has(family));

  if (toInject.length > 0) {
    await Promise.all(toInject.map((f) => injectFontLink(f)));
  }

  if (typeof document !== 'undefined' && 'fonts' in document) {
    const loadPromises = unique.flatMap((family) => {
      const meta = FONT_MAP[family];
      const baseWeight = meta?.weights.includes(400) ? 400 : meta?.weights[0] ?? 400;
      const tasks: Promise<FontFace[]>[] = [
        document.fonts.load(`${baseWeight} 1em "${family}"`),
      ];
      if (meta?.hasItalic) {
        const italicWeight = meta.italicWeights?.[0] ?? baseWeight;
        tasks.push(document.fonts.load(`italic ${italicWeight} 1em "${family}"`));
      }
      return tasks;
    });

    await Promise.race([
      Promise.allSettled(loadPromises),
      new Promise<void>((resolve) => window.setTimeout(resolve, timeoutMs)),
    ]);
  }

  unique.forEach((f) => loadedFamilies.add(f));
}
