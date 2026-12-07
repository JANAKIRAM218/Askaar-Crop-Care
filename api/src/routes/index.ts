import express from 'express';
import { login, refresh } from '../controllers/authController';
import {
    getProducts,
    getProductBySlug,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
} from '../controllers/productController';
import {
    createInquiry,
    getInquiries,
    updateInquiryStatus,
} from '../controllers/inquiryController';
import { protect, admin } from '../middlewares/auth';

const router = express.Router();

// Auth
router.post('/admin/login', login);
router.post('/admin/refresh', refresh);

// Products
router.get('/products', getProducts);
router.get('/products/:slug', getProductBySlug);
router.get('/admin/products/:id', protect, getProductById);
router.post('/admin/products', protect, admin, createProduct);
router.put('/admin/products/:id', protect, admin, updateProduct);
router.delete('/admin/products/:id', protect, admin, deleteProduct);

// Dealer Inquiries
router.post('/dealer-inquiries', createInquiry);
router.get('/admin/dealer-inquiries', protect, getInquiries);
router.put('/admin/dealer-inquiries/:id', protect, updateInquiryStatus);

// Recent Activity
import { getActivities } from '../controllers/activityController';
router.get('/admin/activity', protect, getActivities);

// Employees
import {
    getEmployees,
    getEmployeeById,
    createEmployee,
    updateEmployee,
    deleteEmployee
} from '../controllers/employeeController';

router.get('/admin/employees', protect, getEmployees);
router.get('/admin/employees/:id', protect, getEmployeeById);
router.post('/admin/employees', protect, admin, createEmployee);
router.put('/admin/employees/:id', protect, admin, updateEmployee);
router.delete('/admin/employees/:id', protect, admin, deleteEmployee);

// Site Settings (Placeholder)
router.get('/site-settings', (req, res) => res.json({ title: 'Askaar Crop Care' }));

// Admin User Management (Settings)
import { 
    getAdminUsers, 
    createAdminUser, 
    updateAdminUser, 
    deleteAdminUser
} from '../controllers/adminUserController';

router.get('/admin/users', protect, admin, getAdminUsers);
router.post('/admin/users', protect, admin, createAdminUser);
router.put('/admin/users/:id', protect, admin, updateAdminUser);
router.delete('/admin/users/:id', protect, admin, deleteAdminUser);

// Brochures
import brochureRoutes from './brochureRoutes';
router.use('/brochures', brochureRoutes);

// Testimonials
import testimonialRoutes from './testimonialRoutes';
router.use('/testimonials', testimonialRoutes);

// Translation
import translationRoutes from './translationRoutes';
import publicTranslationRoutes from './publicTranslationRoutes';

router.use('/translate', protect, translationRoutes); // Helper for admin panel
router.use('/public/translate', publicTranslationRoutes); // Public translation API for website

export default router;
