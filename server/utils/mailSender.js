import nodemailer from "nodemailer";

const mailSender = async (email, title, body) => {
  console.log('log------------------------');

  try {
    let transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
      secure: false,
    });

    let info = await transporter.sendMail({
      from: `"Studynotion | Ramesh" <${process.env.MAIL_USER}>`,
      to: `${email}`,
      subject: `${title}`,
      html: `${body}`,
    });
    console.log("message----------------", info.response);
    return info;
  } catch (error) {
    console.log("-----------------error---------------", error.message);
    return error.message;
  }
};

export default mailSender;
