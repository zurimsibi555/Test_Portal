import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function GET() {
  const supabaseConfigured = Boolean(supabaseAdmin);
  return NextResponse.json({
    ok: true,
    status: 'healthy',
    supabaseConfigured,
    storageMode: supabaseConfigured ? 'supabase' : 'ephemeral-local',
    timestamp: new Date().toISOString(),
  });
}
