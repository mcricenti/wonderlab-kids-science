import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/**
 * Runs public/sw.js against small stand-ins for the browser's cache and network.
 * While a new version rolls out, the host can answer a request for a new code file
 * with the home page. Saving that answer left the app blank on every later visit.
 */
const ORIGIN = 'https://wonderlab.test';
const APP_FILE = '/assets/index-new.js';

type Handler = (event: Record<string, unknown>) => void;

function startServiceWorker(network: (path: string) => Response) {
  const stores = new Map<string, Map<string, Response>>();
  const pathOf = (r: Request | string) => new URL(typeof r === 'string' ? r : r.url, ORIGIN).pathname;
  const open = async (name: string) => {
    if (!stores.has(name)) stores.set(name, new Map());
    const store = stores.get(name)!;
    return {
      put: async (r: Request | string, res: Response) => void store.set(pathOf(r), res),
      match: async (r: Request | string) => store.get(pathOf(r))?.clone(),
    };
  };
  const caches = {
    open,
    keys: async () => [...stores.keys()],
    delete: async (name: string) => stores.delete(name),
    match: async (r: Request | string) => {
      for (const store of stores.values()) {
        const hit = store.get(pathOf(r));
        if (hit) return hit.clone();
      }
      return undefined;
    },
  };
  const handlers: Record<string, Handler> = {};
  const self = {
    location: { origin: ORIGIN },
    addEventListener: (type: string, fn: Handler) => void (handlers[type] = fn),
    skipWaiting: async () => {},
    clients: { claim: async () => {} },
  };
  class LocalRequest extends Request {
    constructor(input: string, init?: RequestInit) {
      super(new URL(input, ORIGIN).href, init);
    }
  }
  const fetchFake = async (r: Request | string) => network(pathOf(r));
  new Function('self', 'caches', 'fetch', 'Request', readFileSync('public/sw.js', 'utf8'))(
    self,
    caches,
    fetchFake,
    LocalRequest
  );

  const lifecycle = async (type: 'install' | 'activate') => {
    let work: Promise<unknown> = Promise.resolve();
    handlers[type]({ waitUntil: (p: Promise<unknown>) => (work = p) });
    await work;
  };
  const get = async (path: string) => {
    let answer: Promise<Response> | undefined;
    handlers.fetch({
      request: new Request(ORIGIN + path),
      respondWith: (p: Promise<Response>) => (answer = p),
    });
    return (await answer!).text();
  };
  return { caches, stores, lifecycle, get };
}

const homePage = () => new Response('<html>', { headers: { 'content-type': 'text/html; charset=utf-8' } });
const code = () => new Response('real code', { headers: { 'content-type': 'text/javascript' } });
const manifest = (version: string) =>
  new Response(JSON.stringify({ version, files: ['/', APP_FILE] }), { headers: { 'content-type': 'application/json' } });

describe('offline copy during an update', () => {
  it('does not keep the home page in place of a code file', async () => {
    let rolledOut = false;
    const sw = startServiceWorker(() => (rolledOut ? code() : homePage()));
    await sw.caches.open('wonderlab-old');
    await sw.get(APP_FILE);
    rolledOut = true;
    expect(await sw.get(APP_FILE)).toBe('real code');
  });

  it('repairs a device that already saved the wrong file', async () => {
    const sw = startServiceWorker(() => code());
    await (await sw.caches.open('wonderlab-old')).put(APP_FILE, homePage());
    expect(await sw.get(APP_FILE)).toBe('real code');
    expect(await (await sw.caches.match(APP_FILE))!.text()).toBe('real code');
  });

  it('waits for a complete new version before replacing the saved one', async () => {
    let rolledOut = false;
    const sw = startServiceWorker((path) => {
      if (path === '/precache-manifest.json') return manifest('new');
      if (path === '/') return homePage();
      return rolledOut ? code() : homePage();
    });
    await expect(sw.lifecycle('install')).rejects.toThrow();
    rolledOut = true;
    await sw.lifecycle('install');
    await sw.lifecycle('activate');
    expect(await sw.get(APP_FILE)).toBe('real code');
    expect(await (await sw.caches.match('/'))!.text()).toBe('<html>');
  });

  it('still opens saved files with no internet', async () => {
    let online = true;
    const sw = startServiceWorker(() => {
      if (!online) throw new TypeError('offline');
      return code();
    });
    await sw.caches.open('wonderlab-old');
    await sw.get(APP_FILE);
    online = false;
    expect(await sw.get(APP_FILE)).toBe('real code');
  });
});
