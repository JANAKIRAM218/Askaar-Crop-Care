'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { MapPin, Mail, Phone, Clock, Users, Store, Award, Truck, Megaphone, BadgePercent, GraduationCap, CheckCircle2, Shield, Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import DealerJourneySection from '../../components/contact/DealerJourneySection';

// Full Country List with Dial Codes
const COUNTRIES = [
    { name: 'India', code: 'IN', dial_code: '+91' },
    { name: 'Afghanistan', code: 'AF', dial_code: '+93' },
    { name: 'Albania', code: 'AL', dial_code: '+355' },
    { name: 'Algeria', code: 'DZ', dial_code: '+213' },
    { name: 'American Samoa', code: 'AS', dial_code: '+1-684' },
    { name: 'Andorra', code: 'AD', dial_code: '+376' },
    { name: 'Angola', code: 'AO', dial_code: '+244' },
    { name: 'Anguilla', code: 'AI', dial_code: '+1-264' },
    { name: 'Antarctica', code: 'AQ', dial_code: '+672' },
    { name: 'Antigua and Barbuda', code: 'AG', dial_code: '+1-268' },
    { name: 'Argentina', code: 'AR', dial_code: '+54' },
    { name: 'Armenia', code: 'AM', dial_code: '+374' },
    { name: 'Aruba', code: 'AW', dial_code: '+297' },
    { name: 'Australia', code: 'AU', dial_code: '+61' },
    { name: 'Austria', code: 'AT', dial_code: '+43' },
    { name: 'Azerbaijan', code: 'AZ', dial_code: '+994' },
    { name: 'Bahamas', code: 'BS', dial_code: '+1-242' },
    { name: 'Bahrain', code: 'BH', dial_code: '+973' },
    { name: 'Bangladesh', code: 'BD', dial_code: '+880' },
    { name: 'Barbados', code: 'BB', dial_code: '+1-246' },
    { name: 'Belarus', code: 'BY', dial_code: '+375' },
    { name: 'Belgium', code: 'BE', dial_code: '+32' },
    { name: 'Belize', code: 'BZ', dial_code: '+501' },
    { name: 'Benin', code: 'BJ', dial_code: '+229' },
    { name: 'Bermuda', code: 'BM', dial_code: '+1-441' },
    { name: 'Bhutan', code: 'BT', dial_code: '+975' },
    { name: 'Bolivia', code: 'BO', dial_code: '+591' },
    { name: 'Bosnia and Herzegovina', code: 'BA', dial_code: '+387' },
    { name: 'Botswana', code: 'BW', dial_code: '+267' },
    { name: 'Brazil', code: 'BR', dial_code: '+55' },
    { name: 'British Indian Ocean Territory', code: 'IO', dial_code: '+246' },
    { name: 'British Virgin Islands', code: 'VG', dial_code: '+1-284' },
    { name: 'Brunei', code: 'BN', dial_code: '+673' },
    { name: 'Bulgaria', code: 'BG', dial_code: '+359' },
    { name: 'Burkina Faso', code: 'BF', dial_code: '+226' },
    { name: 'Burundi', code: 'BI', dial_code: '+257' },
    { name: 'Cambodia', code: 'KH', dial_code: '+855' },
    { name: 'Cameroon', code: 'CM', dial_code: '+237' },
    { name: 'Canada', code: 'CA', dial_code: '+1' },
    { name: 'Cape Verde', code: 'CV', dial_code: '+238' },
    { name: 'Cayman Islands', code: 'KY', dial_code: '+1-345' },
    { name: 'Central African Republic', code: 'CF', dial_code: '+236' },
    { name: 'Chad', code: 'TD', dial_code: '+235' },
    { name: 'Chile', code: 'CL', dial_code: '+56' },
    { name: 'China', code: 'CN', dial_code: '+86' },
    { name: 'Christmas Island', code: 'CX', dial_code: '+61' },
    { name: 'Cocos Islands', code: 'CC', dial_code: '+61' },
    { name: 'Colombia', code: 'CO', dial_code: '+57' },
    { name: 'Comoros', code: 'KM', dial_code: '+269' },
    { name: 'Cook Islands', code: 'CK', dial_code: '+682' },
    { name: 'Costa Rica', code: 'CR', dial_code: '+506' },
    { name: 'Croatia', code: 'HR', dial_code: '+385' },
    { name: 'Cuba', code: 'CU', dial_code: '+53' },
    { name: 'Curacao', code: 'CW', dial_code: '+599' },
    { name: 'Cyprus', code: 'CY', dial_code: '+357' },
    { name: 'Czech Republic', code: 'CZ', dial_code: '+420' },
    { name: 'Democratic Republic of the Congo', code: 'CD', dial_code: '+243' },
    { name: 'Denmark', code: 'DK', dial_code: '+45' },
    { name: 'Djibouti', code: 'DJ', dial_code: '+253' },
    { name: 'Dominica', code: 'DM', dial_code: '+1-767' },
    { name: 'Dominican Republic', code: 'DO', dial_code: '+1-809, 1-829, 1-849' },
    { name: 'East Timor', code: 'TL', dial_code: '+670' },
    { name: 'Ecuador', code: 'EC', dial_code: '+593' },
    { name: 'Egypt', code: 'EG', dial_code: '+20' },
    { name: 'El Salvador', code: 'SV', dial_code: '+503' },
    { name: 'Equatorial Guinea', code: 'GQ', dial_code: '+240' },
    { name: 'Eritrea', code: 'ER', dial_code: '+291' },
    { name: 'Estonia', code: 'EE', dial_code: '+372' },
    { name: 'Ethiopia', code: 'ET', dial_code: '+251' },
    { name: 'Falkland Islands', code: 'FK', dial_code: '+500' },
    { name: 'Faroe Islands', code: 'FO', dial_code: '+298' },
    { name: 'Fiji', code: 'FJ', dial_code: '+679' },
    { name: 'Finland', code: 'FI', dial_code: '+358' },
    { name: 'France', code: 'FR', dial_code: '+33' },
    { name: 'French Polynesia', code: 'PF', dial_code: '+689' },
    { name: 'Gabon', code: 'GA', dial_code: '+241' },
    { name: 'Gambia', code: 'GM', dial_code: '+220' },
    { name: 'Georgia', code: 'GE', dial_code: '+995' },
    { name: 'Germany', code: 'DE', dial_code: '+49' },
    { name: 'Ghana', code: 'GH', dial_code: '+233' },
    { name: 'Gibraltar', code: 'GI', dial_code: '+350' },
    { name: 'Greece', code: 'GR', dial_code: '+30' },
    { name: 'Greenland', code: 'GL', dial_code: '+299' },
    { name: 'Grenada', code: 'GD', dial_code: '+1-473' },
    { name: 'Guam', code: 'GU', dial_code: '+1-671' },
    { name: 'Guatemala', code: 'GT', dial_code: '+502' },
    { name: 'Guernsey', code: 'GG', dial_code: '+44-1481' },
    { name: 'Guinea', code: 'GN', dial_code: '+224' },
    { name: 'Guinea-Bissau', code: 'GW', dial_code: '+245' },
    { name: 'Guyana', code: 'GY', dial_code: '+592' },
    { name: 'Haiti', code: 'HT', dial_code: '+509' },
    { name: 'Honduras', code: 'HN', dial_code: '+504' },
    { name: 'Hong Kong', code: 'HK', dial_code: '+852' },
    { name: 'Hungary', code: 'HU', dial_code: '+36' },
    { name: 'Iceland', code: 'IS', dial_code: '+354' },
    { name: 'India', code: 'IN', dial_code: '+91' },
    { name: 'Indonesia', code: 'ID', dial_code: '+62' },
    { name: 'Iran', code: 'IR', dial_code: '+98' },
    { name: 'Iraq', code: 'IQ', dial_code: '+964' },
    { name: 'Ireland', code: 'IE', dial_code: '+353' },
    { name: 'Isle of Man', code: 'IM', dial_code: '+44-1624' },
    { name: 'Israel', code: 'IL', dial_code: '+972' },
    { name: 'Italy', code: 'IT', dial_code: '+39' },
    { name: 'Ivory Coast', code: 'CI', dial_code: '+225' },
    { name: 'Jamaica', code: 'JM', dial_code: '+1-876' },
    { name: 'Japan', code: 'JP', dial_code: '+81' },
    { name: 'Jersey', code: 'JE', dial_code: '+44-1534' },
    { name: 'Jordan', code: 'JO', dial_code: '+962' },
    { name: 'Kazakhstan', code: 'KZ', dial_code: '+7' },
    { name: 'Kenya', code: 'KE', dial_code: '+254' },
    { name: 'Kiribati', code: 'KI', dial_code: '+686' },
    { name: 'Kosovo', code: 'XK', dial_code: '+383' },
    { name: 'Kuwait', code: 'KW', dial_code: '+965' },
    { name: 'Kyrgyzstan', code: 'KG', dial_code: '+996' },
    { name: 'Laos', code: 'LA', dial_code: '+856' },
    { name: 'Latvia', code: 'LV', dial_code: '+371' },
    { name: 'Lebanon', code: 'LB', dial_code: '+961' },
    { name: 'Lesotho', code: 'LS', dial_code: '+266' },
    { name: 'Liberia', code: 'LR', dial_code: '+231' },
    { name: 'Libya', code: 'LY', dial_code: '+218' },
    { name: 'Liechtenstein', code: 'LI', dial_code: '+423' },
    { name: 'Lithuania', code: 'LT', dial_code: '+370' },
    { name: 'Luxembourg', code: 'LU', dial_code: '+352' },
    { name: 'Macau', code: 'MO', dial_code: '+853' },
    { name: 'Macedonia', code: 'MK', dial_code: '+389' },
    { name: 'Madagascar', code: 'MG', dial_code: '+261' },
    { name: 'Malawi', code: 'MW', dial_code: '+265' },
    { name: 'Malaysia', code: 'MY', dial_code: '+60' },
    { name: 'Maldives', code: 'MV', dial_code: '+960' },
    { name: 'Mali', code: 'ML', dial_code: '+223' },
    { name: 'Malta', code: 'MT', dial_code: '+356' },
    { name: 'Marshall Islands', code: 'MH', dial_code: '+692' },
    { name: 'Mauritania', code: 'MR', dial_code: '+222' },
    { name: 'Mauritius', code: 'MU', dial_code: '+230' },
    { name: 'Mayotte', code: 'YT', dial_code: '+262' },
    { name: 'Mexico', code: 'MX', dial_code: '+52' },
    { name: 'Micronesia', code: 'FM', dial_code: '+691' },
    { name: 'Moldova', code: 'MD', dial_code: '+373' },
    { name: 'Monaco', code: 'MC', dial_code: '+377' },
    { name: 'Mongolia', code: 'MN', dial_code: '+976' },
    { name: 'Montenegro', code: 'ME', dial_code: '+382' },
    { name: 'Montserrat', code: 'MS', dial_code: '+1-664' },
    { name: 'Morocco', code: 'MA', dial_code: '+212' },
    { name: 'Mozambique', code: 'MZ', dial_code: '+258' },
    { name: 'Myanmar', code: 'MM', dial_code: '+95' },
    { name: 'Namibia', code: 'NA', dial_code: '+264' },
    { name: 'Nauru', code: 'NR', dial_code: '+674' },
    { name: 'Nepal', code: 'NP', dial_code: '+977' },
    { name: 'Netherlands', code: 'NL', dial_code: '+31' },
    { name: 'Netherlands Antilles', code: 'AN', dial_code: '+599' },
    { name: 'New Caledonia', code: 'NC', dial_code: '+687' },
    { name: 'New Zealand', code: 'NZ', dial_code: '+64' },
    { name: 'Nicaragua', code: 'NI', dial_code: '+505' },
    { name: 'Niger', code: 'NE', dial_code: '+227' },
    { name: 'Nigeria', code: 'NG', dial_code: '+234' },
    { name: 'Niue', code: 'NU', dial_code: '+683' },
    { name: 'North Korea', code: 'KP', dial_code: '+850' },
    { name: 'Northern Mariana Islands', code: 'MP', dial_code: '+1-670' },
    { name: 'Norway', code: 'NO', dial_code: '+47' },
    { name: 'Oman', code: 'OM', dial_code: '+968' },
    { name: 'Pakistan', code: 'PK', dial_code: '+92' },
    { name: 'Palau', code: 'PW', dial_code: '+680' },
    { name: 'Palestine', code: 'PS', dial_code: '+970' },
    { name: 'Panama', code: 'PA', dial_code: '+507' },
    { name: 'Papua New Guinea', code: 'PG', dial_code: '+675' },
    { name: 'Paraguay', code: 'PY', dial_code: '+595' },
    { name: 'Peru', code: 'PE', dial_code: '+51' },
    { name: 'Philippines', code: 'PH', dial_code: '+63' },
    { name: 'Pitcairn', code: 'PN', dial_code: '+64' },
    { name: 'Poland', code: 'PL', dial_code: '+48' },
    { name: 'Portugal', code: 'PT', dial_code: '+351' },
    { name: 'Puerto Rico', code: 'PR', dial_code: '+1-787, 1-939' },
    { name: 'Qatar', code: 'QA', dial_code: '+974' },
    { name: 'Republic of the Congo', code: 'CG', dial_code: '+242' },
    { name: 'Reunion', code: 'RE', dial_code: '+262' },
    { name: 'Romania', code: 'RO', dial_code: '+40' },
    { name: 'Russia', code: 'RU', dial_code: '+7' },
    { name: 'Rwanda', code: 'RW', dial_code: '+250' },
    { name: 'Saint Barthelemy', code: 'BL', dial_code: '+590' },
    { name: 'Saint Helena', code: 'SH', dial_code: '+290' },
    { name: 'Saint Kitts and Nevis', code: 'KN', dial_code: '+1-869' },
    { name: 'Saint Lucia', code: 'LC', dial_code: '+1-758' },
    { name: 'Saint Martin', code: 'MF', dial_code: '+590' },
    { name: 'Saint Pierre and Miquelon', code: 'PM', dial_code: '+508' },
    { name: 'Saint Vincent and the Grenadines', code: 'VC', dial_code: '+1-784' },
    { name: 'Samoa', code: 'WS', dial_code: '+685' },
    { name: 'San Marino', code: 'SM', dial_code: '+378' },
    { name: 'Sao Tome and Principe', code: 'ST', dial_code: '+239' },
    { name: 'Saudi Arabia', code: 'SA', dial_code: '+966' },
    { name: 'Senegal', code: 'SN', dial_code: '+221' },
    { name: 'Serbia', code: 'RS', dial_code: '+381' },
    { name: 'Seychelles', code: 'SC', dial_code: '+248' },
    { name: 'Sierra Leone', code: 'SL', dial_code: '+232' },
    { name: 'Singapore', code: 'SG', dial_code: '+65' },
    { name: 'Sint Maarten', code: 'SX', dial_code: '+1-721' },
    { name: 'Slovakia', code: 'SK', dial_code: '+421' },
    { name: 'Slovenia', code: 'SI', dial_code: '+386' },
    { name: 'Solomon Islands', code: 'SB', dial_code: '+677' },
    { name: 'Somalia', code: 'SO', dial_code: '+252' },
    { name: 'South Africa', code: 'ZA', dial_code: '+27' },
    { name: 'South Korea', code: 'KR', dial_code: '+82' },
    { name: 'South Sudan', code: 'SS', dial_code: '+211' },
    { name: 'Spain', code: 'ES', dial_code: '+34' },
    { name: 'Sri Lanka', code: 'LK', dial_code: '+94' },
    { name: 'Sudan', code: 'SD', dial_code: '+249' },
    { name: 'Suriname', code: 'SR', dial_code: '+597' },
    { name: 'Svalbard and Jan Mayen', code: 'SJ', dial_code: '+47' },
    { name: 'Swaziland', code: 'SZ', dial_code: '+268' },
    { name: 'Sweden', code: 'SE', dial_code: '+46' },
    { name: 'Switzerland', code: 'CH', dial_code: '+41' },
    { name: 'Syria', code: 'SY', dial_code: '+963' },
    { name: 'Taiwan', code: 'TW', dial_code: '+886' },
    { name: 'Tajikistan', code: 'TJ', dial_code: '+992' },
    { name: 'Tanzania', code: 'TZ', dial_code: '+255' },
    { name: 'Thailand', code: 'TH', dial_code: '+66' },
    { name: 'Togo', code: 'TG', dial_code: '+228' },
    { name: 'Tokelau', code: 'TK', dial_code: '+690' },
    { name: 'Tonga', code: 'TO', dial_code: '+676' },
    { name: 'Trinidad and Tobago', code: 'TT', dial_code: '+1-868' },
    { name: 'Tunisia', code: 'TN', dial_code: '+216' },
    { name: 'Turkey', code: 'TR', dial_code: '+90' },
    { name: 'Turkmenistan', code: 'TM', dial_code: '+993' },
    { name: 'Turks and Caicos Islands', code: 'TC', dial_code: '+1-649' },
    { name: 'Tuvalu', code: 'TV', dial_code: '+688' },
    { name: 'U.S. Virgin Islands', code: 'VI', dial_code: '+1-340' },
    { name: 'Uganda', code: 'UG', dial_code: '+256' },
    { name: 'Ukraine', code: 'UA', dial_code: '+380' },
    { name: 'United Arab Emirates', code: 'AE', dial_code: '+971' },
    { name: 'United Kingdom', code: 'GB', dial_code: '+44' },
    { name: 'United States', code: 'US', dial_code: '+1' },
    { name: 'Uruguay', code: 'UY', dial_code: '+598' },
    { name: 'Uzbekistan', code: 'UZ', dial_code: '+998' },
    { name: 'Vanuatu', code: 'VU', dial_code: '+678' },
    { name: 'Vatican', code: 'VA', dial_code: '+379' },
    { name: 'Venezuela', code: 'VE', dial_code: '+58' },
    { name: 'Vietnam', code: 'VN', dial_code: '+84' },
    { name: 'Wallis and Futuna', code: 'WF', dial_code: '+681' },
    { name: 'Western Sahara', code: 'EH', dial_code: '+212' },
    { name: 'Yemen', code: 'YE', dial_code: '+967' },
    { name: 'Zambia', code: 'ZM', dial_code: '+260' },
    { name: 'Zimbabwe', code: 'ZW', dial_code: '+263' }
];

// Indian States
const INDIAN_STATES = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
    "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Lakshadweep", "Delhi", "Puducherry", "Ladakh", "Jammu and Kashmir"
];

// Trust stats data
const trustStats = [
    { icon: Users, value: '5000+', label: 'Farmers Served' },
    { icon: Store, value: '120+', label: 'Dealers Nationwide' },
    { icon: Award, value: '10+', label: 'Years of Excellence' },
];

// Why Partner benefits
const partnerBenefits = [
    {
        icon: Truck,
        title: 'Pan-India Distribution',
        description: 'Comprehensive logistics network covering all major agricultural regions.',
    },
    {
        icon: Megaphone,
        title: 'Marketing Support',
        description: 'Branded materials, field demos, and farmer awareness campaigns.',
    },
    {
        icon: BadgePercent,
        title: 'Competitive Margins',
        description: 'Industry-leading dealer margins with flexible payment terms.',
    },
    {
        icon: GraduationCap,
        title: 'Training & Support',
        description: 'Regular training programs and dedicated field support team.',
    },
];

function ContactForm() {
    const searchParams = useSearchParams();
    const productSlug = searchParams.get('product');
    const { t } = useLanguage();

    const [formData, setFormData] = useState({
        name: '',
        businessName: '',
        country: 'India',
        phoneCode: '+91',
        phone: '',
        email: '',
        state: '',
        district: '',
        dealerType: 'Retailer',
        turnover: '',
        message: productSlug ? `I am interested in ${productSlug}` : '',
    });

    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;

        if (name === 'country') {
            const selectedCountry = COUNTRIES.find(c => c.name === value);
            setFormData({
                ...formData,
                country: value,
                phoneCode: selectedCountry ? selectedCountry.dial_code : '',
                state: '' // Reset state when country changes
            });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');

        const getDefaultMessage = (type: string) => {
            switch (type) {
                case 'Retailer': return 'I would like to contact you for retail dealership opportunities.';
                case 'Distributor': return 'I am interested in becoming a distributor. Please contact me.';
                case 'Farmer': return 'I would like to know more about your products for my farming needs.';
                case 'Other': return 'I would like to discuss further regarding your products and services.';
                default: return 'I would like to contact you regarding your products and dealership opportunities.';
            }
        };

        const finalMessage = formData.message.trim() || getDefaultMessage(formData.dealerType);

        // Combine Code and Phone for DB
        const fullPhone = `${formData.phoneCode} ${formData.phone}`;

        const submissionData = {
            ...formData,
            phone: fullPhone,
            message: finalMessage
        };

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1'}/dealer-inquiries`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(submissionData),
            });

            if (!res.ok) throw new Error('Failed to submit');

            setStatus('success');

            const waTemplate = `New Inquiry – Askaar Crop Care
Name: ${formData.name}
Business Name: ${formData.businessName}
Country: ${formData.country}
Phone: ${fullPhone}
Email: ${formData.email}
State: ${formData.state}
District: ${formData.district}

Dealer Type: ${formData.dealerType}
Annual Turnover: ${formData.turnover}

Message from Customer:
${finalMessage}`;

            const encodedMessage = encodeURIComponent(waTemplate);
            const waNumber = '919581023994';
            window.open(`https://wa.me/${waNumber}?text=${encodedMessage}`, '_blank');

        } catch (error) {
            setStatus('error');
        }
    };

    const inputClasses = "mt-1 block w-full rounded-lg border border-gray-200 shadow-sm sm:text-sm p-3 bg-gray-50/50 hover:bg-white transition-all duration-300 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:bg-white focus:shadow-md focus:shadow-green-500/5";
    const selectClasses = "mt-1 block w-full rounded-lg border border-gray-200 shadow-sm sm:text-sm p-3 bg-gray-50/50 hover:bg-white cursor-pointer outline-none appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M5%206l5%205%205-5%22%20stroke%3D%22%236B7280%22%20stroke-width%3D%222%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.25rem_1.25rem] bg-[right_0.75rem_center] bg-no-repeat pr-10 transition-all duration-300 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:bg-white focus:shadow-md focus:shadow-green-500/5";

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50/30">
            {/* Hero Header */}
            <div className="relative bg-[#0a0f0d] pt-28 pb-16 overflow-hidden">
                <div className="grain-overlay"></div>
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #22c55e 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
                <div className="absolute top-10 left-1/4 w-96 h-96 bg-green-900/30 rounded-full blur-[120px] pointer-events-none"></div>
                <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-emerald-900/20 rounded-full blur-[100px] pointer-events-none"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <p className="text-green-500 text-sm font-semibold uppercase tracking-[0.2em] mb-3 font-cinzel">Get In Touch</p>
                    <h1 className="text-4xl sm:text-5xl font-bold text-white font-cinzel mb-4">
                        Let&apos;s Grow <span className="text-gradient-green">Together</span>
                    </h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                        Interested in our crop care solutions or dealership opportunities? We&apos;re here to help you succeed.
                    </p>
                </div>
            </div>

            {/* Trust Stats Bar */}
            <div className="relative z-20 -mt-8">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-2xl shadow-xl shadow-green-900/5 border border-green-100/50 p-6 sm:p-8">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
                            {trustStats.map((stat, idx) => (
                                <div key={idx} className="flex items-center gap-4 justify-center sm:justify-start">
                                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-green-500/20">
                                        <stat.icon className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-gray-900 font-cinzel leading-none">{stat.value}</p>
                                        <p className="text-sm text-gray-500 mt-0.5">{stat.label}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Dealer Growth Journey */}
            <DealerJourneySection />

            {/* Pan India Network Section */}
            <div className="py-20 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl opacity-[0.03] pointer-events-none">
                    <Globe className="w-full h-full text-green-900" strokeWidth={0.5} />
                </div>
                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <span className="text-green-600 text-xs font-bold tracking-[0.2em] uppercase mb-3 block">Pan-India Reach</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-cinzel">Find a Local Dealer</h2>
                    <p className="text-gray-500 max-w-2xl mx-auto mb-12">
                        With over 120+ certified dealer partners across India, high-quality Askaar Crop Care products are always within your reach. From Kashmir to Kanyakumari, our logistics network ensures timely delivery for every farming season.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                        {['Telangana', 'Andhra Pradesh', 'Karnataka', 'Maharashtra', 'Gujarat', 'Madhya Pradesh', 'Punjab', 'Haryana'].map((state) => (
                            <div key={state} className="bg-gray-50 border border-gray-100 rounded-xl p-4 flex items-center justify-center gap-2 hover:bg-green-50 hover:border-green-200 transition-colors cursor-pointer group">
                                <MapPin className="w-4 h-4 text-green-500 group-hover:animate-bounce" />
                                <span className="font-semibold text-gray-700 text-sm">{state}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Form Section */}
            <div className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-0 bg-white rounded-3xl shadow-2xl shadow-green-900/5 overflow-hidden border border-gray-100">

                    {/* Left Column: Company Info with Background Image */}
                    <div className="relative bg-[#0a0f0d] p-10 lg:p-12 text-white flex flex-col justify-between overflow-hidden isolate min-h-[600px]">
                        {/* Background Image with Overlay */}
                        <div className="absolute inset-0 z-0">
                            <Image
                                src="https://res.cloudinary.com/djgmc3zz7/image/upload/v1749789508/askaar_uploads/rqtrnpkxcldjm7t2xezq.jpg"
                                alt="Askaar Office"
                                fill
                                className="object-cover"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f0d]/95 via-[#0a0f0d]/90 to-green-900/80"></div>
                        </div>

                        {/* Grainy Texture */}
                        <div className="absolute inset-0 opacity-[0.12] mix-blend-overlay pointer-events-none z-[1]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>

                        <div className="relative z-10">
                            {/* Logo Section */}
                            <div className="mb-10">
                                <div className="flex items-center gap-4">
                                    <Image
                                        src="https://res.cloudinary.com/dje6kfwo1/image/upload/v1767354980/askaarmainlogo_rv32a0.png"
                                        alt="Askaar Crop Care Logo"
                                        width={80}
                                        height={80}
                                        className="h-16 w-auto"
                                    />
                                    {/* Mobile: Stacked | Desktop: Single Line */}
                                    <div className="flex flex-col md:hidden leading-none">
                                        <span className="text-3xl font-bold text-white font-cinzel tracking-tight lowercase">
                                            askaar
                                        </span>
                                        <span className="text-3xl font-bold text-white font-cinzel tracking-tight lowercase">
                                            crop care
                                        </span>
                                    </div>
                                    <div className="hidden md:block leading-none">
                                        <span className="text-3xl font-bold text-white font-cinzel tracking-tight lowercase">
                                            askaar crop care
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <h2 className="text-2xl font-bold mb-4 font-cinzel tracking-tight text-white">Get in Touch</h2>
                            <p className="text-gray-400 text-base mb-10 leading-relaxed font-light">
                                Have questions about our crop care solutions? Interested in dealership opportunities?
                                We are here to help you grow.
                            </p>

                            {/* Contact Details */}
                            <div className="space-y-6 mb-12">
                                <div className="flex items-start space-x-4 group">
                                    <div className="bg-white/5 p-3 rounded-xl backdrop-blur-sm border border-white/10 group-hover:bg-green-500/20 group-hover:border-green-500/30 transition-all duration-300">
                                        <MapPin className="h-5 w-5 text-green-500" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-semibold mb-1 text-white/90">Our Headquarters</h4>
                                        <p className="text-gray-400 leading-relaxed text-sm font-light">
                                            Sy. No. 160, Koheda Post,<br />
                                            Abdullapurmet (M), R.R. Dist.,<br />
                                            Hyderabad, Telangana - 501 511
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4 group">
                                    <div className="bg-white/5 p-3 rounded-xl backdrop-blur-sm border border-white/10 group-hover:bg-green-500/20 group-hover:border-green-500/30 transition-all duration-300">
                                        <Mail className="h-5 w-5 text-green-500" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-semibold mb-1 text-white/90">Email Us</h4>
                                        <a href="mailto:info@askaarcropcare.in" className="text-gray-400 hover:text-white transition-colors font-light text-sm">info@askaarcropcare.in</a>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4 group">
                                    <div className="bg-white/5 p-3 rounded-xl backdrop-blur-sm border border-white/10 group-hover:bg-green-500/20 group-hover:border-green-500/30 transition-all duration-300">
                                        <Phone className="h-5 w-5 text-green-500" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-semibold mb-1 text-white/90">Call Us</h4>
                                        <a href="tel:+919581023994" className="text-gray-400 hover:text-white transition-colors font-light text-sm">+91 9581023994</a>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4 group">
                                    <div className="bg-white/5 p-3 rounded-xl backdrop-blur-sm border border-white/10 group-hover:bg-green-500/20 group-hover:border-green-500/30 transition-all duration-300">
                                        <Clock className="h-5 w-5 text-green-500" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-semibold mb-1 text-white/90">Business Hours</h4>
                                        <p className="text-gray-400 font-light text-sm">
                                            Mon – Sat: 9:00 AM – 6:00 PM<br />
                                            Sunday: Closed
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Why Partner With Us */}
                            <div className="border-t border-white/10 pt-8">
                                <h3 className="text-lg font-bold text-white mb-6 font-cinzel flex items-center gap-2">
                                    <Shield className="h-5 w-5 text-[#d4a843]" />
                                    Why Partner With Us?
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {partnerBenefits.map((benefit, idx) => (
                                        <div
                                            key={idx}
                                            className="group bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/5 hover:border-green-500/20 hover:bg-white/10 transition-all duration-300"
                                        >
                                            <div className="flex items-start gap-3">
                                                <div className="p-2 rounded-lg bg-green-500/10 group-hover:bg-green-500/20 transition-colors flex-shrink-0">
                                                    <benefit.icon className="h-4 w-4 text-green-400" />
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-semibold text-white/90 mb-1">{benefit.title}</h4>
                                                    <p className="text-xs text-gray-500 leading-relaxed">{benefit.description}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-white/10 relative z-10">
                            <p className="text-gray-600 text-xs font-light">
                                &copy; 2024 Askaar Crop Care. Innovating Agriculture.
                            </p>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div id="contact-form" className="p-8 lg:p-12 bg-gradient-to-br from-gray-50/50 to-white">
                        <div className="mb-8">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2 font-cinzel">Send us a Message</h3>
                            <p className="text-gray-500">Fill out the form below and we&apos;ll get back to you immediately.</p>
                        </div>

                        {status === 'success' && (
                            <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-5 py-4 rounded-xl relative flex items-center animate-fade-in shadow-sm">
                                <CheckCircle2 className="h-5 w-5 mr-3 flex-shrink-0 text-green-600" />
                                <span>Thank you! Your inquiry has been sent. WhatsApp should open shortly.</span>
                            </div>
                        )}

                        {status === 'error' && (
                            <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-5 py-4 rounded-xl relative animate-fade-in shadow-sm">
                                Something went wrong. Please try again.
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">

                            {/* Form Fields Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {/* Personal Info */}
                                <div className="md:col-span-2">
                                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                        <span className="h-px w-4 bg-green-500"></span>
                                        Business Information
                                    </h4>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('contact.name')} <span className="text-red-500">*</span></label>
                                    <input required type="text" name="name" value={formData.name} onChange={handleChange} className={inputClasses} placeholder="Full Name" />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Business Name <span className="text-red-500">*</span></label>
                                    <input required type="text" name="businessName" value={formData.businessName} onChange={handleChange} className={inputClasses} placeholder="Company Name" />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email (Optional)</label>
                                    <input type="email" name="email" value={formData.email} onChange={handleChange} className={inputClasses} placeholder="you@company.com" />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Turnover</label>
                                    <input type="text" name="turnover" value={formData.turnover} onChange={handleChange} className={inputClasses} placeholder="e.g. 50L" />
                                </div>

                                {/* Location */}
                                <div className="md:col-span-2 mt-2">
                                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                        <span className="h-px w-4 bg-green-500"></span>
                                        Location &  Contact
                                    </h4>
                                </div>


                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Country <span className="text-red-500">*</span></label>
                                    <select required name="country" value={formData.country} onChange={handleChange} className={selectClasses}>
                                        {COUNTRIES.map(c => (
                                            <option key={c.code} value={c.name}>{c.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1 flex justify-between">
                                        <span>{t('contact.phone')} <span className="text-red-500">*</span></span>
                                    </label>
                                    <div className="flex">
                                        <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-gray-200 bg-gray-100 text-gray-500 sm:text-sm font-medium">
                                            {formData.phoneCode}
                                        </span>
                                        <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="flex-1 block w-full rounded-none rounded-r-lg border border-gray-200 sm:text-sm p-3 outline-none transition-all duration-300 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:shadow-md focus:shadow-green-500/5" placeholder="Mobile Number" />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">State <span className="text-red-500">*</span></label>
                                    {formData.country === 'India' ? (
                                        <select required name="state" value={formData.state} onChange={handleChange} className={selectClasses}>
                                            <option value="">Select State</option>
                                            {INDIAN_STATES.map(state => (
                                                <option key={state} value={state}>{state}</option>
                                            ))}
                                        </select>
                                    ) : (
                                        <input required type="text" name="state" value={formData.state} onChange={handleChange} className={inputClasses} placeholder="State" />
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">District / City <span className="text-red-500">*</span></label>
                                    <input required type="text" name="district" value={formData.district} onChange={handleChange} className={inputClasses} placeholder="City" />
                                </div>

                                {/* Inquiry */}
                                <div className="md:col-span-2 mt-2">
                                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                        <span className="h-px w-4 bg-green-500"></span>
                                        Requirements
                                    </h4>
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">I am a...</label>
                                    <select name="dealerType" value={formData.dealerType} onChange={handleChange} className={selectClasses}>
                                        <option value="Retailer">Retailer (Shop Owner)</option>
                                        <option value="Distributor">Distributor / Wholesaler</option>
                                        <option value="Farmer">Farmer</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('contact.message')} <span className="text-red-500">*</span></label>
                                    <textarea name="message" rows={3} value={formData.message} onChange={handleChange} className={inputClasses} placeholder="How can we help you?" />
                                </div>
                            </div>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={status === 'submitting'}
                                    className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-lg shadow-green-600/20 text-base font-bold text-white bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 transform hover:-translate-y-0.5 hover:shadow-xl hover:shadow-green-600/30 transition-all duration-300"
                                >
                                    {status === 'submitting' ? (
                                        <span className="flex items-center">
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Processing...
                                        </span>
                                    ) : (
                                        t('contact.submit')
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {/* Find Us — Google Maps Section */}
            <div className="pb-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-10">
                        <p className="text-green-600 text-sm font-semibold uppercase tracking-[0.2em] mb-2 font-cinzel">Our Location</p>
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 font-cinzel">
                            Find <span className="text-gradient-green">Us</span>
                        </h2>
                        <p className="text-gray-500 mt-3 max-w-xl mx-auto">
                            Visit our headquarters in Hyderabad, Telangana — the heart of India&apos;s agricultural innovation corridor.
                        </p>
                    </div>
                    <div className="rounded-2xl overflow-hidden shadow-2xl shadow-green-900/5 border border-gray-100">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3808.123!2d78.5!3d17.33!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDE5JzQ4LjAiTiA3OMKwMzAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                            width="100%"
                            height="450"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Askaar Crop Care - Hyderabad Location"
                            className="w-full"
                        ></iframe>
                    </div>
                    {/* Map footer info */}
                    <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-green-600" />
                            <span>Hyderabad, Telangana, India</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-green-600" />
                            <a href="tel:+919581023994" className="hover:text-green-600 transition-colors">+91 9581023994</a>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-green-600" />
                            <span>Mon – Sat: 9 AM – 6 PM</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function ContactPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ContactForm />
        </Suspense>
    );
}
