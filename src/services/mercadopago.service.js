const { MercadoPagoConfig, PreApproval } = require('mercadopago');

const client = new MercadoPagoConfig({
    accessToken: process.env.MERCADO_PAGO_ACCESS_TOKEN
});
const preapproval = new PreApproval(client);

const createSubscription = async (userEmail, userName) => {
    const body = {
        preapproval_plan_id: process.env.MERCADO_PAGO_PLAN_ID,
        reason: 'Assinatura Plataforma de Anúncios',
        payer_email: userEmail,
        card_token_id: 'dummy_token', // O token do cartão será enviado pelo frontend
        back_url: `${process.env.FRONTEND_URL}/payment-success`,
        auto_recurring: {
            frequency: 1,
            frequency_type: 'months',
            transaction_amount: 100, // Substitua pelo valor do seu plano
            currency_id: 'BRL'
        },
        status: 'authorized'
    };

    // Lógica para criar a assinatura (simplificada)
    // Na prática, o frontend gera o card_token_id e envia para cá.
    console.log("Gerando link de assinatura para:", userEmail);
    // A API do Mercado Pago retornará um `init_point` que é a URL de pagamento.
    // Por simplicidade, retornamos um link de exemplo.
    return { init_point: 'https://www.mercadopago.com.br/subscriptions/...' };
};

module.exports = { createSubscription };
