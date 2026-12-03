const ORIGIN = 'https://investorintelligence.github.io';
const SOURCE = 'https://asx.api.markitdigital.com/asx-research/1.0/companies/PNV/header';
const numeric = value => (typeof value === 'number' || typeof value === 'string' && value.trim() !== '') && Number.isFinite(Number(value)) ? Number(value) : null;

export default {
  async fetch(request) {
    const headers = {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': ORIGIN,
      'Vary': 'Origin',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-store',
    };
    const respond = (body, status = 200) => new Response(JSON.stringify(body), { status, headers });
    if (request.method !== 'GET') {
      headers.Allow = 'GET';
      return respond({ error: 'GET required' }, 405);
    }
    if (new URL(request.url).pathname !== '/') return respond({ error: 'Not found' }, 404);
    try {
      const response = await fetch(SOURCE, { signal: AbortSignal.timeout(10000), cf: { cacheTtl: 60, cacheEverything: true } });
      if (!response.ok) throw new Error('Upstream unavailable');
      const { data: quote } = await response.json();
      const price = numeric(quote?.priceLast);
      if (quote?.symbol !== 'PNV' || price === null || price <= 0) throw new Error('Invalid quote');
      headers['Cache-Control'] = 'public, max-age=60';
      return respond({
        symbol: 'PNV', currency: 'AUD', price,
        change: numeric(quote.priceChange),
        changePercent: numeric(quote.priceChangePercent),
        source: 'ASX / Markit Digital', sourceUrl: SOURCE,
        retrievedAt: new Date().toISOString(), tradeTime: null,
      });
    } catch {
      return respond({ error: 'Quote temporarily unavailable' }, 502);
    }
  },
};
