import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
    service: "gmail",
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: "samudithakulathunga75@gmail.com",
        pass: process.env.GMAIL_APP_PASSWORD,
    },
});

export async function sendContactEmail(req, res) {
    try {
        console.log("Contact request received:", req.body); // Debug log

        const { name, email, subject, message } = req.body;

        // Check required fields
        if (!name || !email || !subject || !message) {
            return res.status(400).json({ 
                message: "All fields are required" 
            });
        }

        // Email to admin
        const adminMailOptions = {
            from: "samudithakulathunga75@gmail.com",
            to: "samudithakulathunga75@gmail.com",
            subject: `Contact Form: ${subject}`,
            html: `
                <h2>New Contact Form Submission</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Subject:</strong> ${subject}</p>
                <p><strong>Message:</strong></p>
                <p>${message}</p>
            `,
        };

        // Auto-reply to customer
        const customerMailOptions = {
            from: "samudithakulathunga75@gmail.com",
            to: email,
            subject: "Thank you for contacting I Computers",
            html: `
                <h2>Thank you for reaching out, ${name}!</h2>
                <p>We have received your message and will get back to you within 24 hours.</p>
                <p><strong>Your message:</strong></p>
                <p>${message}</p>
                <br/>
                <p>Best regards,</p>
                <p><strong>I Computers Team</strong></p>
            `,
        };

        // Send emails
        await transporter.sendMail(adminMailOptions);
        await transporter.sendMail(customerMailOptions);

        console.log("Emails sent successfully");
        res.status(200).json({ message: "Email sent successfully" });

    } catch (error) {
        console.log("Error details:", error);
        res.status(500).json({ 
            message: "Failed to send email", 
            error: error.message 
        });
    }
}