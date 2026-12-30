export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { items } = req.body;
  const response = await fetch('https://api.mercadopago.com/checkout/preferences', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + process.env.MP_ACCESS_TOKEN
    },
    body: JSON.stringify({
      items: items.map(i => ({
        title: i.title,
        quantity: i.quantity,
        unit_price: Number(i.unit_price),
        currency_id: 'BRL'
      })),
      back_urls: {
        success: 'https://loja-print3d.vercel.app/?pagamento=sucesso',
        failure: 'https://loja-print3d.vercel.app/?pagamento=erro',
        pending: 'https://loja-print3d.vercel.app/?pagamento=pendente'
      },
      auto_return: 'approved'
    })
  });
  const data = await response.json();
  if (!response.ok) return res.status(500).json(data);
  return res.status(200).json({ init_point: data.init_point });
}
