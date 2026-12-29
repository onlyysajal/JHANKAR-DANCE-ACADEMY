import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

export interface EnquiryRecord {
  id: string;
  fullName: string;
  phone: string;
  interestedClass: 'Dance' | 'Zumba' | 'Gymnastics';
  preferredTiming: string;
  message: string;
  submittedAt: string;
  source: 'website-enquiry-form';
}

const DATA_DIR = path.join(process.cwd(), 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');

/**
 * Persists an enquiry record to `data/enquiries.json` AND optionally forwards
 * to `ENQUIRY_WEBHOOK_URL` when configured in environment variables.
 * Fails honestly (throws) if neither persistence nor webhook succeeds.
 */
export async function saveEnquiry(
  input: Omit<EnquiryRecord, 'id' | 'submittedAt' | 'source'>
): Promise<EnquiryRecord> {
  const record: EnquiryRecord = {
    id: crypto.randomUUID(),
    ...input,
    submittedAt: new Date().toISOString(),
    source: 'website-enquiry-form',
  };

  let persistedLocally = false;
  let webhookDelivered = false;

  // 1. Optional external webhook / CRM / email automation endpoint
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhookUrl) {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) {
      throw new Error(`Enquiry webhook rejected submission (${response.status}).`);
    }
    webhookDelivered = true;
  }

  // 2. Local durable JSON store (for self-hosted Node.js deployments & local dev)
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    let existing: EnquiryRecord[] = [];
    try {
      const raw = await fs.readFile(ENQUIRIES_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
    existing.push(record);
    await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf8');
    persistedLocally = true;
  } catch (err) {
    if (!webhookDelivered) {
      throw new Error(
        `Unable to persist enquiry locally: ${err instanceof Error ? err.message : 'Storage error'}`
      );
    }
  }

  if (!persistedLocally && !webhookDelivered) {
    throw new Error('No enquiry destination is available.');
  }

  return record;
}
