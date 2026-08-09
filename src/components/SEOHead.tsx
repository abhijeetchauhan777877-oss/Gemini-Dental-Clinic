import { useEffect } from 'react';
import { CLINIC_INFO } from '../data/clinicData';

export default function SEOHead() {
  useEffect(() => {
    // Set document title
    document.title = `${CLINIC_INFO.name} - Best RCT, Dental Implants & Laser Clinic in Bijnor`;

    // Inject JSON-LD LocalBusiness / MedicalBusiness Schema
    const schemaData = {
      '@context': 'https://schema.org',
      '@type': ['Dentist', 'MedicalBusiness', 'LocalBusiness'],
      'name': CLINIC_INFO.name,
      'description': CLINIC_INFO.tagline,
      'image': 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80',
      'telephone': CLINIC_INFO.phone,
      'url': window.location.href,
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': CLINIC_INFO.address.line1,
        'addressLocality': CLINIC_INFO.address.city,
        'addressRegion': CLINIC_INFO.address.state,
        'postalCode': CLINIC_INFO.address.pincode,
        'addressCountry': 'IN'
      },
      'geo': {
        '@type': 'GeoCoordinates',
        'latitude': CLINIC_INFO.coordinates.lat,
        'longitude': CLINIC_INFO.coordinates.lng
      },
      'aggregateRating': {
        '@type': 'AggregateRating',
        'ratingValue': CLINIC_INFO.rating.toString(),
        'reviewCount': CLINIC_INFO.reviewCount.toString(),
        'bestRating': '5',
        'worstRating': '1'
      },
      'medicalSpecialty': ['Dentistry', 'Endodontics', 'Implantology', 'Orthodontics'],
      'priceRange': '$$',
      'hasMap': CLINIC_INFO.googleMapsUrl
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'ld-json-schema';
    script.text = JSON.stringify(schemaData);

    const existing = document.getElementById('ld-json-schema');
    if (existing) {
      existing.remove();
    }
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById('ld-json-schema');
      if (el) el.remove();
    };
  }, []);

  return null;
}
