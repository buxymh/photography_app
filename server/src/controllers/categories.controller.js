import prisma from '../lib/prisma.js';

export const getCategories = async (req, res) => {
    try{
        const categories = await prisma.categories.findMany();
        res.json(categories);
    } catch(error) {
        console.log(error);
        res.status(500).json({ error: 'error fetching categories' });
    }
};