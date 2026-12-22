// Replace null values only with verified company details. Null registration values are hidden.
export const company = {
  name: 'UniZem International',
  email: sales@unizeminternational.com, // e.g. sales@yourdomain.com
  phone: 1234567890, // e.g. +91XXXXXXXXXX
  whatsappNumber: 1234567890, // digits only, include country code; no + or spaces
  registeredAddress: mumbai,
  registrations: {
    iec: LYJPS0934D, // [IEC NUMBER]
    spicesBoardCres: abc12345, // [SPICES BOARD CRES NUMBER]
    fssai: abc12345, // [FSSAI NUMBER]
    gst: abc12345, // [GST NUMBER]
  },
  formEndpoint: null, // [FORM ENDPOINT: Formspree URL or your serverless endpoint]
  recaptchaSiteKey: null, // Optional: [RECAPTCHA SITE KEY]
  sampleLabReportUrl: null, // [PLACEHOLDER]; hidden until a real report is uploaded
};
