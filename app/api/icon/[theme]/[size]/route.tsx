import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';
export const dynamic = 'force-dynamic';

const THEMES: Record<string, string> = {
  mint: '#98FB98',
  pink: '#fbcfe8',
  blue: '#93c5fd',
  yellow: '#fde047',
  black: '#fafafa', // White (Primary)
};

const FOREGROUNDS: Record<string, string> = {
  mint: '#022c22', 
  pink: '#831843', 
  blue: '#1e3a8a',
  yellow: '#422006',
  black: '#09090b', // Dark Grey/Black (Primary Foreground)
};

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ theme: string; size: string }> }
) {
  const p = await params;
  const theme = THEMES[p.theme] || THEMES['mint'];
  const leafColor = FOREGROUNDS[p.theme] || FOREGROUNDS['mint'];
  const size = parseInt(p.size, 10) || 512;

  // Build a flawlessly scalable native mathematical SVG using literal coordinates from local lucide-react build
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="${theme}" />
  <g transform="translate(${size * 0.25}, ${size * 0.25}) scale(${size / 48})">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${leafColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
    </svg>
  </g>
</svg>`;

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'no-cache, no-store, max-age=0, must-revalidate',
    },
  });
}
