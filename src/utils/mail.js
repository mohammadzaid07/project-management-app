import Mailgen from "mailgen";
import nodemailer from "nodemailer";

// Function to send email
const sendEmail = async (options) => {
    const mailGenerator = new Mailgen({
        theme: "default",
        product: {
            name: "Task Manager",
            link: "https://taskmanagelink.com"
        }
    })

    const emailPlainText = mailGenerator.generatePlaintext(options.mailgenContent)

    const emailHTML = mailGenerator.generate(options.mailgenContent)

    const transporter = nodemailer.createTransport({
        host: process.env.MAILTRAP_SMTP_HOST,
        port: process.env.MAILTRAP_SMTP_port,
        auth: {
            user: process.env.MAILTRAP_SMTP_USER,
            pass: process.env.MAILTRAP_SMTP_PASS,
        }
    })

    const mail = {
        from: "mail.taskmanager@text.com",
        to: options.email,
        subject: options.subject,
        text: emailPlainText,
        html: emailHTML
    }

    try {
        await transporter.sendMail(mail)
    } catch (error) {
        console.error("Email service failed silently. Maike sure that you have provided your MAILTRAP credentials in the .env file");
        console.error("Error:", error);
    }
}

// Content of Verification Mail
const emailVerificationMailContent = (username, verificationUrl) => {
    return {
        body: {
            name: username,
            intro: "Welcome to our App! We're very excited to have you on board.",
            action: {
                instructions: "To verify your email, please click on the following button",
                button: {
                    color: '#22BC66', // Optional action button color
                    text: "Verify your account",
                    link: verificationUrl,
                }
            },
            outro: "Need help, or have questions? Just reply to this email, we'd love to help."
        }
    }
}

// Content of Forgot Password Mail
const forgotPasswordMailContent = (username, passwordResetUrl) => {
    return {
        body: {
            name: username,
            intro: "We got a request to reset the password of your account.",
            action: {
                instructions: "To reset your password, please click on the following button",
                button: {
                    color: '#22BC66', // Optional action button color
                    text: "Reset Password",
                    link: passwordResetUrl,
                }
            },
            outro: "Need help, or have questions? Just reply to this email, we'd love to help."
        }
    }
}

export {
    emailVerificationMailContent,
    forgotPasswordMailContent,
    sendEmail
}