import 'dotenv/config';
import { createHmac, randomBytes, randomUUID, scryptSync, timingSafeEqual } from 'node:crypto';
import seedMembersData from './seed-team.json' with { type: 'json' };

const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/$/, '');
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
const registrationKey = process.env.ADMIN_REGISTRATION_KEY;
const isProduction = process.env.NODE_ENV === 'production' || Boolean(process.env.CONTEXT && process.env.CONTEXT !== 'dev');
const sessionSecret = process.env.SESSION_SECRET || (!isProduction ? randomBytes(32).toString('hex') : '');
const sessionDurationSeconds = 60 * 60 * 8;
const validDomains = ['Core', 'Tech', 'PR and Marketing', 'Media', 'Design', 'Documentation', 'Research'];
const seedMembers = seedMembersData.map((member, index) => ({ ...member, sort_order: index }));
const rateLimits = new Map();

function reply(statusCode, body, headers = {}) {
  return { statusCode, body, headers };
}

function databaseReady() {
  return Boolean(supabaseUrl && supabaseSecretKey);
}

async function databaseRequest(tablePath, { method = 'GET', body, prefer } = {}) {
  if (!databaseReady()) throw new Error('Database is not configured. Set SUPABASE_URL and SUPABASE_SECRET_KEY.');

  const response = await fetch(`${supabaseUrl}/rest/v1/${tablePath}`, {
    method,
    headers: {
      apikey: supabaseSecretKey,
      // New sb_secret keys are API keys, not JWTs; Authorization is needed only for legacy service_role JWTs.
      ...(supabaseSecretKey.startsWith('eyJ') ? { Authorization: `Bearer ${supabaseSecretKey}` } : {}),
      'Content-Type': 'application/json',
      ...(prefer ? { Prefer: prefer } : {}),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });

  const responseText = await response.text();
  let result = null;
  if (responseText) {
    try {
      result = JSON.parse(responseText);
    } catch {
      result = responseText;
    }
  }

  if (!response.ok) {
    const error = new Error(`Database returned ${response.status}: ${typeof result === 'string' ? result : result?.message || 'request failed'}`);
    error.status = response.status;
    throw error;
  }
  return result;
}

async function ensureTeamSeeded() {
  const settingsQuery = new URLSearchParams({ setting_key: 'eq.initial_team_seeded', select: 'setting_value', limit: '1' });
  const settings = await databaseRequest(`app_settings?${settingsQuery}`);
  if (settings?.[0]?.setting_value === 'true') return;

  const existingMembers = await databaseRequest('team_members?select=id&limit=1');
  if (!existingMembers?.length) {
    await databaseRequest('team_members?on_conflict=id', {
      method: 'POST',
      body: seedMembers,
      prefer: 'resolution=ignore-duplicates,return=minimal',
    });
  }

  const updateQuery = new URLSearchParams({ setting_key: 'eq.initial_team_seeded' });
  await databaseRequest(`app_settings?${updateQuery}`, {
    method: 'PATCH',
    body: { setting_value: 'true' },
    prefer: 'return=minimal',
  });
}

function databaseFailure(error) {
  console.error('Database request failed:', error.message);
  return reply(databaseReady() ? 502 : 503, {
    error: databaseReady() ? 'The backend could not complete the database request.' : 'The backend database is not configured yet.',
  });
}

function readHeader(headers, name) {
  const matchingKey = Object.keys(headers || {}).find((key) => key.toLowerCase() === name.toLowerCase());
  const value = matchingKey ? headers[matchingKey] : '';
  return Array.isArray(value) ? value[0] : String(value || '');
}

function takeRateLimit(key, ip, limit, windowMs) {
  const now = Date.now();
  if (rateLimits.size > 10000) {
    for (const [existingKey, existingBucket] of rateLimits) {
      if (existingBucket.resetAt <= now) rateLimits.delete(existingKey);
    }
  }
  const bucketKey = `${key}:${ip || 'unknown'}`;
  const bucket = rateLimits.get(bucketKey);
  if (!bucket || bucket.resetAt <= now) {
    rateLimits.set(bucketKey, { count: 1, resetAt: now + windowMs });
    return true;
  }
  bucket.count += 1;
  return bucket.count <= limit;
}

function safeEqualStrings(left, right) {
  const leftBuffer = Buffer.from(String(left));
  const rightBuffer = Buffer.from(String(right));
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

function readCookie(headers, name) {
  const entry = readHeader(headers, 'cookie').split(';').map((part) => part.trim()).find((part) => part.startsWith(`${name}=`));
  if (!entry) return '';
  try {
    return decodeURIComponent(entry.slice(name.length + 1));
  } catch {
    return '';
  }
}

function makeSession(username, id) {
  const payload = Buffer.from(JSON.stringify({ username, id, exp: Date.now() + sessionDurationSeconds * 1000 })).toString('base64url');
  const signature = createHmac('sha256', sessionSecret).update(payload).digest('base64url');
  return `${payload}.${signature}`;
}

function readSession(headers) {
  if (!sessionSecret) return null;
  const [payload, signature, extra] = readCookie(headers, 'ase_admin_session').split('.');
  if (!payload || !signature || extra) return null;
  const expectedSignature = createHmac('sha256', sessionSecret).update(payload).digest('base64url');
  if (!safeEqualStrings(signature, expectedSignature)) return null;
  try {
    const session = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!session.id || !session.username || typeof session.exp !== 'number' || session.exp <= Date.now()) return null;
    return session;
  } catch {
    return null;
  }
}

function setSessionCookie(username, id) {
  const secure = isProduction ? '; Secure' : '';
  return `ase_admin_session=${encodeURIComponent(makeSession(username, id))}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${sessionDurationSeconds}${secure}`;
}

function validateCredentials(usernameValue, passwordValue) {
  const username = typeof usernameValue === 'string' ? usernameValue.trim().toLowerCase() : '';
  const password = typeof passwordValue === 'string' ? passwordValue : '';
  if (!/^[a-z0-9._-]{3,32}$/.test(username)) {
    return { error: 'Use a username with 3–32 letters, numbers, dots, underscores or hyphens.' };
  }
  if (password.length < 10 || password.length > 128) {
    return { error: 'Use a password that is at least 10 characters long.' };
  }
  return { username, password };
}

async function registerAdmin(body, ip) {
  if (!takeRateLimit('register', ip, 5, 10 * 60 * 1000)) {
    return reply(429, { error: 'Too many attempts. Please wait and try again.' });
  }
  if (!registrationKey) return reply(503, { error: 'Master account registration is disabled. Set ADMIN_REGISTRATION_KEY on the server.' });
  if (!sessionSecret) return reply(503, { error: 'Master sessions are not configured. Set SESSION_SECRET on the server.' });
  if (!safeEqualStrings(body?.registrationKey || '', registrationKey)) {
    return reply(403, { error: 'The admin setup key is incorrect.' });
  }
  const credentials = validateCredentials(body?.username, body?.password);
  if (credentials.error) return reply(400, { error: credentials.error });

  try {
    const existingQuery = new URLSearchParams({ username: `eq.${credentials.username}`, select: 'id', limit: '1' });
    const existingAdmins = await databaseRequest(`admin_users?${existingQuery}`);
    if (existingAdmins?.length) return reply(409, { error: 'That username is already registered.' });

    const salt = randomBytes(16).toString('hex');
    const passwordHash = scryptSync(credentials.password, salt, 64).toString('hex');
    const rows = await databaseRequest('admin_users?select=id,username', {
      method: 'POST',
      body: [{ id: randomUUID(), username: credentials.username, password_salt: salt, password_hash: passwordHash }],
      prefer: 'return=representation',
    });
    const admin = rows?.[0];
    if (!admin) return reply(409, { error: 'That username is already registered.' });
    return reply(201, { authenticated: true, username: admin.username }, { 'set-cookie': setSessionCookie(admin.username, admin.id) });
  } catch (error) {
    if (error.status === 409) return reply(409, { error: 'That username is already registered.' });
    return databaseFailure(error);
  }
}

async function loginAdmin(body, headers, ip) {
  if (!takeRateLimit('login', ip, 10, 10 * 60 * 1000)) {
    return reply(429, { error: 'Too many attempts. Please wait and try again.' });
  }
  if (!sessionSecret) return reply(503, { error: 'Master sessions are not configured. Set SESSION_SECRET on the server.' });
  const username = typeof body?.username === 'string' ? body.username.trim().toLowerCase() : '';
  const password = typeof body?.password === 'string' ? body.password : '';
  if (!username || !password || password.length > 128) return reply(400, { error: 'Enter your username and password.' });

  try {
    const query = new URLSearchParams({ username: `eq.${username}`, select: 'id,username,password_salt,password_hash', limit: '1' });
    const rows = await databaseRequest(`admin_users?${query}`);
    const admin = rows?.[0];
    const enteredHash = scryptSync(password, admin?.password_salt || 'ase-invalid-user-salt', 64).toString('hex');
    if (!admin || !safeEqualStrings(enteredHash, admin.password_hash)) {
      return reply(401, { error: 'The username or password is incorrect.' });
    }
    return reply(200, { authenticated: true, username: admin.username }, { 'set-cookie': setSessionCookie(admin.username, admin.id) });
  } catch (error) {
    return databaseFailure(error);
  }
}

function validateMember(body) {
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const role = typeof body?.role === 'string' ? body.role.trim() : '';
  const domain = typeof body?.domain === 'string' ? body.domain : '';
  const dept = typeof body?.dept === 'string' ? body.dept.trim() : '';
  const year = typeof body?.year === 'string' ? body.year.trim() : '';
  if (!name || name.length > 100 || !role || role.length > 80 || !validDomains.includes(domain) || !dept || dept.length > 40 || !year || year.length > 20) {
    return { error: 'Enter a name, role, valid team, department and year.' };
  }
  return { name, role, domain, dept, year };
}

async function getTeam() {
  try {
    await ensureTeamSeeded();
    const query = new URLSearchParams({ select: 'id,name,role,domain,dept,year', order: 'domain.asc,sort_order.asc,created_at.asc' });
    return reply(200, await databaseRequest(`team_members?${query}`));
  } catch (error) {
    return databaseFailure(error);
  }
}

async function mutateTeamMember(method, memberId, body, headers) {
  if (!readSession(headers)) return reply(401, { error: 'Sign in with a master account to continue.' });
  const member = validateMember(body);
  if (member.error) return reply(400, { error: member.error });

  try {
    if (method === 'POST') {
      const rows = await databaseRequest('team_members?select=id,name,role,domain,dept,year', {
        method: 'POST',
        body: [{ id: randomUUID(), sort_order: Date.now(), ...member }],
        prefer: 'return=representation',
      });
      return reply(201, rows?.[0]);
    }

    const query = new URLSearchParams({ id: `eq.${memberId}`, select: 'id,name,role,domain,dept,year' });
    if (method === 'PUT') {
      const rows = await databaseRequest(`team_members?${query}`, { method: 'PATCH', body: member, prefer: 'return=representation' });
      if (!rows?.length) return reply(404, { error: 'That team member was not found.' });
      return reply(200, rows[0]);
    }

    const rows = await databaseRequest(`team_members?${query}`, { method: 'DELETE', prefer: 'return=representation' });
    if (!rows?.length) return reply(404, { error: 'That team member was not found.' });
    return reply(200, { deleted: true });
  } catch (error) {
    return databaseFailure(error);
  }
}

export async function handleApiRequest({ method, pathname, headers = {}, body, ip }) {
  const route = pathname.split('?')[0];
  const httpMethod = method.toUpperCase();

  if (httpMethod === 'GET' && route === '/api/health') {
    return reply(200, { ok: true, databaseConfigured: databaseReady() });
  }
  if (httpMethod === 'GET' && route === '/api/auth/me') {
    const session = readSession(headers);
    return reply(200, { authenticated: Boolean(session), username: session?.username || null });
  }
  if (httpMethod === 'POST' && route === '/api/auth/register') return registerAdmin(body, ip);
  if (httpMethod === 'POST' && route === '/api/auth/login') return loginAdmin(body, headers, ip);
  if (httpMethod === 'POST' && route === '/api/auth/logout') {
    const secure = isProduction ? '; Secure' : '';
    return reply(200, { authenticated: false }, { 'set-cookie': `ase_admin_session=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure}` });
  }
  if (httpMethod === 'GET' && route === '/api/about/team') return getTeam();
  if (httpMethod === 'POST' && route === '/api/about/team') return mutateTeamMember('POST', '', body, headers);

  const memberRoute = route.match(/^\/api\/about\/team\/([^/]+)$/);
  if (memberRoute && ['PUT', 'DELETE'].includes(httpMethod)) {
    let memberId;
    try {
      memberId = decodeURIComponent(memberRoute[1]);
    } catch {
      return reply(400, { error: 'Invalid team member id.' });
    }
    return mutateTeamMember(httpMethod, memberId, body, headers);
  }

  return reply(404, { error: 'API route not found.' });
}
