const { auth, db } = require('../services/firebase.service');

const createUser = async (req, res) => {
    try {
        const { email, password, storeName, ownerName } = req.body;
        if (!email || !password || !storeName || !ownerName) {
            return res.status(400).send({ error: 'Todos os campos são obrigatórios.' });
        }

        const userRecord = await auth.createUser({ email, password, displayName: ownerName });
        const storeSlug = storeName.toLowerCase().replace(/\s+/g, '-'); // Gera URL amigável

        await db.collection('users').doc(userRecord.uid).set({
            ownerName,
            storeName,
            storeSlug,
            email,
            createdAt: new Date(),
            subscription: { status: 'inactive' }
        });

        res.status(201).send({ uid: userRecord.uid, email: userRecord.email });
    } catch (error) {
        console.error('Erro ao criar usuário:', error);
        if (error.code === 'auth/email-already-exists') {
            return res.status(409).send({ error: 'Este e-mail já está em uso.' });
        }
        res.status(500).send({ error: 'Ocorreu um erro interno.' });
    }
};

const getUserHomepage = async (req, res) => {
    try {
        const { store_slug } = req.params;
        const usersRef = db.collection('users');
        const snapshot = await usersRef.where('storeSlug', '==', store_slug).limit(1).get();

        if (snapshot.empty) {
            return res.status(404).render('error_page', { message: 'Loja não encontrada.' });
        }

        const userData = snapshot.docs[0].data();
        // Renderiza o template EJS com os dados do usuário
        res.render('homepage.template', {
            storeName: userData.storeName,
            ownerName: userData.ownerName,
            // Você pode adicionar mais dados aqui, como campanhas ativas
        });

    } catch (error) {
        console.error("Erro ao buscar homepage:", error);
        res.status(500).render('error_page', { message: 'Ocorreu um erro no servidor.' });
    }
};


module.exports = { createUser, getUserHomepage };
