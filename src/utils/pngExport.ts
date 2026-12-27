import { getFontFallbackStack } from '../data/presets';
import type {
  BrandColors,
  ModularScaleId,
  SpecimenCopy,
  ThemeMode,
  TypographyState,
} from '../types/typography';
import { computeClampPx, formatClampCss, scaleClamp } from './codeExport';
import {
  getEffectiveSurfaceColors,
  getScaleMultipliers,
  gradeContrast,
} from './designTools';

interface PngExportParams {
  typography: TypographyState;
  copy: SpecimenCopy;
  theme: ThemeMode;
  brandColors: BrandColors;
  scaleId: ModularScaleId;
  stageWidthPx: number;
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 3
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

export async function downloadSpecimenPng({
  typography,
  copy,
  theme,
  brandColors,
  scaleId,
  stageWidthPx,
}: PngExportParams): Promise<string> {
  if ('fonts' in document) {
    await document.fonts.ready;
  }

  const width = 1600;
  const height = 1000;
  const scale = 2; // 2x Retina crispness

  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = height * scale;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable');
  }
  ctx.scale(scale, scale);

  const surface = getEffectiveSurfaceColors(theme, brandColors);
  const contrast = gradeContrast(surface.background, surface.ink);
  const mult = getScaleMultipliers(scaleId);

  const isDarkSurface =
    gradeContrast(surface.background, '#FFFFFF').ratio >
    gradeContrast(surface.background, '#000000').ratio;
  const subtleLine = isDarkSurface
    ? 'rgba(255, 255, 255, 0.12)'
    : 'rgba(29, 29, 31, 0.1)';
  const mutedInk = isDarkSurface
    ? 'rgba(245, 245, 247, 0.66)'
    : 'rgba(29, 29, 31, 0.62)';

  // Background
  ctx.fillStyle = surface.background;
  ctx.fillRect(0, 0, width, height);

  const padX = 88;
  const contentW = width - padX * 2;

  // Top Header Row
  ctx.fillStyle = surface.accent;
  ctx.font = `600 18px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
  ctx.fillText('TYPESPECIMEN · TYPOGRAPHY SPECIFICATION', padX, 74);

  ctx.fillStyle = mutedInk;
  ctx.font = `500 16px ui-monospace, SFMono-Regular, Menlo, monospace`;
  const rightMeta = `WCAG ${contrast.label} (${contrast.ratio.toFixed(1)}:1)  ·  ${
    scaleId === 'custom' ? 'Custom Scale' : scaleId
  }`;
  const rightW = ctx.measureText(rightMeta).width;
  ctx.fillText(rightMeta, width - padX - rightW, 74);

  // Hairline divider
  ctx.fillStyle = subtleLine;
  ctx.fillRect(padX, 98, contentW, 1);

  // Pairing Name
  const headingStack = getFontFallbackStack(typography.heading.family);
  const bodyStack = getFontFallbackStack(typography.body.family);

  ctx.fillStyle = mutedInk;
  ctx.font = `500 18px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
  ctx.fillText(
    `${typography.heading.family} (${typography.heading.weight})  +  ${typography.body.family} (${typography.body.weight})`,
    padX,
    144
  );

  // Monumental Specimen Headline
  const fullHeadline = [
    copy.headlineStart,
    copy.headlineAccent,
    copy.headlineEnd,
  ]
    .filter(Boolean)
    .join(' ');
  const transformedHeadline =
    typography.heading.textTransform === 'uppercase'
      ? fullHeadline.toUpperCase()
      : fullHeadline;

  ctx.fillStyle = surface.ink;
  const heroFontPx = 86;
  ctx.font = `${typography.heading.italic ? 'italic ' : ''}${typography.heading.weight} ${heroFontPx}px ${headingStack}`;
  const headlineLines = wrapLines(ctx, transformedHeadline, contentW, 2);
  let y = 248;
  for (const line of headlineLines) {
    ctx.fillText(line, padX, y);
    y += Math.round(heroFontPx * Math.max(1.02, typography.heading.lineHeight));
  }

  // Body Subhead
  y += 8;
  ctx.fillStyle = mutedInk;
  ctx.font = `${typography.body.italic ? 'italic ' : ''}${typography.body.weight} 26px ${bodyStack}`;
  const subLines = wrapLines(ctx, copy.subhead, contentW * 0.78, 2);
  for (const line of subLines) {
    ctx.fillText(line, padX, y);
    y += 38;
  }

  // Divider above Optical Scale & Spec Grid
  const specTop = 472;
  ctx.fillStyle = subtleLine;
  ctx.fillRect(padX, specTop, contentW, 1);

  // Left Column: Optical Scale Waterfall
  const displayPx = computeClampPx(typography.heading.clamp, stageWidthPx);
  const h1Px = computeClampPx(scaleClamp(typography.heading.clamp, mult.h1), stageWidthPx);
  const h2Px = computeClampPx(scaleClamp(typography.heading.clamp, mult.h2), stageWidthPx);
  const h3Px = computeClampPx(scaleClamp(typography.heading.clamp, mult.h3), stageWidthPx);
  const bodyPx = computeClampPx(typography.body.clamp, stageWidthPx);

  const scaleRows = [
    { label: 'Display', px: displayPx, renderPx: 44, isHeading: true, text: 'Designed for effortless clarity' },
    { label: 'Title 1', px: h1Px, renderPx: 34, isHeading: true, text: 'Balanced proportion at every scale' },
    { label: 'Title 2', px: h2Px, renderPx: 26, isHeading: true, text: 'Fluid transitions across viewports' },
    { label: 'Title 3', px: h3Px, renderPx: 21, isHeading: true, text: 'Section headings and card hierarchy' },
    { label: 'Body', px: bodyPx, renderPx: 17, isHeading: false, text: 'Comfortable reading rhythm across paragraphs and controls.' },
  ];

  let rowY = specTop + 54;
  for (const row of scaleRows) {
    ctx.fillStyle = mutedInk;
    ctx.font = `500 14px ui-monospace, SFMono-Regular, Menlo, monospace`;
    ctx.fillText(`${row.label.padEnd(8)} ${row.px.toFixed(1)}px`, padX, rowY);

    ctx.fillStyle = surface.ink;
    ctx.font = row.isHeading
      ? `${typography.heading.italic ? 'italic ' : ''}${typography.heading.weight} ${row.renderPx}px ${headingStack}`
      : `${typography.body.weight} ${row.renderPx}px ${bodyStack}`;
    ctx.fillText(row.text, padX + 190, rowY);
    rowY += row.renderPx + 26;
  }

  // Right Column: Glyph Box & Clamp Formula
  const rightColX = width - padX - 420;
  ctx.fillStyle = subtleLine;
  ctx.fillRect(rightColX - 32, specTop + 28, 1, 370);

  ctx.fillStyle = mutedInk;
  ctx.font = `600 13px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
  ctx.fillText('HEADING GLYPHS', rightColX, specTop + 48);

  ctx.fillStyle = surface.ink;
  ctx.font = `${typography.heading.weight} 26px ${headingStack}`;
  ctx.fillText('Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj', rightColX, specTop + 88);
  ctx.fillText('Kk Ll Mm Nn Oo Pp Qq Rr Ss', rightColX, specTop + 124);
  ctx.fillText('Tt Uu Vv Ww Xx Yy Zz 0123456789', rightColX, specTop + 160);

  ctx.fillStyle = mutedInk;
  ctx.font = `600 13px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
  ctx.fillText('FLUID CLAMP() FORMULA', rightColX, specTop + 224);

  ctx.fillStyle = surface.accent;
  ctx.font = `500 15px ui-monospace, SFMono-Regular, Menlo, monospace`;
  ctx.fillText(formatClampCss(typography.heading.clamp, 'vw'), rightColX, specTop + 254);

  ctx.fillStyle = surface.ink;
  ctx.fillText(formatClampCss(typography.body.clamp, 'vw'), rightColX, specTop + 282);

  ctx.fillStyle = mutedInk;
  ctx.font = `600 13px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
  ctx.fillText('COLOR TOKENS', rightColX, specTop + 336);

  const swatches = [
    { label: 'BG', hex: surface.background },
    { label: 'INK', hex: surface.ink },
    { label: 'ACCENT', hex: surface.accent },
  ];
  swatches.forEach((s, idx) => {
    const sx = rightColX + idx * 140;
    ctx.fillStyle = s.hex;
    ctx.fillRect(sx, specTop + 354, 24, 24);
    ctx.strokeStyle = subtleLine;
    ctx.lineWidth = 1;
    ctx.strokeRect(sx, specTop + 354, 24, 24);
    ctx.fillStyle = surface.ink;
    ctx.font = `500 13px ui-monospace, SFMono-Regular, Menlo, monospace`;
    ctx.fillText(s.hex.toUpperCase(), sx + 32, specTop + 371);
  });

  // Footer Watermark
  ctx.fillStyle = subtleLine;
  ctx.fillRect(padX, height - 74, contentW, 1);

  ctx.fillStyle = mutedInk;
  ctx.font = `500 15px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
  ctx.fillText('TypeSpecimen · typespecimen.swrnym.xyz', padX, height - 38);

  const credit = 'Crafted by swrnymx7';
  const creditW = ctx.measureText(credit).width;
  ctx.fillText(credit, width - padX - creditW, height - 38);

  const slug = `${typography.heading.family}-${typography.body.family}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
  const fileName = `typespecimen-${slug}.png`;

  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = fileName;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  return fileName;
}
