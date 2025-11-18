import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, brandName, goal, message } = body

    // Validate required fields
    if (!name || !email || !brandName || !goal || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Create transporter - configure with your email service SMTP settings
    const smtpPort = parseInt(process.env.SMTP_PORT || '587')
    const isSecure = process.env.SMTP_SECURE === 'true' || smtpPort === 465
    
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: smtpPort,
      secure: isSecure, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER || process.env.EMAIL_USER || 'info@smartadsglobal.com',
        pass: process.env.SMTP_PASS || process.env.EMAIL_PASSWORD,
      },
      tls: {
        // Do not fail on invalid certs
        rejectUnauthorized: false
      }
    })

    // Email content
    const mailOptions = {
      from: process.env.SMTP_FROM || process.env.SMTP_USER || 'info@smartadsglobal.com',
      to: 'info@smartadsglobal.com',
      replyTo: email, // So you can reply directly to the person who submitted
      subject: `New Brief from ${name} - ${brandName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2196f3;">New Brief Submission</h2>
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Brand Name:</strong> ${brandName}</p>
            <p><strong>Main Goal:</strong> ${goal}</p>
          </div>
          <div style="margin: 20px 0;">
            <h3 style="color: #333;">Message:</h3>
            <p style="white-space: pre-wrap; line-height: 1.6;">${message}</p>
          </div>
        </div>
      `,
      text: `
New Brief Submission

Name: ${name}
Email: ${email}
Brand Name: ${brandName}
Main Goal: ${goal}

Message:
${message}
      `,
    }

    // Send email
    await transporter.sendMail(mailOptions)

    return NextResponse.json(
      { message: 'Brief sent successfully!' },
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Error sending email:', error)
    return NextResponse.json(
      { error: 'Failed to send brief. Please try again or email us directly at info@smartadsglobal.com' },
      { status: 500 }
    )
  }
}

