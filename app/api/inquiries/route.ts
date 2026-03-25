import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { companyName, contactName, email, phone, serviceType, message } = body

    // Validation
    if (!companyName || !contactName || !email || !phone || !serviceType || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // Log the inquiry (in production, save to Supabase)
    console.log('[v0] New inquiry received:', {
      companyName,
      contactName,
      email,
      phone,
      serviceType,
      message,
      timestamp: new Date().toISOString(),
    })

    // TODO: Insert into Supabase leads table once database is setup
    // const { data, error } = await supabase.from('leads').insert([{
    //   company_name: companyName,
    //   contact_name: contactName,
    //   email,
    //   phone,
    //   service_type: serviceType,
    //   message,
    //   status: 'new',
    // }])

    return NextResponse.json(
      { message: 'Inquiry received successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('[v0] Error processing inquiry:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
