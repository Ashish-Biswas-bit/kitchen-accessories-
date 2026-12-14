import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Validate required fields
    const requiredFields = ['fullName', 'phone', 'address', 'deliveryZone', 'paymentMethod', 'quantity', 'totalAmount', 'eventId']
    const missingFields = requiredFields.filter(field => !body[field])

    if (missingFields.length > 0) {
      return NextResponse.json(
        { error: `Missing required fields: ${missingFields.join(', ')}` },
        { status: 400 }
      )
    }

    // Validate phone number (11-digit Bangladeshi number)
    const phoneRegex = /^01[3-9]\d{8}$/
    if (!phoneRegex.test(body.phone)) {
      return NextResponse.json(
        { error: 'Invalid phone number. Please enter a valid 11-digit Bangladeshi number (e.g., 01712345678)' },
        { status: 400 }
      )
    }

    // Validate delivery zone
    if (!['insideDhaka', 'outsideDhaka'].includes(body.deliveryZone)) {
      return NextResponse.json(
        { error: 'Invalid delivery zone' },
        { status: 400 }
      )
    }

    // Validate payment method
    const validPaymentMethods = ['cod', 'online']
    if (!validPaymentMethods.includes(body.paymentMethod)) {
      return NextResponse.json(
        { error: 'Invalid payment method' },
        { status: 400 }
      )
    }

    // Validate quantity
    if (body.quantity < 1 || body.quantity > 10) {
      return NextResponse.json(
        { error: 'Quantity must be between 1 and 10' },
        { status: 400 }
      )
    }

    // Log the order (in production, this would be saved to database)
    console.log('New order received:', {
      ...body,
      timestamp: new Date().toISOString(),
      ip: request.headers.get('x-forwarded-for') || 'unknown'
    })

    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: 'Order placed successfully!',
        orderId: crypto.randomUUID(),
        eventId: body.eventId
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Order API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}