import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method === 'POST') {
    // Vendor submits a new gig
    const {
      companyName, category, vendor, details
    } = req.body;
    const gig = await prisma.gig.create({
      data: {
        companyName,
        category,
        vendorId: vendor.id,
        vendorName: vendor.name,
        vendorEmail: vendor.email,
        status: 'pending',
        description: details.description,
        address: details.address,
        staff: details.staff,
        pricingBasic: details.pricing.basic,
        pricingStandard: details.pricing.standard,
        pricingPremium: details.pricing.premium,
        availability: details.availability.join(','),
        portfolio: (details.portfolio || []).join(','),
      },
    });
    res.status(201).json(gig);
  } else if (req.method === 'GET') {
    // Fetch all gigs
    const gigs = await prisma.gig.findMany();
    res.status(200).json(gigs);
  } else if (req.method === 'PATCH') {
    // Admin approves/rejects a gig
    const { id, status } = req.body;
    const gig = await prisma.gig.update({
      where: { id },
      data: { status },
    });
    res.status(200).json({ success: true, gig });
  } else {
    res.status(405).end();
  }
} 