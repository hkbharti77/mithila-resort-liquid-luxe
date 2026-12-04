import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateEnquiryForm,
  buildWhatsAppEnquiryMessage,
  buildWhatsAppEnquiryUrl,
  filterGalleryItems,
  type GalleryPhotoItem,
} from './enquiry.ts';

test('validateEnquiryForm rejects empty or invalid inputs', () => {
  const result = validateEnquiryForm(
    {
      fullName: 'A',
      mobileNumber: '12345',
      eventType: '',
      preferredDate: '',
      privacyAccepted: false,
    },
    true
  );

  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.mobileNumber);
  assert.ok(result.errors.eventType);
  assert.ok(result.errors.preferredDate);
  assert.ok(result.errors.privacyAccepted);
});

test('validateEnquiryForm accepts valid Indian phone and required fields', () => {
  const result = validateEnquiryForm(
    {
      fullName: 'Aarav Jha',
      mobileNumber: '+91 91420 84602',
      eventType: 'Wedding Celebration',
      preferredDate: '2027-02-14',
      privacyAccepted: true,
    },
    true
  );

  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('buildWhatsAppEnquiryMessage and URL include all provided fields', () => {
  const data = {
    fullName: 'Priya Mishra',
    mobileNumber: '9876543210',
    eventType: 'Evening Reception',
    preferredDate: '2027-03-10',
    guestCount: '450 Guests',
    accommodationRequired: 'Yes, Guest Suites',
    additionalRequirements: 'Traditional Mithila floral mandap setup',
  };

  const msg = buildWhatsAppEnquiryMessage(data);
  assert.ok(msg.includes('Priya Mishra'));
  assert.ok(msg.includes('Evening Reception'));
  assert.ok(msg.includes('450 Guests'));
  assert.ok(msg.includes('Traditional Mithila floral mandap setup'));

  const url = buildWhatsAppEnquiryUrl(data);
  assert.ok(url.startsWith('https://wa.me/919142084602?text='));
  assert.ok(url.includes(encodeURIComponent('Priya Mishra')));
});

test('filterGalleryItems returns all items for All Photos and filters specific category', () => {
  const mockItems: GalleryPhotoItem[] = [
    {
      id: '1',
      title: 'Grand Courtyard',
      category: 'Resort Exterior',
      caption: 'Evening reflection pool',
      aspect: 'landscape',
      image: '/img1.jpg',
      locationNote: 'Main Courtyard',
    },
    {
      id: '2',
      title: 'Lotus Mandap',
      category: 'Weddings',
      caption: 'Sacred ceremony setting',
      aspect: 'landscape',
      image: '/img2.jpg',
      locationNote: 'Ceremony Lawn',
    },
  ];

  assert.equal(filterGalleryItems(mockItems, 'All Photos').length, 2);
  assert.equal(filterGalleryItems(mockItems, 'Weddings').length, 1);
  assert.equal(filterGalleryItems(mockItems, 'Weddings')[0].id, '2');
});
