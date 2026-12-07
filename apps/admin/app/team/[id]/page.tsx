'use client';

import { useEffect, useState } from 'react';
import EmployeeForm from '../../../components/EmployeeForm';
import Cookies from 'js-cookie';

export default function EditEmployeePage({ params }: { params: { id: string } }) {
    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                const token = Cookies.get('token');
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1'}/admin/employees/${params.id}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                if (res.ok) {
                    const data = await res.json();
                    setEmployee(data);
                }
            } catch (error) {
                console.error('Failed to fetch employee', error);
            } finally {
                setLoading(false);
            }
        };

        fetchEmployee();
    }, [params.id]);

    if (loading) return <div>Loading...</div>;
    if (!employee) return <div>Employee not found</div>;

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Employee</h1>
            <EmployeeForm initialData={employee} isEditing={true} />
        </div>
    );
}
