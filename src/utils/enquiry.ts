export interface EnquiryFormData {
  fullName: string;
  mobileNumber: string;
  eventType: string;
  preferredDate: string;
  guestCount?: string;
  accommodationRequired?: string;
  additionalRequirements?: string;
  privacyAccepted?: boolean;
}

export interface ValidationErrors {
  fullName?: string;
  mobileNumber?: string;
  eventType?: string;
  preferredDate?: string;
  privacyAccepted?: string;
}

export const RESORT_PHONE_DISPLAY = '+91 91420 84602';
export const RESORT_WHATSAPP_NUMBER = '919142084602';
export const RESORT_PHONE_TEL = 'tel:+919142084602';

export function validateEnquiryForm(
  data: EnquiryFormData,
  requirePrivacy: boolean = false
): { isValid: boolean; errors: ValidationErrors } {
  const errors: ValidationErrors = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const cleanedPhone = (data.mobileNumber || '').replace(/[\s\-()]/g, '');
  if (!cleanedPhone || !/^(\+91|91)?[6-9]\d{9}$/.test(cleanedPhone)) {
    errors.mobileNumber = 'Please enter a valid 10-digit Indian mobile number.';
  }

  if (!data.eventType || data.eventType.trim() === '') {
    errors.eventType = 'Please select an event category.';
  }

  if (!data.preferredDate || data.preferredDate.trim() === '') {
    errors.preferredDate = 'Please select your preferred celebration date.';
  }

  if (requirePrivacy && !data.privacyAccepted) {
    errors.privacyAccepted = 'Please acknowledge the enquiry privacy note before proceeding.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppEnquiryMessage(data: EnquiryFormData): string {
  const lines = [
    'Namaste Mithila Marriage Resort Team,',
    '',
    'I would like to enquire about hosting a celebration at your resort in Saharsa, Bihar:',
    `• Full Name: ${data.fullName.trim()}`,
    `• Mobile Number: ${data.mobileNumber.trim()}`,
    `• Event Type: ${data.eventType.trim()}`,
    `• Preferred Date: ${data.preferredDate.trim()}`,
  ];

  if (data.guestCount && data.guestCount.trim()) {
    lines.push(`• Estimated Guests: ${data.guestCount.trim()}`);
  }

  if (data.accommodationRequired && data.accommodationRequired.trim()) {
    lines.push(`• Guest Accommodation Needed: ${data.accommodationRequired.trim()}`);
  }

  if (data.additionalRequirements && data.additionalRequirements.trim()) {
    lines.push(`• Additional Details: ${data.additionalRequirements.trim()}`);
  }

  lines.push('');
  lines.push('Please share venue availability and site visit arrangements.');

  return lines.join('\n');
}

export function buildWhatsAppEnquiryUrl(data: EnquiryFormData): string {
  const message = buildWhatsAppEnquiryMessage(data);
  return `https://wa.me/${RESORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface GalleryPhotoItem {
  id: string;
  title: string;
  category:
    | 'Resort Exterior'
    | 'Weddings'
    | 'Receptions'
    | 'Decorations'
    | 'Guest Rooms'
    | 'Evening Views';
  caption: string;
  aspect: 'landscape' | 'portrait' | 'square';
  image: string;
  locationNote: string;
}

export function filterGalleryItems(
  items: GalleryPhotoItem[],
  selectedCategory: string
): GalleryPhotoItem[] {
  if (!selectedCategory || selectedCategory === 'All Photos') {
    return items;
  }
  return items.filter((item) => item.category === selectedCategory);
}
