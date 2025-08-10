export const adminContactNotificationEmail = (
  userEmail,
  firstname,
  lastname,
  message,
  phoneNo,
  countrycode
) => {
  return `<!DOCTYPE html>
  <html>

  <head>
      <meta charset="UTF-8">
      <title>New Contact Form Submission</title>
      <style>
          body {
              background-color: #f5f5f5;
              font-family: Arial, sans-serif;
              font-size: 16px;
              line-height: 1.4;
              color: #333333;
              margin: 0;
              padding: 0;
          }

          .container {
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
              background-color: #ffffff;
              border-radius: 10px;
              box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          }

          .header {
              background-color: #FFD60A;
              color: #000000;
              padding: 20px;
              text-align: center;
              border-radius: 10px 10px 0 0;
              margin: -20px -20px 20px -20px;
          }

          .message {
              font-size: 24px;
              font-weight: bold;
              margin-bottom: 10px;
          }

          .body {
              font-size: 16px;
              margin-bottom: 20px;
          }

          .details {
              background-color: #f9f9f9;
              padding: 15px;
              border-radius: 5px;
              margin: 15px 0;
          }

          .detail-item {
              margin: 10px 0;
              font-size: 14px;
          }

          .detail-label {
              font-weight: bold;
              color: #555555;
          }

          .support {
              font-size: 14px;
              color: #666666;
              margin-top: 20px;
              text-align: center;
          }
      </style>
  </head>

  <body>
      <div class="container">
          <div class="header">
              <div class="message">New Contact Form Submission</div>
          </div>
          <div class="body">
              <p>You have received a new message through the contact form on StudyNotion.</p>
              
              <div class="details">
                  <div class="detail-item">
                      <span class="detail-label">Name:</span> ${firstname} ${lastname}
                  </div>
                  <div class="detail-item">
                      <span class="detail-label">Email:</span> ${userEmail}
                  </div>
                  <div class="detail-item">
                      <span class="detail-label">Phone:</span> ${countrycode} ${phoneNo}
                  </div>
                  <div class="detail-item">
                      <span class="detail-label">Message:</span>
                      <p style="margin: 5px 0 0 0; white-space: pre-wrap;">${message}</p>
                  </div>
              </div>
              
              <p>Please respond to this inquiry as soon as possible.</p>
          </div>
          <div class="support">
              This is an automated notification from StudyNotion Contact Form.
          </div>
      </div>
  </body>

  </html>`
}
