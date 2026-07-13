/**
 * Unified Notification Service
 * Single interface to send notifications via any channel.
 */

const { sendEmail } = require('./emailService');
const { sendSMS } = require('./smsService');
const { sendWhatsApp } = require('./whatsappService');

/**
 * Send a notification
 * @param {Object} options
 * @param {string} options.type - 'email' | 'sms' | 'whatsapp'
 * @param {string} options.to - Recipient (email or phone)
 * @param {string} options.subject - Subject (for email)
 * @param {string} options.message - Message body
 */
const sendNotification = async ({ type, to, subject, message }) => {
  switch (type) {
    case 'email':
      return await sendEmail(to, subject, message);
    case 'sms':
      return await sendSMS(to, message);
    case 'whatsapp':
      return await sendWhatsApp(to, message);
    default:
      throw new Error(`Unknown notification type: ${type}`);
  }
};

module.exports = { sendNotification };
