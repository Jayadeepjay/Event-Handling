export default function handler(req, res) {
  if (req.method === 'POST') {
    const formData = JSON.parse(req.body);
    // TODO: Use formData to generate real suggestions (call AI, database, etc.)
    const suggestions = {
      venues: ['Grand Palace', 'City Center Hall'],
      catering: ['Premium Catering', 'Buffet Service'],
      entertainment: ['Live Band', 'DJ Night'],
      budget: [
        { category: 'Venue', amount: 3000 },
        { category: 'Catering', amount: 2000 },
        { category: 'Entertainment', amount: 1000 },
      ],
      total: 6000,
    };
    res.status(200).json(suggestions);
  } else {
    res.status(405).json({ message: 'Method Not Allowed' });
  }
} 