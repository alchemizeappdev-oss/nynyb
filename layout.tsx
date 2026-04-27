'use server'

import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export interface BookingData {
  service: string
  category: string
  price: number
  duration: string
  date: string
  time: string
  location: string
  name: string
  phone: string
  depositAmount: number
}

export async function createBooking(data: BookingData) {
  try {
    // Send email to business owner
    await resend.emails.send({
      from: 'SlayedByNy <onboarding@resend.dev>',
      to: 'slayedbyny22@gmail.com',
      subject: `New Booking Request - ${data.service}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #000; color: #fff; padding: 40px 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #D4AF37; font-size: 32px; margin: 0;">New Booking Request</h1>
            <p style="color: #888; font-size: 14px; margin-top: 5px;">SlayedByNy Appointment System</p>
          </div>

          <div style="background: #1a1a1a; border: 2px solid #D4AF37; border-radius: 12px; padding: 25px; margin-bottom: 20px;">
            <h2 style="color: #D4AF37; font-size: 18px; margin: 0 0 20px 0; border-bottom: 1px solid rgba(212,175,55,0.3); padding-bottom: 10px;">Service Details</h2>
            
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; color: #888; font-size: 14px;">Service:</td>
                <td style="padding: 8px 0; color: #fff; font-size: 14px; font-weight: bold; text-align: right;">${data.service}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #888; font-size: 14px;">Category:</td>
                <td style="padding: 8px 0; color: #fff; font-size: 14px; text-align: right;">${data.category}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #888; font-size: 14px;">Duration:</td>
                <td style="padding: 8px 0; color: #fff; font-size: 14px; text-align: right;">${data.duration}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #888; font-size: 14px; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 12px;">Price:</td>
                <td style="padding: 8px 0; color: #D4AF37; font-size: 18px; font-weight: bold; text-align: right; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 12px;">$${data.price}</td>
              </tr>
            </table>
          </div>

          <div style="background: #1a1a1a; border: 1px solid rgba(212,175,55,0.3); border-radius: 12px; padding: 25px; margin-bottom: 20px;">
            <h2 style="color: #D4AF37; font-size: 18px; margin: 0 0 20px 0; border-bottom: 1px solid rgba(212,175,55,0.3); padding-bottom: 10px;">Appointment Info</h2>
            
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; color: #888; font-size: 14px;">Date:</td>
                <td style="padding: 8px 0; color: #fff; font-size: 14px; font-weight: bold; text-align: right;">${data.date}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #888; font-size: 14px;">Time:</td>
                <td style="padding: 8px 0; color: #fff; font-size: 14px; font-weight: bold; text-align: right;">${data.time}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #888; font-size: 14px;">Location:</td>
                <td style="padding: 8px 0; color: #fff; font-size: 14px; text-align: right;">${data.location === 'sacramento' ? 'California' : 'Florida'}</td>
              </tr>
            </table>
          </div>

          <div style="background: #1a1a1a; border: 1px solid rgba(212,175,55,0.3); border-radius: 12px; padding: 25px; margin-bottom: 20px;">
            <h2 style="color: #D4AF37; font-size: 18px; margin: 0 0 20px 0; border-bottom: 1px solid rgba(212,175,55,0.3); padding-bottom: 10px;">Client Info</h2>
            
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; color: #888; font-size: 14px;">Name:</td>
                <td style="padding: 8px 0; color: #fff; font-size: 14px; font-weight: bold; text-align: right;">${data.name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #888; font-size: 14px;">Phone:</td>
                <td style="padding: 8px 0; color: #fff; font-size: 14px; text-align: right;"><a href="tel:${data.phone}" style="color: #D4AF37; text-decoration: none;">${data.phone}</a></td>
              </tr>
            </table>
          </div>

          <div style="background: rgba(212,175,55,0.1); border: 2px solid #D4AF37; border-radius: 12px; padding: 20px; margin-bottom: 20px;">
            <p style="margin: 0; color: #D4AF37; font-size: 14px; font-weight: bold; text-align: center;">
              ⚠️ Deposit Required: $${data.depositAmount} via CashApp ($boyyymom2023)
            </p>
            <p style="margin: 8px 0 0 0; color: #888; font-size: 12px; text-align: center;">
              Client should send screenshot of payment to confirm booking
            </p>
          </div>

          <div style="text-align: center; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.1);">
            <p style="color: #666; font-size: 12px; margin: 0;">This booking was submitted through slayedbyny.com</p>
          </div>
        </div>
      `,
    })

    return { success: true }
  } catch (error) {
    console.error('[v0] Booking email error:', error)
    return { success: false, error: 'Failed to send booking notification' }
  }
}
