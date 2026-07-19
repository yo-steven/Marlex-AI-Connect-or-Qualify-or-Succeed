const express = require('express');
const axios = require('axios');
const path = require('path');
const bodyParser = require('body-parser');
const rateLimit = require('express-rate-limit');
const validator = require('validator');
const sanitizeHtml = require('sanitize-html');

const app = express();

require('dotenv').config()

app.use(express.static(path.join(__dirname, 'crossFile')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.json());

// Serve static files from the 'public' directory
app.use('/', express.static(path.join(__dirname, '1 - homePage')));


app.use('/terms', express.static(path.join(__dirname, 'crossFile', 'terms.html')));
app.use('/privacy', express.static(path.join(__dirname, 'crossFile', 'privacy.html')));


// Additional Pages
app.get('/thankYou', (req, res) => {
  res.sendFile(path.join(__dirname, 'crossFile', 'thankYou.html'));
});


// Rate limiter configuration
const subscribeLimit = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour window
    max: 5, // limit each IP to 5 requests per windowMs
    message: {
        success: false,
        error: 'Too many subscription attempts. Please try again later.'
    },
    standardHeaders: true,
    legacyHeaders: false,
});
////////////////
// Mailing
////////////////
const nodemailer = require('nodemailer');
// Nodemailer configuration
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "exceeltrcode@gmail.com",
    pass: process.env.emailPassword,
  },
});

const validateEmail = (req, res, next) => {
    const { subscriberEmail, targetEmail } = req.body;

    // Basic sanitization
    const sanitizedSubscriberEmail = sanitizeHtml(subscriberEmail?.trim() || '', {
        allowedTags: [], // No HTML tags allowed
        allowedAttributes: {} // No attributes allowed
    });

    const sanitizedTargetEmail = sanitizeHtml(targetEmail?.trim() || '', {
        allowedTags: [],
        allowedAttributes: {}
    });

    // Validate emails
    if (!validator.isEmail(sanitizedSubscriberEmail)) {
        return res.status(400).json({
            success: false,
            error: 'Invalid subscriber email format'
        });
    }

    if (!validator.isEmail(sanitizedTargetEmail)) {
        return res.status(400).json({
            success: false,
            error: 'Invalid target email format'
        });
    }

    // sanitized emails to request
    req.sanitizedEmails = {
        subscriberEmail: sanitizedSubscriberEmail,
        targetEmail: sanitizedTargetEmail
    };

    next();
};

app.post('/api/subscribe', subscribeLimit, validateEmail, async (req, res) => {
  const { subscriberEmail, targetEmail } = req.body;
  const timestamp = new Date().toLocaleString();

  // HTML template for the email
  const htmlTemplate = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .header {
            background: linear-gradient(135deg, #4338ca 0%, #6366f1 100%);
            color: white;
            padding: 20px;
            text-align: center;
            border-radius: 10px 10px 0 0;
          }
          .content {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 0 0 10px 10px;
            border: 1px solid #e9ecef;
          }
          .footer {
            text-align: center;
            margin-top: 20px;
            font-size: 0.9em;
            color: #6c757d;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>New Newsletter Subscription</h2>
          </div>
          <div class="content">
            <p>A new user has subscribed to the ShareMe.Chat newsletter.</p>
            <p><strong>Subscriber Email:</strong> ${subscriberEmail}</p>
            <p><strong>Time of Subscription:</strong> ${timestamp}</p>
            <p>Please add this subscriber to your mailing list and grant future updates about ShareMe.Chat</p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} ShareMe.Chat. All rights reserved.</p>
            <p><small>This is an automated message from your website. Please do not reply to this email.</small></p>
          </div>
        </div>
      </body>
    </html>
  `;

  // Email configuration
  const mailOptions = {
    from: "exceeltrcode@gmail.com",
    to: targetEmail,
    subject: "ShareMe.Chat - New Newsletter Subscription",
    html: htmlTemplate
  };

  try {
    // Send the email
    await transporter.sendMail(mailOptions);

    // Send confirmation email to subscriber
    const subscriberMailOptions = {
      from: "exceeltrcode@gmail.com",
      to: subscriberEmail,
      subject: "Welcome to ShareMe.Chat Newsletter!",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body {
                font-family: Arial, sans-serif;
                line-height: 1.6;
                color: #333;
              }
              .container {
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
              }
              .header {
                background: linear-gradient(135deg, #4338ca 0%, #6366f1 100%);
                color: white;
                padding: 20px;
                text-align: center;
                border-radius: 10px 10px 0 0;
              }
              .content {
                background: #f8f9fa;
                padding: 20px;
                border-radius: 0 0 10px 10px;
                border: 1px solid #e9ecef;
              }
              .content a {
                color: #fff;
              }
              .footer {
                text-align: center;
                margin-top: 20px;
                font-size: 0.9em;
                color: #6c757d;
              }
              .button {
                background: #4338ca;
                color: white;
                padding: 12px 25px;
                text-decoration: none;
                border-radius: 5px;
                display: inline-block;
                margin: 20px 0;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h2>Welcome to ShareMe.Chat!</h2>
              </div>
              <div class="content">
                <p>Thank you for subscribing to our newsletter!</p>
                <p>You'll be among the first to receive:</p>
                <ul>
                  <li>Product updates and new features</li>
                  <li>Industry insights and best practices</li>
                  <li>Tips for improving customer engagement</li>
                  <li>Exclusive offers and promotions</li>
                </ul>
                <center>
                  <a href="https://shareme.chat" target="_blank" class="button">Visit Our Website</a>
                </center>
                <p>If you have any questions, feel free to reach out to our support team.</p>
              </div>
              <div class="footer">
                <p>© ${new Date().getFullYear()} ShareMe.Chat. All rights reserved.</p>
                <p><small>You received this email because you subscribed to our newsletter.</small></p>
              </div>
            </div>
          </body>
        </html>
      `
    };

    await transporter.sendMail(subscriberMailOptions);

    res.status(200).json({ 
      success: true, 
      message: "Subscription processed successfully" 
    });

  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ 
      success: false, 
      error: "Error processing subscription" 
    });
  }
});


// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});