import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { buyer_id, items, total_amount, shipping_address } = body

    if (!buyer_id || !items || !total_amount) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const orders = items.map((item: any) => ({
      buyer_id,
      seller_id: item.seller_id,
      product_id: item.product_id,
      quantity: item.quantity,
      total_amount: item.price * item.quantity,
      status: 'pending',
      shipping_address,
    }))

    const { data, error } = await supabase
      .from('orders')
      .insert(orders)
      .select()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    )
  }
}
