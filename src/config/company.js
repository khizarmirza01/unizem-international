// Replace null values only with verified company details. Null registration values are hidden.
export const company = {
  name: "UniZem International",
  email: "info@unizeminternational.com", // e.g. sales@yourdomain.com
  phone: "+91-7276605779", // e.g. +91XXXXXXXXXX
  whatsappNumber: "7276605779", // digits only, include country code; no + or spaces
  registeredAddress: "Mumbai, India",
  registrations: {
    iec: "LYJPS0934D", // [IEC NUMBER]
    spicesBoardCres: "abc12345", // [SPICES BOARD CRES NUMBER]
    fssai: "abc12345", // [FSSAI NUMBER]
    gst: "abc12345", // [GST NUMBER]
  },
  formEndpoint: 'https://formspree.io/f/mbgypppp', // [FORM ENDPOINT: Formspree URL or your serverless endpoint]
  recaptchaSiteKey: null, // Optional: [RECAPTCHA SITE KEY]
  sampleLabReportUrl: null, // [PLACEHOLDER]; hidden until a real report is uploaded
};
