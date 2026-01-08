const { createCampaign } = require('../services/meta.service');
const { db } = require('../services/firebase.service');

const createNewCampaign = async (req, res) => {
    try {
        const { userId, campaignName, objective } = req.body;

        // 1. Valida se o usuário tem uma assinatura ativa
        const userDoc = await db.collection('users').doc(userId).get();
        if (!userDoc.exists || userDoc.data().subscription.status !== 'active') {
            return res.status(403).send({ error: 'Assinatura inativa. Por favor, ative seu plano.' });
        }

        // 2. Cria a campanha na API da Meta
        const metaCampaign = await createCampaign({
            campaignName,
            objective,
            specialAdCategories: ['NONE']
        });

        // 3. Salva os detalhes da campanha no Firestore
        const campaignData = {
            userId,
            metaCampaignId: metaCampaign.id,
            name: campaignName,
            status: 'PAUSED',
            createdAt: new Date(),
        };
        const campaignRef = await db.collection('campaigns').add(campaignData);

        res.status(201).send({ success: true, campaignId: campaignRef.id, metaCampaignId: metaCampaign.id });
    } catch (error) {
        console.error('Erro no fluxo de criação de campanha:', error);
        res.status(500).send({ error: 'Falha ao criar campanha.' });
    }
};

module.exports = { createNewCampaign };
