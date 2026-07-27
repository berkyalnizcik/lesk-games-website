const APP_ADS_DECLARATION =
  "google.com, pub-4334396774275864, DIRECT, f08c47fec0942fa0\n";

export function GET() {
  return new Response(APP_ADS_DECLARATION, {
    headers: {
      "Cache-Control": "public, max-age=3600",
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
