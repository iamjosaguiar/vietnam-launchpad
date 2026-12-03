import assert from 'node:assert/strict';
import { register } from 'node:module';
import { afterEach, beforeEach, test } from 'node:test';
import { ENQUIRY_TYPES, enquiryTypeLabel, nextServiceForEnquiryType, parseEnquiryType } from '../src/lib/enquiry-type.ts';

// src/server/contact.ts imports through the "@/" alias. Map it to src/*.ts so
// the real handler can run under node --test.
const srcRoot = new URL('../src/', import.meta.url).href;
const aliasHook = `
export async function resolve(specifier, context, next) {
  if (specifier.startsWith('@/')) {
    return next(${JSON.stringify(srcRoot)} + specifier.slice(2) + '.ts', context);
  }
  return next(specifier, context);
}`;
register(`data:text/javascript,${encodeURIComponent(aliasHook)}`, import.meta.url);

const { POST } = await import('../src/server/contact.ts');

const env = {
  SENDGRID_API_KEY: 'test-key-not-real',
  CONTACT_EMAIL: 'team@example.com',
  FROM_EMAIL: 'contact@example.com',
};

const validBody = {
  enquiryType: 'job-offer-permit',
  name: 'Jane Doe',
  email: 'jane@example.com',
  phone: '+84901234567',
  company: '',
  companyType: 'Individual / Expat',
  investmentSize: '',
  service: 'work-permit',
  timeline: 'asap',
  situation: 'I have an offer from a language centre.',
};

function contactRequest(body) {
  return new Request('https://example.com/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

// Every outbound call is captured here. Nothing reaches SendGrid.
let sent;
const realFetch = globalThis.fetch;
const realConsoleError = console.error;

beforeEach(() => {
  sent = [];
  globalThis.fetch = async (url, init) => {
    sent.push({ url: String(url), payload: JSON.parse(init.body) });
    return new Response(null, { status: 202 });
  };
  console.error = () => {};
});

afterEach(() => {
  globalThis.fetch = realFetch;
  console.error = realConsoleError;
});

test('ENQUIRY_TYPES has the five options in order, with no job-help option', () => {
  assert.deepEqual(
    ENQUIRY_TYPES.map((t) => t.value),
    ['job-offer-permit', 'business', 'visa-residency', 'tax-compliance', 'other']
  );
  assert.deepEqual(
    ENQUIRY_TYPES.map((t) => t.label),
    [
      'I already have a job offer and need a work permit or TRC',
      'I am setting up or running a business in Vietnam',
      'I need a visa, TRC or residency help',
      'I need tax, accounting or company compliance help',
      'Something else',
    ]
  );
});

test('parseEnquiryType accepts only the allowed values', () => {
  for (const { value } of ENQUIRY_TYPES) {
    assert.equal(parseEnquiryType(value), value);
  }
  assert.equal(parseEnquiryType(' business '), 'business');
  for (const bad of ['', '   ', 'job-search', 'Business', 'I am setting up or running a business in Vietnam', undefined, null, 1, {}, ['other']]) {
    assert.equal(parseEnquiryType(bad), null, `rejects ${JSON.stringify(bad)}`);
  }
});

test('enquiryTypeLabel returns the option label', () => {
  assert.equal(enquiryTypeLabel('visa-residency'), 'I need a visa, TRC or residency help');
});

test('choosing job-offer-permit preselects the work-permit service', () => {
  assert.equal(nextServiceForEnquiryType('job-offer-permit', ''), 'work-permit');
  assert.equal(nextServiceForEnquiryType('job-offer-permit', 'company-setup'), 'work-permit');
});

test('choosing any other enquiry type keeps the current service', () => {
  for (const { value } of ENQUIRY_TYPES.filter((t) => t.value !== 'job-offer-permit')) {
    assert.equal(nextServiceForEnquiryType(value, ''), '', value);
    assert.equal(nextServiceForEnquiryType(value, 'work-permit'), 'work-permit', value);
    assert.equal(nextServiceForEnquiryType(value, 'trc'), 'trc', value);
  }
  assert.equal(nextServiceForEnquiryType('', 'work-permit'), 'work-permit');
});

test('contact API accepts the preselected job-offer-permit and work-permit pair', async () => {
  const service = nextServiceForEnquiryType('job-offer-permit', '');
  const res = await POST(contactRequest({ ...validBody, enquiryType: 'job-offer-permit', service }), env);
  assert.equal(res.status, 200);
  assert.equal(sent.length, 2);
});

test('contact API rejects a missing enquiryType and sends no email', async () => {
  const body = { ...validBody };
  delete body.enquiryType;
  const res = await POST(contactRequest(body), env);
  assert.equal(res.status, 400);
  assert.equal((await res.json()).error, 'Select what best describes your enquiry.');
  assert.equal(sent.length, 0);
});

test('contact API rejects an unknown or empty enquiryType and sends no email', async () => {
  for (const enquiryType of ['', 'job-search', 'JOB-OFFER-PERMIT', 42, null]) {
    const res = await POST(contactRequest({ ...validBody, enquiryType }), env);
    assert.equal(res.status, 400, `rejects ${JSON.stringify(enquiryType)}`);
  }
  assert.equal(sent.length, 0);
});

test('contact API accepts a valid enquiryType and includes it in the notification email', async () => {
  const res = await POST(contactRequest(validBody), env);
  assert.equal(res.status, 200);
  assert.equal((await res.json()).success, true);

  // Notification to the team, then the auto-reply, both to the mocked fetch.
  assert.equal(sent.length, 2);
  const notification = sent[0].payload;
  assert.deepEqual(notification.personalizations[0].to, [{ email: 'team@example.com' }]);
  const [text, html] = notification.content.map((c) => c.value);
  assert.ok(text.includes('Enquiry type: I already have a job offer and need a work permit or TRC (job-offer-permit)'));
  assert.ok(html.includes('<strong>Enquiry type:</strong> I already have a job offer and need a work permit or TRC (job-offer-permit)'));
});

test('every enquiryType option is accepted by the contact API', async () => {
  for (const { value, label } of ENQUIRY_TYPES) {
    sent = [];
    const res = await POST(contactRequest({ ...validBody, enquiryType: value }), env);
    assert.equal(res.status, 200, value);
    assert.ok(sent[0].payload.content[0].value.includes(`Enquiry type: ${label} (${value})`));
  }
});
