// Wachtwoordbeveiliging voor de hele site (Vercel Routing Middleware).
// Het wachtwoord staat NIET in de code: stel in Vercel de omgevingsvariabele APP_PASSWORD in.
// Zolang APP_PASSWORD niet ingesteld is, blijft de site open.
export const config = { matcher: '/(.*)' };

export default function middleware(request) {
  const password = process.env.APP_PASSWORD;
  if (!password) return;
  const header = request.headers.get('authorization') || '';
  if (header.startsWith('Basic ')) {
    try {
      const decoded = atob(header.slice(6));
      const given = decoded.slice(decoded.indexOf(':') + 1);
      if (given === password) return;
    } catch (e) {}
  }
  return new Response('Voor deze app heb je een wachtwoord nodig.', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Muziektheorie in een DAW", charset="UTF-8"' },
  });
}
