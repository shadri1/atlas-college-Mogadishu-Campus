/**
 * Atlas College - Central Configuration File
 * 
 * Update your school's official contact information, social links,
 * and admission settings here. Any changes made in this file will automatically
 * update the WhatsApp buttons, contact links, address displays, and pre-filled forms
 * across the entire website.
 */

const ATLAS_CONFIG = {
  // School Identity
  schoolName: "Atlas College",
  tagline: "Center for Educational & Professional Training",
  motto: "Your Success Partner ",
  institutionType: "Educational and Professional Training Institution",
  
  // Physical Location
  location: {
    street: "Digfer Road",
    city: "Mogadishu",
    region: "Banaadir",
    country: "Somalia",
    landmark: "Near Digfer Hospital Junction, Hodan District",
    fullAddress: "Digfer Road, Mogadishu, Banaadir, Somalia",
    // Coordinates for Google Maps embed (Digfer Road / Hodan, Mogadishu)
    mapCoordinates: {
      lat: 2.0469,
      lng: 45.3182,
      zoom: 15
    },
    // Google Maps embed URL centered on Digfer Road area in Mogadishu
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15948.423719875939!2d45.3090714!3d2.0469344!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3d58421c607a7dfd%3A0x6b09315eb0791494!2sDigfeer%2C%20Mogadishu%2C%20Somalia!5e0!3m2!1sen!2s!4v1710000000000!5m2!1sen!2s"
  },

  // Contact Details (Easily editable placeholders)
  contact: {
    // Replace with the official WhatsApp phone number including Somalia country code (252) without '+' or spaces, e.g. "252615000000"
    // DIGITS ONLY: country code + number, no "+", no spaces (wa.me requires this format)
    whatsappNumber: "252614339900",
    whatsappDisplay: "+252 61 433 9900",
    
    // Official WhatsApp default enquiry message
    whatsappDefaultMessage: "Hello Atlas College, I would like to enquire about your courses and admission requirements.",
    
    // Phone numbers
    phonePrimary: "+252614339900",
    phoneSecondary: "+252614339900",
    phoneTel: "+252614339900",
    
    // Emails
    emailGeneral: "info@atlascollege.so",
    emailAdmissions: "admissions@atlascollege.so",
    
    // Operational Hours
    workingHours: {
      days: "Saturday - Tuesday",
      hours: "6:30 AM - 8:30 PM",
      shifts: "Morning, Afternoon & Evening Sessions",
      weekend: "Friday: Classes"
    }
  },

  // Admission / Intake Information
  admission: {
    currentStatus: "Open for New Intake",
    intakeTerm: "Upcoming Intake - Enrolment Now Open",
    intakeNote: "Flexible class timings available: Morning (8:00 AM - 11:30 AM), Afternoon (2:00 PM - 5:00 PM), and Evening (5:30 PM - 8:30 PM)."
  },

  // Social Media Links (Editable placeholders)
  // IMPORTANT: replace these with your REAL page links (open your Facebook page / TikTok
  // profile in a browser and copy the address). Leave a value as "" to hide that icon.
  social: {
    facebook: "https://www.facebook.com/AtlasCollegeMogadishu/",
    tiktok: "https://www.tiktok.com/@atlascollege"
  }
};

// Export to window for global access
if (typeof window !== 'undefined') {
  window.ATLAS_CONFIG = ATLAS_CONFIG;
}
