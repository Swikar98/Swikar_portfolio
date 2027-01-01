import { lookup } from 'node:dns/promises';
import { isIP } from 'node:net';

function isPublicAddress(address: string) {
  const family = isIP(address);
  if (family === 4) {
    const [first, second, third] = address.split('.').map(Number);
    return !(
      first === 0 ||
      first === 10 ||
      first === 127 ||
      first >= 224 ||
      (first === 100 && second >= 64 && second <= 127) ||
      (first === 169 && second === 254) ||
      (first === 172 && second >= 16 && second <= 31) ||
      (first === 192 && (second === 0 || second === 168)) ||
      (first === 198 && (second === 18 || second === 19 || (second === 51 && third === 100)) ) ||
      (first === 203 && second === 0 && third === 113)
    );
  }

  if (family === 6) {
    const firstBlock = Number.parseInt(address.split(':')[0] || '0', 16);
    return firstBlock >= 0x2000 && firstBlock <= 0x3fff && !address.toLowerCase().startsWith('2001:db8:');
  }

  return false;
}

export async function validatePublicHttpsUrl(value: string): Promise<URL> {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error('Enter a valid website URL');
  }

  const hostname = url.hostname.replace(/^\[|\]$/g, '').toLowerCase();
  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    (url.port && url.port !== '443') ||
    isIP(hostname) ||
    hostname === 'localhost' ||
    hostname.endsWith('.localhost') ||
    hostname.endsWith('.local')
  ) {
    throw new Error('Only public HTTPS website URLs are supported');
  }

  const addresses = await lookup(hostname, { all: true, verbatim: true });
  if (addresses.length === 0 || addresses.some(({ address }) => !isPublicAddress(address))) {
    throw new Error('The website must resolve to a public internet address');
  }

  return url;
}

async function readHtml(response: Response, maxBytes: number) {
  const reader = response.body?.getReader();
  if (!reader) throw new Error('The website returned an empty response');

  const decoder = new TextDecoder();
  let html = '';
  let size = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel();
      throw new Error('The website page is too large to process');
    }
    html += decoder.decode(value, { stream: true });
  }

  return html + decoder.decode();
}

function decodeHtml(value: string) {
  return value
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#(\d+);/g, (_, decimal: string) => String.fromCodePoint(Number(decimal)))
    .replace(/&#x([\da-f]+);/gi, (_, hex: string) => String.fromCodePoint(Number.parseInt(hex, 16)));
}

function getAttribute(tag: string, attribute: string) {
  const match = tag.match(new RegExp(`${attribute}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return match?.[1] ?? match?.[2] ?? match?.[3] ?? '';
}

function extractDescription(html: string) {
  const metaTags = html.match(/<meta\b[^>]*>/gi) ?? [];
  const descriptions = ['description', 'og:description', 'twitter:description'];

  for (const tag of metaTags) {
    const name = (getAttribute(tag, 'name') || getAttribute(tag, 'property')).toLowerCase();
    const content = getAttribute(tag, 'content').trim();
    if (descriptions.includes(name) && content) return decodeHtml(content);
  }

  const paragraph = html.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i)?.[1];
  if (!paragraph) return '';

  return decodeHtml(
    paragraph
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

export async function fetchWebsiteDescription(source: string) {
  let url = await validatePublicHttpsUrl(source);

  for (let redirectCount = 0; redirectCount <= 3; redirectCount += 1) {
    const response = await fetch(url, {
      headers: { Accept: 'text/html,application/xhtml+xml' },
      redirect: 'manual',
      signal: AbortSignal.timeout(10000),
    });

    if ([301, 302, 303, 307, 308].includes(response.status)) {
      const location = response.headers.get('location');
      await response.body?.cancel();
      if (!location || redirectCount === 3) {
        throw new Error('The website redirected too many times');
      }
      url = await validatePublicHttpsUrl(new URL(location, url).toString());
      continue;
    }

    if (!response.ok) throw new Error(`The website returned HTTP ${response.status}`);
    const contentType = response.headers.get('content-type')?.toLowerCase() ?? '';
    if (!contentType.includes('text/html') && !contentType.includes('application/xhtml+xml')) {
      throw new Error('The source URL must point to an HTML page');
    }
    if (Number(response.headers.get('content-length')) > 1_000_000) {
      throw new Error('The website page is too large to process');
    }

    const html = await readHtml(response, 1_000_000);
    const description = extractDescription(html).slice(0, 1000).trim();
    if (description.length < 20) {
      throw new Error('No useful description was found; enter one manually');
    }

    return { description, sourceUrl: url.toString() };
  }

  throw new Error('Unable to retrieve the website description');
}
