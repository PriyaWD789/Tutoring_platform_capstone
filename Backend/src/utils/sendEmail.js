module.exports = async (to, subject, text) => {
  if (!process.env.BREVO_API_KEY || !process.env.EMAIL_FROM) return false;
  try {
    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': process.env.BREVO_API_KEY,
        'content-type': 'application/json',
        accept: 'application/json',
      },
      body: JSON.stringify({
        sender: { name: process.env.EMAIL_FROM_NAME || 'Tutoring', email: process.env.EMAIL_FROM },
        to: [{ email: to }],
        subject,
        textContent: text,
      }),
    });
    if (!res.ok) {
      console.error('Email failed:', res.status, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error('Email failed:', err.message);
    return false;
  }
};