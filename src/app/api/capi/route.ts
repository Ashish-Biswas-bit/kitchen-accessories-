import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const {
      pixelId,
      accessToken,
      eventName,
      eventTime,
      eventId,
      actionSource,
      userData,
      customData,
      eventSourceUrl,
    } = body

    if (!pixelId || !accessToken || !eventName || !eventId) {
      return NextResponse.json({ error: 'Missing required CAPI fields' }, { status: 400 })
    }

    const payload = {
      data: [
        {
          event_name: eventName,
          event_time: eventTime || Math.floor(Date.now() / 1000),
          event_id: eventId,
          action_source: actionSource || 'website',
          event_source_url: eventSourceUrl,
          user_data: userData || {},
          custom_data: customData || {},
        },
      ],
    }

    const fbRes = await fetch(
      `https://graph.facebook.com/v19.0/${pixelId}/events?access_token=${accessToken}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }
    )

    const fbJson = await fbRes.json().catch(() => ({}))
    if (!fbRes.ok) {
      return NextResponse.json({ error: 'FB CAPI error', detail: fbJson }, { status: 502 })
    }

    return NextResponse.json({ ok: true, fb: fbJson })
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || 'Server error' }, { status: 500 })
  }
}