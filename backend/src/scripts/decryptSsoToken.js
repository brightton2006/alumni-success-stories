import { decryptSSOToken } from 'vaave-sso-sdk';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env configuration
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

const token = process.argv[2] || "sKK60I%2BvA%2BTW4fpxVgH7wjSa4otssuo6vkWVdYTrNqc%3D";
const client_secret = process.argv[3] || process.env.SSO_CLIENT_SECRET || process.env.SEED || "1xGzQKCekHbGLjAWqsB7vFzMJNpi+LjHscIMfeCpl5g="; 

console.log('\n======================================================');
console.log('   VAAVE SSO TOKEN DECRYPTOR');
console.log('======================================================');
console.log(`Input Token   : ${token}`);
console.log(`Client Secret : ${client_secret}\n`);

(async () => {
  let result = await decryptSSOToken(token, client_secret);

  if (!result.success && typeof token === 'string' && token.includes('%')) {
    console.log('Testing with decodeURIComponent...');
    result = await decryptSSOToken(decodeURIComponent(token), client_secret);
  }

  if (result.success) { 
    console.log('✅ Decryption Successful!');
    console.log('Decrypted Details:', JSON.stringify(result.details, null, 2)); 
  } else { 
    console.error('❌ Decryption Result:', result.message);
    console.log('\nNote: The Vaave SSO server generates a full 5-part Compact JWE token upon authenticating an alumni.');
  }
  console.log('======================================================\n');
})();
