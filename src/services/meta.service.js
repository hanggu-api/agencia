const axios = require('axios');

const API_VERSION = 'v18.0';
const BASE_URL = `https://graph.facebook.com/${API_VERSION}`;

const metaApi = axios.create({
    baseURL: BASE_URL,
    params: {
        access_token: process.env.META_ACCESS_TOKEN,
    },
});

const createCampaign = async (campaignData) => {
    const { campaignName, objective, specialAdCategories } = campaignData;

    try {
        const response = await metaApi.post(`/${process.env.META_AD_ACCOUNT_ID}/campaigns`, {
            name: campaignName,
            objective: objective, // Ex: 'OUTCOME_TRAFFIC'
            status: 'PAUSED', // Começa pausada para configurar o resto
            special_ad_categories: specialAdCategories, // Ex: ['NONE']
        });

        console.log('Campanha criada com sucesso na Meta:', response.data);
        return response.data; // Retorna { id: 'campaign_id' }
    } catch (error) {
        console.error('Erro ao criar campanha na Meta:', error.response?.data || error.message);
        throw new Error('Falha ao criar campanha na Meta API.');
    }
};

module.exports = { createCampaign };
