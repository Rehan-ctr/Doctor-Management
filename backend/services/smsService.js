/**
 * MOCK SMS Service
 * Logs SMS to console instead of sending real messages.
 * Replace with Twilio/MSG91 in production.
 */

/**
 * Send an SMS (MOCK)
 * @param {string} to - Phone number
 * @param {string} message - SMS body
 */
const sendSMS = async (to, message) => {
  console.log('──────────────────────────────────');
  console.log('📱 MOCK SMS SENT');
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

module.exports = { sendSMS };
