/** Checks the built page: links resolve, nothing from the old profile is lost, and no phone number is published. Run after `npm run build`. */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BASE = '/arpan-profile/';
const raw = readFileSync('dist/index.html', 'utf8');
const text = raw.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&#39;|&#x27;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const problems = [];

const ids = new Set([...raw.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
for (const [, target] of raw.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
  if (target.startsWith('#')) {
    if (!ids.has(target.slice(1))) problems.push(`no element for ${target}`);
  } else if (target.startsWith('/')) {
    const path = target.startsWith(BASE) ? join('dist', target.slice(BASE.length)) : null;
    if (!path || !existsSync(path)) problems.push(`missing file for ${target}`);
  }
}

const KEEP = [
  '10 years', 'Associate Manager, Migration and Automation', 'Advanced Technology Centre', 'subject matter expert', 'Senior Platform Engineer (Deputy Manager)', 'Chennai', 'Dec 2026 to present', 'Jan 2025 to Dec 2026', '35', '200+ projects and 10,000+ applications', '75%', '~50%', 'zero critical CVEs', 'New Relic', '10,000+', '99.9%', '6,000+', '~60%', '~40%', '~30%', '~35%', '30+ services', '~45%', '~10 hours', '100%', '500GB+', '99.95%', '~25%', '20+ servers', '200+ servers', '2 weeks to 3 days', '50+ custom alerts', '15+ user journeys',
  'Renault Nissan', 'Accenture', 'PwC', 'Tata Consultancy Services', 'Capgemini', 'PR #5815', 'PR #418', 'PR #1404', 'repo-lister', 'k8s-ops',
  'CKAD', 'RHCE', 'RHCSA', 'AZ-900', 'Associate Cloud Engineer', 'Meghnad Saha', '7.8 / 10', 'Bengali', 'Kolkata',
  'Velero', 'cert-manager', 'Crossplane', 'Terraform', 'Kubebuilder', 'Kueue', 'Sveltos', 'Flagger', 'Kargo', 'Tekton', 'Kaniko', 'Oligo', 'CrowdStrike', 'Kyverno', 'OpenTelemetry', 'Ansible',
];
for (const fact of KEEP) if (!text.includes(fact)) problems.push(`lost from the page: ${fact}`);

if (/(?:\+91[\s-]?)?\b[6-9]\d{9}\b/.test(raw)) problems.push('looks like a phone number');

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`ok: links resolve, ${KEEP.length} facts present, no phone number`);
