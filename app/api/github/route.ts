import { NextResponse } from 'next/server';

export const revalidate = 3600;

export async function GET() {
  try {
    const headers: HeadersInit = {
      Accept: 'application/vnd.github+json',
    };

    const [userRes, eventsRes] = await Promise.all([
      fetch('https://api.github.com/users/mazkev', {
        headers,
        next: { revalidate: 3600 },
      }).catch(() => null),
      fetch('https://api.github.com/users/mazkev/events/public?per_page=6', {
        headers,
        next: { revalidate: 3600 },
      }).catch(() => null),
    ]);

    const userData = userRes && userRes.ok ? await userRes.json() : null;
    const eventsData = eventsRes && eventsRes.ok ? await eventsRes.json() : null;

    return NextResponse.json({
      publicRepos: typeof userData?.public_repos === 'number' ? userData.public_repos : null,
      events: Array.isArray(eventsData) ? eventsData.slice(0, 5) : null,
    });
  } catch {
    return NextResponse.json({ publicRepos: null, events: null }, { status: 200 });
  }
}
