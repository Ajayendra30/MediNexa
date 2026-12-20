// src/utils/biharDeliveryCities.js
// District and default 8xxxxx PIN code mapping for Bihar delivery addresses.

export const BIHAR_DELIVERY_CITIES = [
  { value: 'Patna', label: 'Patna, Bihar', district: 'Patna', pincode: '800001' },
  { value: 'Gaya', label: 'Gaya', district: 'Gaya', pincode: '823001' },
  { value: 'Muzaffarpur', label: 'Muzaffarpur', district: 'Muzaffarpur', pincode: '842001' },
  { value: 'Bhagalpur', label: 'Bhagalpur', district: 'Bhagalpur', pincode: '812001' },
  { value: 'Darbhanga', label: 'Darbhanga', district: 'Darbhanga', pincode: '846004' },
  { value: 'Purnia', label: 'Purnia', district: 'Purnia', pincode: '854301' },
  { value: 'Begusarai', label: 'Begusarai', district: 'Begusarai', pincode: '851101' },
  { value: 'Ara', label: 'Ara (Bhojpur)', district: 'Bhojpur (Ara)', pincode: '802301' },
];

export function resolveBiharCitySelection(selectedCity, fallbackLocations = [], fallbackPincode = '800001') {
  const query = String(selectedCity || '').trim().toLowerCase();
  const cityMeta =
    BIHAR_DELIVERY_CITIES.find((entry) => entry.value.toLowerCase() === query) ||
    BIHAR_DELIVERY_CITIES.find(
      (entry) =>
        entry.label.toLowerCase().includes(query) ||
        entry.district.toLowerCase().includes(query)
    );
  if (cityMeta) {
    return {
      city: cityMeta.value,
      district: cityMeta.district,
      pincode: cityMeta.pincode,
    };
  }
  const matched = Array.isArray(fallbackLocations)
    ? fallbackLocations.find((d) => String(d?.name || d?.city || '').toLowerCase().includes(query))
    : null;
  return {
    city: selectedCity || 'Patna',
    district: matched?.district || selectedCity || 'Patna',
    pincode: matched?.pincode || fallbackPincode || '800001',
  };
}
