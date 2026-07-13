/**
 * MOCK WhatsApp Service
 * Logs WhatsApp messages to console.
 * Replace with WhatsApp Business API in production.
 */

/**
 * Send a WhatsApp message (MOCK)
 * @param {string} to - Phone number (with country code)
 * @param {string} message - Message body
 */
const sendWhatsApp = async (to, message) => {
  console.log('──────────────────────────────────');
  console.log('💬 MOCK WHATSAPP MESSAGE SENT');
  console.log(`   To:      ${to}`);
  console.log(`   Message: ${message}`);
  console.log(`   Time:    ${new Date().toISOString()}`);
  console.log('──────────────────────────────────');

  return {
    success: true,
    mock: true,
    to,
    message,
  };
};

module.exports = { sendWhatsApp };
