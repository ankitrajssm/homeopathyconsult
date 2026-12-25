/**
 * ============================================================================
 * CENTRALIZED CLINIC DATA
 * ============================================================================
 * Edit EVERY piece of clinic-specific content right here.
 * No real clinic, doctor, or patient data is hardcoded in any component.
 * Replace the bracketed placeholders (e.g., [Clinic Name]) with your own details.
 */

export const clinicInfo = {
  name: "[Clinic Name]",
  shortName: "[Clinic Name]",
  tagline: "Classical Homeopathy & Holistic Family Care",
  establishedYear: "20XX",
  yearsOfTrust: "[15+]",
  copyrightYear: 2026,
  description:
    "[Clinic Name] is a modern, compassionate homeopathic practice dedicated to gentle, root-cause healing. Combining classical homeopathic wisdom with attentive family care, we tailor every remedy to your individual constitution, lifestyle, and long-term well-being.",

  // Contact Details (Replace with actual numbers, links, and email)
  phoneDisplay: "+91 00000 00000",
  phoneHref: "tel:+910000000000",
  whatsappDisplay: "+91 00000 00000",
  whatsappNumber: "910000000000", // digits only, with country code
  whatsappMessage:
    "Hello [Clinic Name], I would like to book a homeopathy consultation.",
  emergencyDisplay: "+91 00000 00000",
  emergencyHref: "tel:+910000000000",
  email: "hello@yourclinic.example",

  // Address & Map
  address: {
    line1: "[Building / Clinic Suite, Street Name]",
    line2: "[Area / Landmark, Neighborhood]",
    cityStatePin: "[City/Address, State — 000000]",
    country: "[Country]",
    full: "[Building / Clinic Suite, Street Name], [Area / Landmark], [City/Address, State — 000000]",
    directionsUrl: "https://maps.google.com/?q=New+Delhi",
    // Placeholder Google Maps embed URL — swap with your clinic's exact embed link
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224346.54004883842!2d77.04417347155065!3d28.52725273882469!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x52c2b7494e204dce!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  },

  // Clinic Timings
  timings: [
    { days: "Monday – Friday", hours: "09:30 AM – 01:30 PM | 04:30 PM – 08:00 PM" },
    { days: "Saturday", hours: "10:00 AM – 02:00 PM" },
    { days: "Sunday", hours: "Closed (Emergency / Online by Appointment)" },
  ],

  // Social Media Links
  socials: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
  },

  // Highlight / Announcement Strip on Home Page
  highlightStrip:
    "[Highlight: Online Video Consultations & Personalized Family Care Plans Available]",
};

/**
 * Helper to generate pre-filled WhatsApp URL
 */
export function getWhatsAppUrl(customMessage) {
  const msg = encodeURIComponent(customMessage || clinicInfo.whatsappMessage);
  return `https://wa.me/${clinicInfo.whatsappNumber}?text=${msg}`;
}

/**
 * Navigation Links
 */
export const navLinks = [
  { label: "Home", path: "/" },
  { label: "Homoeopathy", path: "/homoeopathy" },
  { label: "Treatments Available", path: "/treatments" },
  { label: "Myths and Facts", path: "/myths-and-facts" },
  { label: "Connect with Us", path: "/contact" },
];

/**
 * Hero & Section Background Images (Royalty-free Unsplash placeholders)
 */
export const mediaAssets = {
  heroBg:
    "https://images.unsplash.com/photo-1556679343-c7306c19bc6b?auto=format&fit=crop&w=1920&q=80",
  heroPortrait:
    "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=900&q=80",
  aboutBg:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80",
  appointmentBg:
    "https://images.unsplash.com/photo-1757802412806-433e4e60eec7?auto=format&fit=crop&w=1920&q=80",
  subpageHeaderBg:
    "https://images.unsplash.com/photo-1556679343-c7306c19bc6b?auto=format&fit=crop&w=1800&q=80",
};

/**
 * About / Family Doctor Banner Content
 */
export const aboutSection = {
  eyebrow: "Holistic Care for Every Generation",
  headline: "Your Friendly Neighbourhood Family Doctor",
  paragraphs: [
    "At [Clinic Name], [Dr. Full Name, BHMS, MD] brings over [XX] years of dedicated clinical experience in classical homeopathy. With a deep commitment to listening carefully and understanding each patient as a whole person, every consultation moves beyond surface symptoms to address the root cause of imbalance.",
    "Whether supporting a child's recurring immunity concerns, easing chronic allergies, or guiding families through long-term wellness goals, our philosophy stays simple: gentle, non-invasive remedies prescribed with patience, clarity, and medical integrity.",
  ],
  highlights: [
    { label: "Years of Practice", value: "[15+]" },
    { label: "Families Guided", value: "[5,000+]" },
    { label: "Gentle & Natural", value: "100%" },
  ],
};

/**
 * Doctors Showcase Grid (Supports 1 or multiple doctors seamlessly)
 */
export const doctors = [
  {
    id: "dr-primary",
    name: "[Dr. Full Name, BHMS, MD]",
    qualifications: "BHMS, MD (Hom.) — Classical Homeopathy",
    role: "Founder & Chief Homeopathic Physician",
    experience: "[15+ Years Clinical Experience]",
    image:
      "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=900&h=900&crop=faces&q=80",
    bio: "Specializes in constitutional prescribing, chronic respiratory care, dermatology, and women's holistic health.",
  },
  {
    id: "dr-associate",
    name: "[Dr. Associate Name, BHMS, MD]",
    qualifications: "BHMS, MD (Hom.) — Pediatrics & Lifestyle Care",
    role: "Senior Consultant Homeopath",
    experience: "[10+ Years Clinical Experience]",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&h=900&crop=faces&q=80",
    bio: "Focuses on pediatric immunity, digestive disorders, musculoskeletal support, and stress-related wellness.",
  },
];

/**
 * Patient Testimonials (5 realistic placeholder entries)
 */
export const testimonials = [
  {
    id: 1,
    name: "[Patient Name 1]",
    designation: "School Educator, [City]",
    quote:
      "My seasonal allergies used to disrupt months of my year. After thorough consultations at [Clinic Name], the individualized remedies brought steady, lasting relief without drowsiness.",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&h=240&crop=faces&q=80",
  },
  {
    id: 2,
    name: "[Patient Name 2]",
    designation: "Software Engineer, [City]",
    quote:
      "[Dr. Full Name, BHMS, MD] actually takes time to listen to your entire history, sleep, and stress triggers. That calm, unhurried approach made all the difference for my chronic migraines.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&h=240&crop=faces&q=80",
  },
  {
    id: 3,
    name: "[Patient Name 3]",
    designation: "Parent of Two, [City]",
    quote:
      "Both of our children love visiting the clinic. The gentle sweet globules are effortless to give, and we have noticed far fewer recurring colds over the past two winters.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&h=240&crop=faces&q=80",
  },
  {
    id: 4,
    name: "[Patient Name 4]",
    designation: "Architect, [City]",
    quote:
      "I appreciated how transparent and grounded the care plan was from day one. Follow-ups are easy—even online when I am travelling—and my digestive comfort has genuinely transformed.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&h=240&crop=faces&q=80",
  },
  {
    id: 5,
    name: "[Patient Name 5]",
    designation: "Retired Banker, [City]",
    quote:
      "Warm, spotless clinic environment and genuinely caring physicians. Their holistic guidance alongside my routine care helped improve my joint mobility and overall energy.",
    avatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=240&h=240&crop=faces&q=80",
  },
];

/**
 * Clinic Photo Gallery (2x2 Grid with Lightbox Slider)
 */
export const galleryImages = [
  {
    id: "exterior",
    title: "Clinic Exterior & Reception",
    caption: "A welcoming, calm sanctuary designed for stress-free visits.",
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    alt: "Bright modern exterior and reception view of [Clinic Name]",
  },
  {
    id: "waiting-area",
    title: "Comfortable Waiting Area",
    caption: "Natural light, soothing botanical tones, and serene seating.",
    src: "https://images.unsplash.com/photo-1519494140681-8b17d830a3e9?auto=format&fit=crop&w=1200&q=80",
    alt: "Clean, sunlit clinic waiting area with comfortable chairs",
  },
  {
    id: "consultation-room",
    title: "Private Consultation Room",
    caption: "Thoughtful one-on-one discussions in complete privacy.",
    src: "https://images.unsplash.com/photo-1778151270886-f227700b0eba?auto=format&fit=crop&w=1200&q=80",
    alt: "Private doctor consultation room for individualized assessments",
  },
  {
    id: "dispensary",
    title: "In-House Homeopathic Dispensary",
    caption: "Authentic, quality-checked remedies freshly prepared in-house.",
    src: "https://images.unsplash.com/photo-1757802412806-433e4e60eec7?auto=format&fit=crop&w=1200&q=80",
    alt: "Organized homeopathic dispensary with glass jars and botanical preparations",
  },
];

/**
 * Appointment CTA Banner Content
 */
export const appointmentBanner = {
  eyebrow: "Take the First Step Toward Balance",
  heading: "Book an Appointment",
  subtext:
    "Schedule an in-clinic visit or an online consultation with our physicians. Choose the channel that is easiest for you below.",
};

/**
 * Page 2: Homoeopathy — Core Principles & Consultation Steps
 */
export const homeopathyPageData = {
  title: "Understanding Homoeopathy",
  subtitle:
    "A gentle, time-tested system of natural medicine that works in harmony with your body's own restorative wisdom.",
  introHeading: "Healing the Person, Not Just the Label",
  introText:
    "Classical homeopathy views symptoms as meaningful signals of an underlying imbalance. By evaluating physical complaints alongside emotional patterns, sleep, medical history, and constitution, a homeopath selects a highly diluted, gentle remedy aimed at stimulating lasting self-regulation.",
  principles: [
    {
      id: "gentle",
      icon: "Leaf",
      title: "Gentle & Natural",
      description:
        "Prepared from natural botanical, mineral, and biological sources in carefully calibrated micro-doses that are non-habit forming and easy to take.",
    },
    {
      id: "root-cause",
      icon: "Target",
      title: "Root-Cause Healing",
      description:
        "Rather than merely masking recurring discomforts, homeopathy investigates triggers, constitutional tendencies, and long-standing patterns to foster durable recovery.",
    },
    {
      id: "individualized",
      icon: "Fingerprint",
      title: "Individualized Treatment",
      description:
        "No two people experience the same condition identically. Every prescription is uniquely matched to your personal symptom profile and lifestyle.",
    },
    {
      id: "all-ages",
      icon: "HeartHandshake",
      title: "Safe for All Ages",
      description:
        "Well-suited for infants, children, expectant mothers, adults, and seniors—and frequently integrated thoughtfully alongside conventional medical monitoring.",
    },
  ],
  consultationSteps: [
    {
      step: "01",
      title: "Book Your Session",
      description:
        "Reach out via WhatsApp, phone, email, or our contact form to choose an in-clinic or online consultation slot that fits your schedule.",
    },
    {
      step: "02",
      title: "In-Depth Case Taking",
      description:
        "Expect a relaxed 30–45 minute conversation covering your primary concerns, past medical history, daily habits, emotional well-being, and sensitivities.",
    },
    {
      step: "03",
      title: "Personalized Remedy Plan",
      description:
        "Your physician analyzes the full picture to select a tailored homeopathic prescription along with practical diet, sleep, and lifestyle pointers.",
    },
    {
      step: "04",
      title: "Guided Follow-Ups",
      description:
        "Periodic check-ins track progress gently, adjust potencies as your body responds, and help consolidate long-term vitality and resilience.",
    },
  ],
};

/**
 * Page 3: Treatments Available — Categories & Conditions
 */
export const treatmentsPageData = {
  title: "Treatments Available",
  subtitle:
    "Comprehensive constitutional and supportive homeopathic care tailored across acute and chronic everyday concerns.",
  disclaimer:
    "Homeopathic support is individualized and complements emergency or surgical care when medically indicated. Always inform your physician of ongoing medications.",
  categories: [
    {
      id: "respiratory",
      name: "Respiratory & Allergies",
      icon: "Wind",
      summary: "Supporting clearer breathing, calmer airways, and resilient seasonal immunity.",
      conditions: [
        "Allergic rhinitis & hay fever",
        "Sinusitis & nasal congestion",
        "Asthma & wheezing support",
        "Recurrent cough & bronchitis",
        "Chronic tonsillitis & adenoids",
        "Seasonal weather sensitivity",
      ],
    },
    {
      id: "skin-hair",
      name: "Skin & Hair",
      icon: "Sparkles",
      summary: "Gentle internal balance aimed at calmer skin clarity and healthy scalp nourishment.",
      conditions: [
        "Acne & hormonal breakouts",
        "Eczema & atopic dermatitis",
        "Psoriasis supportive care",
        "Chronic urticaria (hives)",
        "Hair fall, thinning & alopecia",
        "Dandruff & fungal skin patterns",
      ],
    },
    {
      id: "digestive",
      name: "Digestive & Lifestyle",
      icon: "Activity",
      summary: "Restoring comfortable digestion, metabolic steadiness, and healthy daily energy.",
      conditions: [
        "Acidity, GERD & gastritis",
        "Irritable bowel patterns (IBS)",
        "Chronic constipation & bloating",
        "Migraine & tension headaches",
        "Thyroid wellness support",
        "Sleep irregularity & fatigue",
      ],
    },
    {
      id: "joint",
      name: "Joint & Musculoskeletal",
      icon: "Bone",
      summary: "Easing stiffness and recurring aches while supporting active, mobile living.",
      conditions: [
        "Osteoarthritis & joint stiffness",
        "Rheumatoid support care",
        "Cervical & lumbar spondylosis",
        "Sciatica & lower back discomfort",
        "Frozen shoulder & tendonitis",
        "Gout & sports recovery support",
      ],
    },
    {
      id: "women-child",
      name: "Women & Child Health",
      icon: "Baby",
      summary: "Compassionate, gentle formulas through childhood milestones and every stage of womanhood.",
      conditions: [
        "PCOS & menstrual irregularity",
        "Menopausal transitions",
        "Uterine fibroids supportive care",
        "Recurrent childhood infections",
        "Childhood allergies & digestion",
        "Growth, focus & immunity support",
      ],
    },
    {
      id: "mental-wellness",
      name: "Mental Wellness & Stress",
      icon: "Brain",
      summary: "Holistic emotional grounding for busy minds, fatigue, and transitional stress.",
      conditions: [
        "Everyday stress & burnout",
        "Mild anxiety & restlessness",
        "Exam & performance nerves",
        "Grief & emotional overwhelm",
        "Insomnia & light sleep",
        "Low mood supportive care",
      ],
    },
  ],
};

/**
 * Page 4: Myths and Facts (8 interactive items)
 */
export const mythsFactsPageData = {
  title: "Myths and Facts",
  subtitle:
    "Clear, grounded answers to the most common questions and misconceptions surrounding homeopathic medicine.",
  items: [
    {
      id: 1,
      myth: "Homeopathy works too slowly for everyday or acute problems.",
      fact: "In well-matched acute cases—such as seasonal colds, sore throats, stomach upsets, or acute hives—homeopathic remedies can act noticeably quickly. Chronic conditions that developed over years naturally require steady, phased progress.",
    },
    {
      id: 2,
      myth: "Homeopathic remedies contain steroids or heavy metals.",
      fact: "Genuine, regulated homeopathic remedies dispensed by qualified physicians do not contain steroids or hidden painkillers. At [Clinic Name], all medicines are sourced strictly from licensed, certified pharmacies.",
    },
    {
      id: 3,
      myth: "Every patient with the same diagnosis receives the same medicine.",
      fact: "Classical homeopathy prescribes for the individual, not solely the diagnosis label. Two people with migraines or eczema often receive completely different remedies based on their triggers, constitution, and accompanying symptoms.",
    },
    {
      id: 4,
      myth: "You have to give up coffee, onion, or garlic permanently.",
      fact: "Permanent dietary bans are rarely necessary. Physicians usually only suggest spacing strong flavors (like mint or raw coffee) 15–20 minutes away from your dose so oral absorption stays optimal.",
    },
    {
      id: 5,
      myth: "Homeopathy cannot be taken alongside conventional medication.",
      fact: "In most situations, homeopathic remedies can be safely integrated alongside prescribed conventional medicines. Never stop an essential prescription abruptly—always coordinate adjustments with your doctors.",
    },
    {
      id: 6,
      myth: "Homeopathic pills are just plain sugar globules.",
      fact: "The sweet globules serve only as a clean, child-friendly carrier medium. They are medicated with specific liquid potencies prepared through precise pharmaceutical dilution and succussion protocols.",
    },
    {
      id: 7,
      myth: "Homeopathy always makes symptoms worse before getting better.",
      fact: "Gentle prescribing aims for smooth, comfortable improvement without dramatic aggravations. Occasionally, a brief mild shift may occur as the body rebalances, which your doctor closely guides you through.",
    },
    {
      id: 8,
      myth: "Homeopathy is only meant for minor issues or adults.",
      fact: "Homeopathic care supports people across all ages—from infants and school-age children to seniors—and is widely sought for recurring allergies, skin conditions, hormonal balance, migraines, and chronic lifestyle concerns.",
    },
  ],
};

/**
 * Page 5: Connect With Us
 */
export const contactPageData = {
  title: "Connect with Us",
  subtitle:
    "Have a question about a consultation, clinic timings, or online care? Our team is happy to assist you.",
  formHeading: "Request an Appointment",
  formSubtext:
    "Leave your preferred timing and brief concern below. This demo form shows an instant confirmation toast without sending external data.",
  toastMessage:
    "Appointment request noted! For immediate confirmation, please also reach out via WhatsApp or Phone.",
};
