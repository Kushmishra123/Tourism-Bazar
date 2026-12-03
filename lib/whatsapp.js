/**
 * Central WhatsApp Configuration and Messaging Utilities
 * Horizon Tourism & Visas Co.
 */

// Central business contact configuration
export const WHATSAPP_CONFIG = {
  phoneNumber: "918750737086", // Primary business WhatsApp (without '+' or special chars)
  displayNumber: "+91 8750737086",
  businessHours: "Mon - Sat: 9:30 AM - 7:30 PM (IST)",
  email: "wecare@tourismbazar.in",
  location: "Office No. 5B/169, Nizamuddin West, Delhi"
};

/**
 * Builds standard WhatsApp click-to-chat URL
 * @param {string} message - Plain text message to encode
 * @param {string} [phone] - Optional phone number override
 * @returns {string} wa.me URL
 */
export function buildWhatsAppUrl(message, phone = WHATSAPP_CONFIG.phoneNumber) {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}

/**
 * Formats a Void Ticket enquiry message
 */
export function formatVoidTicketMessage(data) {
  const tripType = data.tripType === 'round' ? 'Round Trip' : 'One Way';
  const returnInfo = data.tripType === 'round' && data.returnDate 
    ? `\n📅 *Return Date:* ${data.returnDate}` 
    : '';

  return `✈️ *NEW VOID TICKET / FLIGHT ITINERARY ENQUIRY*
━━━━━━━━━━━━━━━━━━━━
*Customer Details:*
👤 *Name:* ${data.fullName || 'Not provided'}
📱 *WhatsApp:* ${data.whatsapp || 'Not provided'}
✉️ *Email:* ${data.email || 'Not provided'}

*Flight Details:*
🔄 *Trip Type:* ${tripType}
🛫 *From:* ${data.fromAirport || 'Not specified'}
🛬 *To:* ${data.toAirport || 'Not specified'}
📅 *Departure Date:* ${data.departureDate || 'Not specified'}${returnInfo}
👥 *Passengers:* ${data.passengers || 1} Adult(s)

*Additional Notes / Requirements:*
${data.notes ? data.notes : 'None'}

━━━━━━━━━━━━━━━━━━━━
_Enquiry submitted via Horizon Tourism & Visas Co. portal._
_Please assist with verifiable void ticket / flight reservation details._`;
}

// Backwards-compatible alias
export const formatDummyTicketMessage = formatVoidTicketMessage;

/**
 * Formats one of the 4 Void Ticket / Return Cancellation / Live Hotel services from HeroSection or /void-ticket
 */
export function formatVoidServiceMessage({
  serviceTitle,
  tripType,
  from,
  to,
  departDate,
  returnDate,
  multiLeg1From,
  multiLeg1To,
  multiLeg1Date,
  multiLeg2From,
  multiLeg2To,
  multiLeg2Date,
  airline,
  destination,
  passengers,
  nights,
  checkInDate,
  notes,
}) {
  let detailsBlock = '';

  if (serviceTitle === 'CONFIRMED / LIVE HOTEL BOOKINGS') {
    detailsBlock = `🏨 *Destination:* ${destination || 'Not specified'}
📅 *Check-In Date:* ${checkInDate || 'Flexible'}
⏳ *Stay Duration:* ${nights || '5 Nights'}
👥 *Guests:* ${passengers || '2 Adults'}`;
  } else if (serviceTitle === 'INDIGO RETURN CANCELLATION TICKETS') {
    detailsBlock = `✈️ *Carrier:* IndiGo (Return Cancellation Option)
🛫 *Destination:* ${destination || 'UAE'}
📅 *Departure Date:* ${departDate || 'Flexible'}
📅 *Return Date:* ${returnDate || 'Flexible'}
👥 *Passengers:* ${passengers || '1 Adult'}`;
  } else if (serviceTitle === 'VOID TICKETS & RETURN CANCELLATION TICKETS') {
    detailsBlock = `✈️ *Preferred Airline:* ${airline || 'FlyDubai'}
🌍 *Destination:* ${destination || 'Russia'}
📅 *Departure Date:* ${departDate || 'Flexible'}
📅 *Return Date:* ${returnDate || 'Flexible'}
👥 *Passengers:* ${passengers || '1 Adult'}
💰 *Reference Range:* Starting From ₹1,100 – ₹3,500`;
  } else if (tripType === 'Multi City' && (multiLeg1From || multiLeg2From)) {
    detailsBlock = `🔄 *Trip Type:* Multi City
🛫 *Leg 1:* ${multiLeg1From} ➔ ${multiLeg1To} (${multiLeg1Date || 'Date TBD'})
🛫 *Leg 2:* ${multiLeg2From} ➔ ${multiLeg2To} (${multiLeg2Date || 'Date TBD'})
👥 *Passengers:* ${passengers || '1 Adult'}`;
  } else {
    const returnLine = tripType === 'Round Trip' ? `\n📅 *Return Date:* ${returnDate || 'Flexible'}` : '';
    detailsBlock = `${tripType ? `🔄 *Trip Type:* ${tripType}\n` : ''}${from ? `🛫 *From:* ${from}\n` : ''}🛬 *To / Destination:* ${to || destination || 'Flexible'}${departDate ? `\n📅 *Departure Date:* ${departDate}` : ''}${returnLine}
👥 *Passengers:* ${passengers || '1 Adult'}`;
  }

  return `✈️ *SERVICE ENQUIRY: ${serviceTitle}*
━━━━━━━━━━━━━━━━━━━━
${detailsBlock}
${notes ? `\n📌 *Notes:* ${notes}` : ''}

━━━━━━━━━━━━━━━━━━━━
_Enquiry from Horizon Tourism & Visas Co. Portal_
_Please share LIVE PNR / availability and lowest quote on WhatsApp._`;
}

/**
 * Formats a Visa Application enquiry message
 */
export function formatVisaEnquiryMessage({ nationality, country, visaType, customerName, phone, travelDate, notes }) {
  const nationalityLine = nationality ? `\n*Nationality:* ${nationality}` : '';
  return `🛂 *NEW VISA ASSISTANCE ENQUIRY*
━━━━━━━━━━━━━━━━━━━━${nationalityLine}
*Destination:* ${country || 'International Destination'}
*Visa Category:* ${visaType || 'Tourist / Business Visa'}

*Customer Details:*
👤 *Name:* ${customerName || 'Prospective Traveler'}
📱 *Contact:* ${phone || 'Not provided'}
📅 *Intended Travel Date:* ${travelDate || 'Flexible / Planning stage'}

*Specific Questions / Message:*
${notes ? notes : 'I would like to check document requirements, processing time, and assistance fees.'}

━━━━━━━━━━━━━━━━━━━━
_Enquiry via Horizon Tourism & Visas Co. Website_`;
}

/**
 * Formats a Hero Visa / Clearance quote enquiry message
 */
export function formatVisaQuoteMessage({ nationality, country, visaType, travellers }) {
  return `🛂 *VISA / CLEARANCE SERVICE ENQUIRY*
━━━━━━━━━━━━━━━━━━━━
🪪 *Nationality:* ${nationality || 'India'}
🌍 *Destination Country:* ${country || 'International Destination'}
📄 *Visa / Service Selected:* ${visaType || 'Tourist / Business Visa'}
👥 *Travellers Count:* ${travellers || '1 Traveller'}

━━━━━━━━━━━━━━━━━━━━
_Enquiry from Horizon Tourism & Visas Portal_
_Please share required document checklist, processing timeline, and exact quotation._`;
}

/**
 * Formats a Holiday Package enquiry message
 */
export function formatHolidayEnquiryMessage({ packageName, destination, duration, travelers, travelDate, customerName, phone, notes }) {
  return `🏖️ *HOLIDAY PACKAGE ENQUIRY*
━━━━━━━━━━━━━━━━━━━━
*Package:* ${packageName || 'Custom Holiday Package'}
*Destination:* ${destination || 'Not specified'}
*Duration:* ${duration || 'Custom'}

*Trip Requirements:*
👥 *Travelers:* ${travelers || '2 Adults'}
📅 *Target Month / Date:* ${travelDate || 'Upcoming season'}

*Customer Details:*
👤 *Name:* ${customerName || 'Traveler'}
📱 *Contact:* ${phone || 'Not provided'}

*Special Requests:*
${notes ? notes : 'Please share detailed itinerary, hotel options, and best quote.'}

━━━━━━━━━━━━━━━━━━━━
_Enquiry via Horizon Tourism & Visas Co._`;
}

/**
 * Formats a Documentation Service enquiry message
 */
export function formatDocumentationMessage({ serviceTitle, travelerName, phone, passportNumber, remarks }) {
  return `📋 *TRAVEL DOCUMENTATION ENQUIRY*
━━━━━━━━━━━━━━━━━━━━
*Service:* ${serviceTitle || 'Travel Documentation'}

*Customer Details:*
👤 *Name:* ${travelerName || 'Applicant'}
📱 *Contact:* ${phone || 'Not provided'}
🛂 *Passport / Reference:* ${passportNumber || 'Will provide on chat'}

*Specific Requirements:*
${remarks ? remarks : 'Please guide me through the required documents and submission process.'}

━━━━━━━━━━━━━━━━━━━━
_Enquiry via Horizon Tourism & Visas Co._`;
}

/**
 * Formats a General Contact enquiry message
 */
export function formatGeneralEnquiryMessage({ name, phone, email, subject, message }) {
  return `💬 *GENERAL TRAVEL ENQUIRY*
━━━━━━━━━━━━━━━━━━━━
*Customer:* ${name || 'Prospective Client'}
📱 *Phone:* ${phone || 'Not provided'}
✉️ *Email:* ${email || 'Not provided'}
📌 *Topic / Subject:* ${subject || 'General Assistance'}

*Message:*
${message || 'Hi, I need assistance with your travel services.'}

━━━━━━━━━━━━━━━━━━━━
_Sent from Horizon Tourism & Visas Co._`;
}

/**
 * Formats a Homepage Offering enquiry message
 */
export function formatOfferingEnquiryMessage(serviceTitle, highlight) {
  return `✨ *SERVICE ENQUIRY: ${serviceTitle.toUpperCase()}*
━━━━━━━━━━━━━━━━━━━━
🏷️ *Offering:* ${serviceTitle}
📌 *Highlights:* ${highlight || 'Direct Assistance'}

Hi Horizon Tourism team, I am interested in your ${serviceTitle} service. Please share rates, availability, and process details on WhatsApp.`;
}
