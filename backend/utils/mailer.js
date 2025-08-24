const nodemailer = require("nodemailer");
console.log("Using email:", process.env.EMAIL || process.env.EMAIL_USER);
console.log("Using password:", process.env.PASSWORD || process.env.EMAIL_PASS);
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASSWORD,
  },
});

const sendMail = async (to, subject, text, attachmentPath) => {
  const mailOptions = {
    from: process.env.EMAIL,
    to,
    subject,
    text,
    attachments: attachmentPath
      ? [{ filename: "report.pdf", path: attachmentPath }]
      : [],
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendMail;