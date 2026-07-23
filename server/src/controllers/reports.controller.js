import prisma from '../lib/prisma.js';

export const createReport = async (req, res) => {
    try{
        const { reporter_id, photo_id, reason, description } = req.body;
        const report = await prisma.reports.create({
            data: {
                reporter_id,
                photo_id,
                reason,
                description,
            }
        });
        res.status(201).json(report);
    } catch(error) {
        console.log(error);
        res.status(500).json({error: 'error submitting a report'});
    }
};

export const getAllReports = async (req, res) => {
    try{
        const reports = await prisma.reports.findMany({ orderBy: {created_at: 'desc'} });
        res.json(reports);
    } catch(error) {
        console.log(error);
        res.status(500).json({error: 'error submitting a report'});
    }
};

export const deleteReport = async (req, res) => {
    try{
        const {id} = req.body;
        await prisma.reports.delete({ where: {id} });
        res.status(204).send();
    } catch(error) {
        console.log(error);
        res.status(500).json({error: 'error deleting a report'});
    }
};