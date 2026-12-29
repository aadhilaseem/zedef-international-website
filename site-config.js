/**
 * ZedEf International — Central Website Configuration
 * ------------------------------------------------------------------
 * Single file for all easy edits & handover to Mr. Rashid Irfani.
 * Update phone numbers, email, social links, legal details, or
 * toggle optional features below — no HTML editing required.
 */
window.ZEDEF_CONFIG = {
  brandName: "ZedEf International",
  brandShort: "ZedEf",
  tagline: "Excellence Beyond Boundaries",
  enquiryUrl: "https://portal.zfschools.com/api/public_enquiry.php",
  siteUrl: "https://zfschools.com/",
  copyrightYear: "2026–2027",

  // Contact details (fill UAE number & email once confirmed)
  contact: {
    indiaLabel: "Indian Admissions Desk",
    indiaPhoneDisplay: "+91 79077 34235",
    indiaPhoneTel: "+917907734235",
    indiaWhatsAppNumber: "917907734235",

    // Fill GCC/UAE number once confirmed (digits only for wa.me, e.g. "971501234567")
    uaeLabel: "GCC Admissions Desk",
    uaePhoneDisplay: "",
    uaeWhatsAppNumber: "",

    // Optional official email (hidden cleanly while empty)
    email: "",

    gccOfficeTitle: "GCC Regional Headquarters",
    gccOfficeAddress: "New Muweilah, Sharjah, UAE",
    indiaOfficeTitle: "India Regional Office",
    indiaOfficeAddress: "Kochi, Kerala, India",
  },

  // Official social media profiles (updated 24 Dec 2026)
  socials: [
    { name: "Instagram", handle: "@zedef.international", url: "https://www.instagram.com/zedef.international" },
    { name: "Facebook", handle: "zedef.international", url: "https://www.facebook.com/zedef.international" },
    { name: "TikTok", handle: "@zedef.international", url: "https://www.tiktok.com/@zedef.international" },
    { name: "Snapchat", handle: "@zedef.intl", url: "https://www.snapchat.com/@zedef.intl" },
  ],

  legal: {
    entityName: "ZedEf International",
    lastUpdated: "24 December 2026",
  },

  features: {
    enableFreeDemo: false,
    enableReferral: false,
    autoOpenApplyModal: true,
    autoOpenDelayMs: 8500,
    autoOpenScrollRatio: 0.38,
  },
};
