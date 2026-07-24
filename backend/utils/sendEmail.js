const nodemailer = require('nodemailer');
require('dotenv').config({ path: './.env' });

exports.connect = () => {
    try {
        const transporter = nodemailer.createTransport({
            host: process.env.MAIL_HOST || 'smtp.gmail.com',
            port: Number(process.env.MAIL_PORT || 587),
            secure: false,
            auth: {
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASS,
            },
        });

        return transporter;
    } catch (error) {
        console.log('error for sending mail', error);
        return null;
    }
};