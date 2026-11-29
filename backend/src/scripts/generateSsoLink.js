import { buildSSORedirectURL } from 'vaave-sso-sdk';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from backend or root
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

const serverDomain = process.env.SSO_SERVER_DOMAIN || 'alumni.nec.edu.in';
const clientId = process.argv[3] || process.env.SSO_CLIENT_ID || 'pmGbbv39yFwZfOB6';
const customRedirect = process.argv[2];

const defaultRedirectUrl = 'https://necalumni.nec.edu.in/alumnimain/api/nec/sso';

const targets = customRedirect ? [
  { name: 'Custom Redirect', url: customRedirect }
] : [
  {
    name: 'NEC Alumni Portal SSO Callback (Default / College Domain)',
    url: 'https://necalumni.nec.edu.in/alumnimain/api/nec/sso'
  },
  {
    name: 'Render Backend SSO Callback (Recommended)',
    url: 'https://alumni-success-stories-backend.onrender.com/api/auth/sso/callback'
  },
  {
    name: 'Render Backend NEC Alumni Path (/alumnimain/api/nec/sso)',
    url: 'https://alumni-success-stories-backend.onrender.com/alumnimain/api/nec/sso'
  },
  {
    name: 'Render Backend Root Callback (/sso)',
    url: 'https://alumni-success-stories-backend.onrender.com/sso'
  },
  {
    name: 'Render Frontend Login Page',
    url: 'https://alumni-success-stories-frontend.onrender.com/login'
  },
  {
    name: 'Localhost Backend Dev (/api/auth/sso/callback)',
    url: 'http://localhost:5000/api/auth/sso/callback'
  },
  {
    name: 'Localhost Frontend Dev (/login)',
    url: 'http://localhost:5173/login'
  }
];

console.log('\n======================================================');
console.log('   NEC ALUMNI VAAVE SSO LINK GENERATOR');
console.log('======================================================');
console.log(`SSO Server Domain : ${serverDomain}`);
console.log(`Client ID         : ${clientId}`);
console.log(`Client Secret     : ${process.env.SSO_CLIENT_SECRET || process.env.SEED || '1xGzQKCekHbGLjAWqsB7vFzMJNpi+LjHscIMfeCpl5g='}\n`);

// Print primary URL for the user's specific request
const primaryResult = buildSSORedirectURL({
  server_domain: serverDomain,
  client_id: clientId,
  redirect_url: defaultRedirectUrl
});

console.log('>>> PRIMARY REDIRECT LINK (as requested):');
console.log(`    Redirect URL : ${defaultRedirectUrl}`);
console.log(`    SSO Auth URL : ${primaryResult.url}\n`);

console.log('------------------------------------------------------');
console.log('All Target Options:');
console.log('------------------------------------------------------');

targets.forEach((target, index) => {
  const result = buildSSORedirectURL({
    server_domain: serverDomain,
    client_id: clientId,
    redirect_url: target.url
  });

  const base64Part = Buffer.from(target.url).toString('base64');

  console.log(`[${index + 1}] ${target.name}`);
  console.log(`    Target Destination : ${target.url}`);
  console.log(`    Base64 Encoding    : ${base64Part}`);
  console.log(`    Generated SSO Link : ${result.url}\n`);
});

console.log('======================================================');
console.log('Usage: node src/scripts/generateSsoLink.js <optional_redirect_url> <optional_client_id>');
console.log('======================================================\n');
