const { createSubscription } = require('../services/mercadopago.service');
const { db } = require('../services/firebase.service');

const subscribePlan = async (req, res) => {
    try {
        const { userId, userEmail, userName } = req.body; // O frontend deve enviar o ID do usuário logado

        // Lógica para criar a assinatura no Mercado Pago
        const subscription = await createSubscription(userEmail, userName);

        // Atualiza o status do usuário no Firestore
        await db.collection('users').doc(userId).update({
            'subscription.status': 'pending', // Aguardando pagamento
            'subscription.provider': 'mercadopago',
            'subscription.planId': process.env.MERCADO_PAGO_PLAN_ID,
        });

        // Retorna a URL de pagamento para o frontend redirecionar o usuário
        res.status(200).send({ payment_url: subscription.init_point });
    } catch (error) {
        console.error('Erro ao criar assinatura:', error);
        res.status(500).send({ error: 'Falha ao processar assinatura.' });
    }
};

module.exports = { subscribePlan };
