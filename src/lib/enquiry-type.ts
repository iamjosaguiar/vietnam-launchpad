/**
 * Options for the required "What best describes your enquiry?" question on the
 * contact form. The form renders these and the contact API accepts only these
 * values, so the notification email always carries a known enquiry type.
 */
export const ENQUIRY_TYPES = [
  { value: 'job-offer-permit', label: 'I already have a job offer and need a work permit or TRC' },
  { value: 'business', label: 'I am setting up or running a business in Vietnam' },
  { value: 'visa-residency', label: 'I need a visa, TRC or residency help' },
  { value: 'tax-compliance', label: 'I need tax, accounting or company compliance help' },
  { value: 'other', label: 'Something else' },
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number]['value'];

/** Returns the enquiry type if the value is one of the allowed options, otherwise null. */
export function parseEnquiryType(value: unknown): EnquiryType | null {
  if (typeof value !== 'string') return null;
  const match = ENQUIRY_TYPES.find((option) => option.value === value.trim());
  return match ? match.value : null;
}

/** Human-readable label for an enquiry type, for the notification email. */
export function enquiryTypeLabel(value: EnquiryType): string {
  return ENQUIRY_TYPES.find((option) => option.value === value)?.label ?? value;
}
