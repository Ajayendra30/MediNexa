import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';

const LocationContext = createContext(null);

// Exclusively Patna, Bihar Neighborhoods & Service Hubs
export const DEFAULT_LOCATIONS = [
  { city: 'Patna - Boring Road / Srikrishnapuri', pincode: '800001', district: 'Patna', state: 'Bihar', active: true, radiusKm: '2.5 km from Central Lab' },
  { city: 'Patna - Kankarbagh / Main Road', pincode: '800020', district: 'Patna', state: 'Bihar', active: true, radiusKm: '3.5 km from Central Lab' },
  { city: 'Patna - Fraser Road / Dakbunglow', pincode: '800001', district: 'Patna', state: 'Bihar', active: true, radiusKm: '2.0 km from Central Lab' },
  { city: 'Patna - Bailey Road / Sheikhpura', pincode: '800014', district: 'Patna', state: 'Bihar', active: true, radiusKm: '4.5 km from Central Lab' },
  { city: 'Patna - Rajendra Nagar / Bahadurpur', pincode: '800016', district: 'Patna', state: 'Bihar', active: true, radiusKm: '4.0 km from Central Lab' },
  { city: 'Patna - Patliputra Colony / Kurji', pincode: '800013', district: 'Patna', state: 'Bihar', active: true, radiusKm: '5.2 km from Central Lab' },
  { city: 'Patna - Danapur / Saguna More', pincode: '801503', district: 'Patna', state: 'Bihar', active: true, radiusKm: '8.5 km from Central Lab' },
  { city: 'Patna - Phulwari Sharif / AIIMS Road', pincode: '801505', district: 'Patna', state: 'Bihar', active: true, radiusKm: '7.8 km from Central Lab' },
  { city: 'Patna - Ashok Rajpath / PMCH', pincode: '800004', district: 'Patna', state: 'Bihar', active: true, radiusKm: '3.8 km from Central Lab' },
  { city: 'Patna - Exhibition Road / Gandhi Maidan', pincode: '800001', district: 'Patna', state: 'Bihar', active: true, radiusKm: '3.0 km from Central Lab' },
  { city: 'Patna - Hanuman Nagar / Lohia Nagar', pincode: '800020', district: 'Patna', state: 'Bihar', active: true, radiusKm: '4.2 km from Central Lab' },
  { city: 'Patna - Gardanibagh / Anisabad', pincode: '800002', district: 'Patna', state: 'Bihar', active: true, radiusKm: '4.8 km from Central Lab' },
];

export const PATNA_HUBS = DEFAULT_LOCATIONS;
export const BIHAR_DISTRICTS = DEFAULT_LOCATIONS;

export const LocationProvider = ({ children }) => {
  const { addToast } = useToast();
  const [currentLocation, setCurrentLocation] = useState(() => {
    try {
      const saved = localStorage.getItem('medinexa_location');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Ensure city is strictly Patna
        if (parsed.city && parsed.city.includes('Patna')) {
          return parsed;
        }
      }
      return DEFAULT_LOCATIONS[0];
    } catch {
      return DEFAULT_LOCATIONS[0];
    }
  });

  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('medinexa_location', JSON.stringify(currentLocation));
    } catch (e) {
      console.error(e);
    }
  }, [currentLocation]);

  const selectLocation = (loc) => {
    setCurrentLocation(loc);
    setIsLocationModalOpen(false);
    addToast(`Delivery & Pickup set to ${loc.city} (${loc.pincode})`, 'success');
  };

  const setByPincode = (pincode) => {
    const cleanPin = pincode.trim();
    const match = DEFAULT_LOCATIONS.find(l => l.pincode === cleanPin);
    if (match) {
      selectLocation(match);
      return { success: true, message: `Fastest service active in ${match.city}! Free Senior 10km pick-up active.` };
    }

    // Patna postal codes strictly start with 800xxx or 801xxx
    if (/^80[01]\d{3}$/.test(cleanPin)) {
      const customLoc = {
        city: `Patna (PIN: ${cleanPin})`,
        pincode: cleanPin,
        district: 'Patna',
        state: 'Bihar',
        active: true,
        radiusKm: 'Within Patna Coverage Area'
      };
      selectLocation(customLoc);
      return { success: true, message: `Active in Patna PIN ${cleanPin}. Reports in a single day guaranteed!` };
    }

    if (/^\d{6}$/.test(cleanPin)) {
      return { 
        success: false, 
        message: 'MediNexa operates exclusively in Patna, Bihar (PIN codes starting with 800xxx / 801xxx). Free 10km senior citizen pick-up & drop is active throughout Patna!' 
      };
    }

    return { success: false, message: 'Please enter a valid 6-digit Patna PIN code (e.g. 800001)' };
  };

  return (
    <LocationContext.Provider value={{
      currentLocation,
      selectLocation,
      setByPincode,
      isLocationModalOpen,
      openLocationModal: () => setIsLocationModalOpen(true),
      closeLocationModal: () => setIsLocationModalOpen(false),
    }}>
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
};
