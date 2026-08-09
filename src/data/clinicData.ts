import { ClinicInfo, VerifiedReview, VerifiedService } from '../types';

export const CLINIC_INFO: ClinicInfo = {
  name: 'Gemini Dental Implants & Laser Clinic',
  tagline: 'Advanced Dental Care, Precision Dental Implants & Modern Laser Dentistry in Bijnor',
  address: {
    line1: 'Kiratpur Road, Najibabad Road',
    line2: 'Bijnor Ho',
    landmark: 'Near S D Puram, National Highway-119, Near Vardhman College',
    city: 'Bijnor',
    state: 'Uttar Pradesh',
    pincode: '246701',
    fullAddress: 'Kiratpur Road, Najibabad Road, Near S D Puram, NH-119, Near Vardhman College, Bijnor, Uttar Pradesh 246701'
  },
  phone: '+918490841476',
  phoneFormatted: '+91 84908 41476',
  whatsapp: '918490841476',
  rating: 4.8,
  reviewCount: 100,
  googleMapsUrl: 'https://www.google.com/maps/place/Gemini+Dental+Implants+and+Laser+Clinic/@29.3860059,78.1436043,15z',
  googleMapsEmbedUrl: 'https://maps.google.com/maps?q=29.3860059,78.1436043&hl=en&z=15&output=embed',
  coordinates: {
    lat: 29.3860059,
    lng: 78.1436043
  },
  doctor: {
    name: 'Dr. Hemant Rastogi',
    title: 'Senior Dental Surgeon & Implantologist',
    qualifications: 'BDS, MDS (Master of Dental Surgery)',
    experienceYears: 19,
    specialization: 'Dental Implants, Laser Dentistry, Endodontics & Orthodontics',
    about: 'Dr. Hemant Rastogi (BDS, MDS) brings over 19 years of clinical expertise in restorative dentistry, precision tooth implants, laser treatments, and pain-free root canals. Dedicated to providing compassionate patient care with high hygiene standards in Bijnor.'
  }
};

export const VERIFIED_SERVICES: VerifiedService[] = [
  {
    id: 'rct',
    name: 'Root Canal Treatment (RCT)',
    shortDesc: 'Painless restorative treatment to save infected or severely damaged teeth.',
    fullDesc: 'Modern endodontic therapy designed to remove infection from inside the tooth pulp, relieve severe toothaches, and preserve your natural tooth structure using advanced rotary instruments.',
    highlights: ['Single & multi-visit root canals', 'Relieves acute tooth discomfort', 'Preserves natural tooth root'],
    iconName: 'Activity',
    category: 'core'
  },
  {
    id: 'implants',
    name: 'Artificial Teeth Implants',
    shortDesc: 'Permanent titanium dental implants to replace missing teeth with natural look & strength.',
    fullDesc: 'Permanent biocompatible artificial tooth roots implanted securely into the jawbone, providing solid support for natural-looking ceramic crowns and bridges.',
    highlights: ['Natural feel and chewing strength', 'Permanent missing tooth replacement', 'Prevents jawbone deterioration'],
    iconName: 'ShieldCheck',
    category: 'core'
  },
  {
    id: 'laser',
    name: 'Laser Dentistry',
    shortDesc: 'Minimally invasive, virtually bloodless dental procedures using medical soft laser.',
    fullDesc: 'State-of-the-art dental laser application for soft tissue management, gum contouring, infection sterilization, and faster healing with minimal swelling.',
    highlights: ['Minimal discomfort & fast healing', 'Bloodless gum treatments', 'Enhanced infection removal'],
    iconName: 'Zap',
    category: 'core'
  },
  {
    id: 'crowns',
    name: 'Ceramic Crowns & Bridges (Dental Caps)',
    shortDesc: 'Custom-fitted ceramic & zirconia dental crowns to protect & restore broken or capped teeth.',
    fullDesc: 'Durable, tooth-colored ceramic crowns and dental bridges engineered to restore full chewing capability and seamless natural smile aesthetics after RCT or tooth injury.',
    highlights: ['High aesthetic color matching', 'Durable ceramic & zirconia material', 'Restores full biting function'],
    iconName: 'Sparkles',
    category: 'cosmetic'
  },
  {
    id: 'braces',
    name: 'Dental Braces & Orthodontics',
    shortDesc: 'Precision orthodontic alignment for crooked teeth, gaps, and bite correction.',
    fullDesc: 'Tailored orthodontic treatments including ceramic and metal braces fixing to realign irregular teeth, correct crowded smiles, and improve oral posture.',
    highlights: ['Corrects gaps & crowding', 'Improves facial symmetry & smile confidence', 'Suitable for adults & teens'],
    iconName: 'Smile',
    category: 'ortho'
  },
  {
    id: 'cleaning',
    name: 'Teeth Cleaning & Scaling',
    shortDesc: 'Ultrasonic scaling procedure to remove plaque, tartar buildup, and gum deposits.',
    fullDesc: 'Professional ultrasonic tooth cleaning to remove tough plaque, stains, and calculus, promoting healthy gums and preventing gum disease (gingivitis).',
    highlights: ['Plaque & calculus removal', 'Stain reduction', 'Promotes healthy gums'],
    iconName: 'Droplet',
    category: 'preventive'
  },
  {
    id: 'whitening',
    name: 'Teeth Whitening Procedure',
    shortDesc: 'Safe, clinical smile brightening procedure to eliminate deep discoloration and yellow stains.',
    fullDesc: 'Clinical dental whitening procedure formulated to brighten yellowed or discolored teeth safely without harming protective tooth enamel.',
    highlights: ['Visibly brighter smile', 'Enamel-safe dental bleaching', 'Removes coffee & enamel stains'],
    iconName: 'Sun',
    category: 'cosmetic'
  },
  {
    id: 'fillings',
    name: 'Dental Fillings & Restorations',
    shortDesc: 'Tooth-colored composite resin fillings to repair cavities and restore decayed enamel.',
    fullDesc: 'Natural-looking composite restorations that seal cavities, prevent further tooth decay, and blend seamlessly with surrounding tooth color.',
    highlights: ['Seamless tooth-colored shade', 'Stops cavity progression', 'Reinforces tooth structure'],
    iconName: 'CheckCircle2',
    category: 'preventive'
  }
];

export const VERIFIED_REVIEWS: VerifiedReview[] = [
  {
    id: 'rev1',
    author: 'Verified Bijnor Resident',
    rating: 5,
    dateText: 'Verified Google Review',
    comment: 'Dr. Hemant Rastogi provides high standards of care. The clinic maintains exceptional hygiene and the root canal treatment was completely comfortable with great follow-up.',
    treatmentMentioned: 'Root Canal Treatment & Hygiene',
    source: 'Google Maps Review'
  },
  {
    id: 'rev2',
    author: 'Local Patient',
    rating: 5,
    dateText: 'Verified Google Review',
    comment: 'Got my dental braces done at Gemini Dental Clinic. Highly supportive doctor and staff. I noticed a wonderful change in my smile confidence and appearance!',
    treatmentMentioned: 'Dental Braces Fixing',
    source: 'Google Maps Review'
  },
  {
    id: 'rev3',
    author: 'Dental Implant Patient',
    rating: 5,
    dateText: 'Verified Google Review',
    comment: 'Best implant clinic in Bijnor! Dr. Rastogi explained the dental implant procedure thoroughly. Chewing feels completely natural now. Highly recommended!',
    treatmentMentioned: 'Artificial Teeth Implant',
    source: 'Google Maps Review'
  },
  {
    id: 'rev4',
    author: 'Patient Review',
    rating: 5,
    dateText: 'Verified Google Review',
    comment: 'Very polite doctor, state-of-the-art laser technology, and clean environment near Vardhman College on Kiratpur Road. Quick service and gentle hands.',
    treatmentMentioned: 'Laser Dentistry & Crown Fixing',
    source: 'Google Maps Review'
  }
];

export const SYMPTOM_HELP_ITEMS = [
  {
    symptom: 'Sharp Tooth Pain / Pain on Hot & Cold',
    recommendation: 'Root Canal Treatment (RCT)',
    serviceId: 'rct',
    description: 'Deep infection inside the tooth nerve usually requires root canal therapy to stop pain and preserve the natural root.'
  },
  {
    symptom: 'Missing Tooth / Gap in Bite',
    recommendation: 'Artificial Teeth Implant',
    serviceId: 'implants',
    description: 'Implants provide a permanent, jaw-anchored replacement that looks and functions like a real tooth.'
  },
  {
    symptom: 'Bleeding Gums / Persistent Bad Breath',
    recommendation: 'Teeth Cleaning & Laser Dentistry',
    serviceId: 'cleaning',
    description: 'Ultrasonic cleaning or laser gum sterilization removes calculus tartar and kills deep gum bacteria.'
  },
  {
    symptom: 'Crooked / Overlapping / Gapped Teeth',
    recommendation: 'Dental Braces & Orthodontics',
    serviceId: 'braces',
    description: 'Orthodontic braces gradually align teeth into proper position for improved function and aesthetics.'
  },
  {
    symptom: 'Chipped / Broken Tooth or Post-RCT Tooth',
    recommendation: 'Ceramic Crown (Dental Cap)',
    serviceId: 'crowns',
    description: 'A custom ceramic cap protects weakened teeth from cracking under chewing pressure.'
  }
];

export const FAQS = [
  {
    question: 'Where is Gemini Dental Implants & Laser Clinic located in Bijnor?',
    answer: 'The clinic is located on Kiratpur Road / Najibabad Road, near S D Puram, National Highway-119, close to Vardhman College in Bijnor, Uttar Pradesh (Pincode: 246701).'
  },
  {
    question: 'How do I book a consultation or appointment?',
    answer: 'You can call or WhatsApp the clinic directly at +91 84908 41476 or click the "Book Appointment" button on this website to submit an inquiry.'
  },
  {
    question: 'What key treatments are offered at Gemini Dental Clinic?',
    answer: 'The clinic specializes in Root Canal Treatment (RCT), Artificial Teeth Implants, Laser Dentistry, Ceramic Crowns & Bridges (Dental Caps), Dental Braces, Teeth Cleaning, Whitening, and Composite Fillings.'
  },
  {
    question: 'Who is the attending dentist at the clinic?',
    answer: 'Dr. Hemant Rastogi (BDS, MDS - Master of Dental Surgery) leads the clinic, offering over 19 years of clinical dental experience.'
  },
  {
    question: 'Is root canal treatment (RCT) painful?',
    answer: 'With modern dental anesthesia and precision rotary equipment used at the clinic, root canal procedures are performed smoothly with minimal discomfort, designed specifically to relieve acute toothache.'
  }
];
