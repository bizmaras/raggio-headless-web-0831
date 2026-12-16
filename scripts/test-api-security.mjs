/**
 * Fail-closed origin checks for public API routes.
 * Run: node --experimental-strip-types scripts/test-api-security.mjs
 */
import { isValidOrigin } from '../src/lib/security.ts';

function req(headers) {
  return new Request('https://www.sovranokitchen.com/api/chat', {
    method: 'POST',
    headers,
  });
}

const cases = [
  {
    name: 'rejects missing origin and sec-fetch-site',
    headers: {},
    expect: false,
  },
  {
    name: 'rejects cross-site',
    headers: {
      origin: 'https://evil.example',
      'sec-fetch-site': 'cross-site',
    },
    expect: false,
  },
  {
    name: 'rejects unlisted origin',
    headers: {
      origin: 'https://evil.example',
      'sec-fetch-site': 'none',
    },
    expect: false,
  },
  {
    name: 'allows sovrano origin',
    headers: {
      origin: 'https://www.sovranokitchen.com',
      'sec-fetch-site': 'same-origin',
    },
    expect: true,
  },
  {
    name: 'allows same-origin fetch without origin header',
    headers: {
      'sec-fetch-site': 'same-origin',
    },
    expect: true,
  },
  {
    name: 'allows allowlisted referer when origin missing',
    headers: {
      referer: 'https://sovranokitchen.com/',
    },
    expect: true,
  },
  {
    name: 'rejects unknown referer when origin missing',
    headers: {
      referer: 'https://evil.example/phish',
    },
    expect: false,
  },
];

let failed = 0;
for (const c of cases) {
  const got = isValidOrigin(req(c.headers));
  const ok = got === c.expect;
  console.log(`${ok ? 'PASS' : 'FAIL'}: ${c.name} (got ${got})`);
  if (!ok) failed += 1;
}

if (failed > 0) {
  console.error(`\n${failed} security origin test(s) failed`);
  process.exit(1);
}

console.log('\nAll API origin security tests passed.');
