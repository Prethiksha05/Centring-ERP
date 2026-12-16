import { Injectable } from "@nestjs/common"
import * as nodemailer from "nodemailer"

@Injectable()
export class EmailService {
  private transporter = nodemailer.createTransport({
    service: "gmail",

    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  })

  async sendWelcomeEmail(
    name: string,
    email: string,
    role: string,
  ) {
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Welcome to CENTRING ERP</title>
        </head>

        <body style="
          margin: 0;
          padding: 0;
          background-color: #f4f8fb;
          font-family: Arial, Helvetica, sans-serif;
          color: #102a43;
        ">

          <div style="
            max-width: 680px;
            margin: 40px auto;
            background: #ffffff;
            border: 1px solid #d8e4ec;
            border-radius: 12px;
            overflow: hidden;
          ">

            <!-- HEADER -->
            <div style="
              background: #123b5d;
              padding: 32px;
              text-align: center;
            ">

              <h1 style="
                margin: 0;
                color: #ffffff;
                font-size: 28px;
                letter-spacing: 1px;
              ">
                CENTRING
              </h1>

              <p style="
                margin: 8px 0 0;
                color: #d8e8f2;
                font-size: 13px;
                letter-spacing: 1px;
              ">
                ENTERPRISE RESOURCE PLANNING
              </p>

            </div>

            <!-- CONTENT -->
            <div style="padding: 40px 36px;">

              <h2 style="
                margin: 0 0 18px;
                color: #102a43;
                font-size: 24px;
              ">
                Welcome to CENTRING ERP, ${name}!
              </h2>

              <p style="
                font-size: 15px;
                line-height: 1.7;
                color: #526b7a;
              ">
                We are pleased to confirm that your CENTRING ERP account
                has been created successfully.
              </p>

              <p style="
                font-size: 15px;
                line-height: 1.7;
                color: #526b7a;
              ">
                CENTRING ERP provides a centralized platform for managing
                business operations, customers, inventory, rentals,
                billing, payments, procurement and maintenance activities.
              </p>

              <!-- ACCOUNT DETAILS -->
              <div style="
                margin: 28px 0;
                padding: 22px;
                background: #f7fafc;
                border: 1px solid #d8e4ec;
                border-radius: 10px;
              ">

                <h3 style="
                  margin: 0 0 16px;
                  font-size: 16px;
                  color: #123b5d;
                ">
                  Your Account Details
                </h3>

                <p style="margin: 8px 0; font-size: 14px;">
                  <strong>Name:</strong> ${name}
                </p>

                <p style="margin: 8px 0; font-size: 14px;">
                  <strong>Email:</strong> ${email}
                </p>

                <p style="margin: 8px 0; font-size: 14px;">
                  <strong>Role:</strong> ${role}
                </p>

              </div>

              <!-- FEATURES -->
              <h3 style="
                color: #123b5d;
                font-size: 17px;
              ">
                What you can manage with CENTRING ERP
              </h3>

              <ul style="
                padding-left: 22px;
                color: #526b7a;
                font-size: 14px;
                line-height: 1.9;
              ">
                <li>Customer information and relationships</li>
                <li>Inventory and material availability</li>
                <li>Rental orders and material returns</li>
                <li>Invoices, billing and payments</li>
                <li>Purchases and suppliers</li>
                <li>Maintenance activities</li>
                <li>Employees and business operations</li>
              </ul>

              <!-- BUTTON -->
              <div style="
                text-align: center;
                margin: 32px 0;
              ">

                <a
                  href="http://localhost:5173/sign-in"
                  style="
                    display: inline-block;
                    padding: 13px 28px;
                    background: #123b5d;
                    color: #ffffff;
                    text-decoration: none;
                    border-radius: 7px;
                    font-size: 14px;
                    font-weight: bold;
                  "
                >
                  Sign In to CENTRING ERP
                </a>

              </div>

              <p style="
                font-size: 14px;
                line-height: 1.7;
                color: #71899a;
              ">
                If you did not create this account, please contact your
                system administrator immediately.
              </p>

              <p style="
                margin-top: 28px;
                font-size: 14px;
                line-height: 1.7;
                color: #526b7a;
              ">
                Thank you for choosing CENTRING ERP.
              </p>

              <p style="
                margin-top: 24px;
                font-size: 14px;
                color: #526b7a;
              ">
                Best regards,<br />
                <strong>CENTRING ERP Team</strong><br />
                Enterprise Resource Planning
              </p>

            </div>

            <!-- FOOTER -->
            <div style="
              padding: 20px 30px;
              background: #f7fafc;
              border-top: 1px solid #e8eef2;
              text-align: center;
            ">

              <p style="
                margin: 0;
                font-size: 11px;
                color: #8a9caa;
              ">
                © 2026 CENTRING ERP. All rights reserved.
              </p>

              <p style="
                margin: 6px 0 0;
                font-size: 11px;
                color: #8a9caa;
              ">
                This is an automated email. Please do not reply directly.
              </p>

            </div>

          </div>

        </body>
      </html>
    `

    await this.transporter.sendMail({
      from: `"CENTRING ERP" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Welcome to CENTRING ERP — Your Account Is Ready",
      html,
    })
  }

  async sendCustomerWelcomeEmail(
    name: string,
    email: string,
    phone: string,
    company: string,
    address: string,
  ) {
    const html = `
      <!DOCTYPE html>
      <html>
        <body style="
          margin: 0;
          padding: 0;
          background: #f4f8fb;
          font-family: Arial, Helvetica, sans-serif;
          color: #102a43;
        ">

          <div style="
            max-width: 680px;
            margin: 40px auto;
            background: #ffffff;
            border: 1px solid #d8e4ec;
            border-radius: 12px;
            overflow: hidden;
          ">

            <div style="
              background: #123b5d;
              padding: 32px;
              text-align: center;
            ">

              <h1 style="
                margin: 0;
                color: white;
                font-size: 28px;
              ">
                CENTRING
              </h1>

              <p style="
                margin: 8px 0 0;
                color: #d8e8f2;
                font-size: 13px;
                letter-spacing: 1px;
              ">
                ENTERPRISE RESOURCE PLANNING
              </p>

            </div>

            <div style="padding: 40px 36px;">

              <h2 style="
                margin: 0 0 18px;
                font-size: 24px;
              ">
                Welcome to CENTRING ERP, ${name}!
              </h2>

              <p style="
                color: #526b7a;
                font-size: 15px;
                line-height: 1.7;
              ">
                We are pleased to confirm that your customer profile
                has been successfully registered in our system.
              </p>

              <p style="
                color: #526b7a;
                font-size: 15px;
                line-height: 1.7;
              ">
                Your information will help us efficiently manage your
                rental orders, materials, billing, payments and service
                activities.
              </p>

              <div style="
                margin: 28px 0;
                padding: 22px;
                background: #f7fafc;
                border: 1px solid #d8e4ec;
                border-radius: 10px;
              ">

                <h3 style="
                  margin: 0 0 16px;
                  color: #123b5d;
                ">
                  Customer Information
                </h3>

                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Phone:</strong> ${phone}</p>
                <p><strong>Company:</strong> ${company || "-"}</p>
                <p><strong>Address:</strong> ${address || "-"}</p>

              </div>

              <p style="
                color: #526b7a;
                font-size: 14px;
                line-height: 1.7;
              ">
                If any of the information above is incorrect, please
                contact the responsible administrator.
              </p>

              <p style="
                margin-top: 28px;
                color: #526b7a;
                font-size: 14px;
              ">
                We look forward to serving you through CENTRING ERP.
              </p>

              <p style="
                margin-top: 24px;
                color: #526b7a;
                font-size: 14px;
              ">
                Best regards,<br />
                <strong>CENTRING ERP Team</strong><br />
                Enterprise Resource Planning
              </p>

            </div>

            <div style="
              padding: 20px;
              background: #f7fafc;
              border-top: 1px solid #e8eef2;
              text-align: center;
            ">

              <p style="
                margin: 0;
                color: #8a9caa;
                font-size: 11px;
              ">
                © 2026 CENTRING ERP. All rights reserved.
              </p>

            </div>

          </div>

        </body>
      </html>
    `

    await this.transporter.sendMail({
      from: `"CENTRING ERP" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Welcome to CENTRING ERP — Customer Registration Confirmed",
      html,
    })
  }
}