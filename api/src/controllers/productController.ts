import { Request, Response } from 'express';
import Product from '../models/Product';

export const getProducts = async (req: Request, res: Response) => {
    try {
        const pageSize = Number(req.query.limit) || 10;
        const page = Number(req.query.page) || 1;
        const category = req.query.category as string;
        let query: any = {};

        if (category) {
            // Token-based fuzzy matching
            // Splitting 'bio-pesticides' -> ['bio', 'pesticides'] -> search for both
            const words = category.split(/[- ]+/).filter(Boolean);

            const regexParts = words.map(w => {
                let word = w.toLowerCase();
                if (word.endsWith('s') && word.length > 3) word = word.slice(0, -1);
                // Escape special chars
                word = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                // Lookahead to ensure word exists anywhere in the string
                return `(?=.*${word})`;
            });

            const regexString = '^' + regexParts.join('');
            query.category = { $regex: new RegExp(regexString, 'i') };
        }

        const count = await Product.countDocuments(query);
        const products = await Product.find(query)
            .limit(pageSize)
            .skip(pageSize * (page - 1));

        res.json({ products, page, pages: Math.ceil(count / pageSize), count });
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

export const getProductBySlug = async (req: Request, res: Response) => {
    try {
        const product = await Product.findOne({ slug: req.params.slug }).populate('testimonials');
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

export const getProductById = async (req: Request, res: Response) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};



export const createProduct = async (req: Request, res: Response) => {
    try {
        const product = new Product(req.body);
        const createdProduct = await product.save();
        res.status(201).json(createdProduct);
    } catch (error) {
        res.status(400).json({ message: (error as Error).message });
    }
};

export const updateProduct = async (req: Request, res: Response) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            // Explicitly update fields to ensure Mongoose detects changes in arrays/nested objects
            if (req.body.name) product.name = req.body.name;
            if (req.body.slug) product.slug = req.body.slug;
            if (req.body.category) product.category = req.body.category;
            if (req.body.shortDescription) product.shortDescription = req.body.shortDescription;
            if (req.body.fullDescription) product.fullDescription = req.body.fullDescription;
            if (req.body.dosage) product.dosage = req.body.dosage;
            if (req.body.usageInstructions) product.usageInstructions = req.body.usageInstructions;
            if (req.body.brochureUrl !== undefined) product.brochureUrl = req.body.brochureUrl;

            // Arrays and Nested Objects
            if (req.body.benefits) product.benefits = req.body.benefits;
            if (req.body.availableSizes) product.availableSizes = req.body.availableSizes;
            if (req.body.images) product.images = req.body.images;
            if (req.body.targetCrops) product.targetCrops = req.body.targetCrops;
            if (req.body.testimonials) product.testimonials = req.body.testimonials;
            if (req.body.seo) product.seo = req.body.seo;
            if (req.body.qrCodeUrl !== undefined) product.qrCodeUrl = req.body.qrCodeUrl;

            const updatedProduct = await product.save();
            res.json(updatedProduct);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(400).json({ message: (error as Error).message });
    }
};

export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            await product.deleteOne();
            res.json({ message: 'Product removed' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};
