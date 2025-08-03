import { handleWhatsAppMessage } from '../lib/whatsapp-handler';

export default async (req, res) => {
  const { Body, From } = req.body;
  const response = await handleWhatsAppMessage(Body, From);
  res.status(200).send(response);
};