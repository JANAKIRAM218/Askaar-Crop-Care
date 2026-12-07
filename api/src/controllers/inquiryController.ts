import { Request, Response } from 'express';
import DealerInquiry from '../models/DealerInquiry';
import nodemailer from 'nodemailer';

const sendAdminNotification = async (inquiry: any) => {
    // Only send if SMTP is configured
    if (!process.env.SMTP_HOST) return;

    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT),
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
    });

    const mailOptions = {
        from: process.env.SMTP_FROM,
        to: 'admin@askaar.com', // Replace with actual admin email
        subject: `New Dealer Inquiry: ${inquiry.businessName}`,
        text: `
      Name: ${inquiry.name}
      Business: ${inquiry.businessName}
      Phone: ${inquiry.phone}
      Message: ${inquiry.message}
    `,
    };

    try {
        await transporter.sendMail(mailOptions);
    } catch (error) {
        console.error('Email send failed:', error);
    }
};

export const createInquiry = async (req: Request, res: Response) => {
    try {
        const inquiry = new DealerInquiry(req.body);
        const createdInquiry = await inquiry.save();

        // Send email notification asynchronously
        sendAdminNotification(createdInquiry);

        res.status(201).json(createdInquiry);
    } catch (error) {
        res.status(400).json({ message: (error as Error).message });
    }
};

export const getInquiries = async (req: Request, res: Response) => {
    try {
        const { dealerType, status, startDate, endDate, interestedProduct, sortDirection } = req.query;
        let query: any = {};
        
        if (dealerType && dealerType !== 'All') {
            query.dealerType = dealerType;
        }

        if (status && status !== 'All') {
            query.status = status;
        }

        if (interestedProduct && interestedProduct !== 'All') {
            query.interestedProduct = { $regex: interestedProduct, $options: 'i' };
        }

        if (startDate || endDate) {
            query.createdAt = {};
            if (startDate) query.createdAt.$gte = new Date(startDate as string);
            if (endDate) {
                const end = new Date(endDate as string);
                end.setHours(23, 59, 59, 999);
                query.createdAt.$lte = end;
            }
        }
        
        const sortOrder = sortDirection === 'asc' ? 1 : -1;

        const inquiries = await DealerInquiry.find(query).sort({ createdAt: sortOrder });
        res.json(inquiries);
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

export const updateInquiryStatus = async (req: Request, res: Response) => {
    try {
        const inquiry = await DealerInquiry.findById(req.params.id);
        if (inquiry) {
            inquiry.status = req.body.status || inquiry.status;
            if (req.body.notes !== undefined) {
                inquiry.notes = req.body.notes;
            }
            const updatedInquiry = await inquiry.save();
            res.json(updatedInquiry);
        } else {
            res.status(404).json({ message: 'Inquiry not found' });
        }
    } catch (error) {
        res.status(400).json({ message: (error as Error).message });
    }
};
