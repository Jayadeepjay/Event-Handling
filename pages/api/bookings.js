import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method === 'POST') {
    // Customer submits a new booking
    const booking = await prisma.booking.create({
      data: {
        gigId: req.body.gigId,
        customerId: req.body.customerId,
        vendorId: req.body.vendorId,
        date: req.body.date,
        time: req.body.time,
        guests: req.body.guests,
        status: 'pending',
        companyName: req.body.companyName,
        category: req.body.category,
      },
    });
    res.status(201).json(booking);
  } else if (req.method === 'GET') {
    // Fetch all bookings, or filter by customerId or vendorId
    const { customerId, vendorId } = req.query;
    let where = {};
    if (customerId) where.customerId = customerId;
    if (vendorId) where.vendorId = vendorId;
    const bookings = await prisma.booking.findMany({ where });
    res.status(200).json(bookings);
  } else if (req.method === 'PATCH') {
    // Vendor updates booking status
    const { id, status } = req.body;
    const booking = await prisma.booking.update({
      where: { id },
      data: { status },
    });
    res.status(200).json({ success: true, booking });
  } else {
    res.status(405).end();
  }
} 