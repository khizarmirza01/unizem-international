// Replace null values only with verified company details. Null registration values are hidden.
export const company = {
  name: 'UniZem International',
  email: null, // e.g. sales@yourdomain.com
  phone: null, // e.g. +91XXXXXXXXXX
  whatsappNumber: null, // digits only, include country code; no + or spaces
  registeredAddress: null,
  registrations: {
    iec: null, // [IEC NUMBER]
    spicesBoardCres: null, // [SPICES BOARD CRES NUMBER]
    fssai: null, // [FSSAI NUMBER]
    gst: null, // [GST NUMBER]
  },
  formEndpoint: null, // [FORM ENDPOINT: Formspree URL or your serverless endpoint]
  recaptchaSiteKey: null, // Optional: [RECAPTCHA SITE KEY]
  sampleLabReportUrl: null, // [PLACEHOLDER]; hidden until a real report is uploaded
};
