import test from 'node:test';
import assert from 'node:assert/strict';
import { BIHAR_DELIVERY_CITIES, resolveBiharCitySelection } from '../src/utils/biharDeliveryCities.js';

test('resolveBiharCitySelection resolves all 8 Bihar district dropdown options with valid 80xxxx-85xxxx PIN codes', () => {
  assert.equal(BIHAR_DELIVERY_CITIES.length, 8);
  for (const entry of BIHAR_DELIVERY_CITIES) {
    const resolved = resolveBiharCitySelection(entry.value, [{ city: 'Patna - Boring Road', district: 'Patna', pincode: '800001' }]);
    assert.equal(resolved.city, entry.value);
    assert.equal(resolved.district, entry.district);
    assert.match(resolved.pincode, /^8[0-5]\d{4}$/);
  }
});

test('resolveBiharCitySelection tolerates LocationContext objects with city instead of name', () => {
  const resolved = resolveBiharCitySelection('Boring Road', [{ city: 'Patna - Boring Road / Srikrishnapuri', district: 'Patna', pincode: '800001' }]);
  assert.equal(resolved.city, 'Boring Road');
  assert.equal(resolved.district, 'Patna');
  assert.equal(resolved.pincode, '800001');
});
