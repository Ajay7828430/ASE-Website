import { handleApiRequest } from '../../server/api-core.js';

function normalizePath(event) {
  const eventPath = event.path || event.rawPath || (event.rawUrl ? new URL(event.rawUrl).pathname : '/');
  const functionPrefix = '/.netlify/functions/api';
  if (eventPath === functionPrefix) return '/api';
  if (eventPath.startsWith(`${functionPrefix}/`)) return `/api${eventPath.slice(functionPrefix.length)}`;
  return eventPath;
}

function parseBody(event) {
  if (!event.body) return undefined;
  const text = event.isBase64Encoded
    ? Buffer.from(event.body, 'base64').toString('utf8')
    : event.body;
  return JSON.parse(text);
}

export async function handler(event) {
  const method = event.httpMethod || event.requestContext?.http?.method || 'GET';
  let body;
  try {
    body = parseBody(event);
  } catch {
    return {
      statusCode: 400,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Request body must be valid JSON.' }),
    };
  }

  const headers = Object.fromEntries(Object.entries(event.headers || {}).map(([name, value]) => [name.toLowerCase(), value]));
  const ip = headers['x-nf-client-connection-ip'] || headers['x-forwarded-for']?.split(',')[0]?.trim() || 'unknown';
  const result = await handleApiRequest({
    method,
    pathname: normalizePath(event),
    headers,
    body,
    ip,
  });

  return {
    statusCode: result.statusCode,
    headers: { 'Content-Type': 'application/json', ...result.headers },
    body: JSON.stringify(result.body),
  };
}
