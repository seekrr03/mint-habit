import { NextResponse } from 'next/server';

const BACKGROUNDS: Record<string, string> = {
  mint: '#ffffff',
  pink: '#fffafa',
  blue: '#f8fafc',
  yellow: '#fffdf5',
  black: '#09090b',
};

export async function GET(request: Request, { params }: { params: Promise<{ theme: string }> }) {
  const p = await params;
  const theme = p.theme || 'mint';
  const bgColor = BACKGROUNDS[theme] || '#ffffff';
  
  const manifest = {
    name: 'Mint Habit',
    short_name: 'Mint Habit',
    description: 'Pregnancy tracking and bespoke modular lifestyle platform.',
    start_url: '/',
    display: 'standalone',
    background_color: bgColor,
    theme_color: bgColor,
    icons: [
      {
        src: `/mint_logo.svg`,
        sizes: '192x192 512x512 any',
        type: 'image/svg+xml'
      }
    ]
  };

  return NextResponse.json(manifest);
}
