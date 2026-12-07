import Cookies from 'js-cookie';

export const handleApiError = (resOrError: any) => {
    // Check if it's a native fetch Response
    const status = resOrError?.status || resOrError?.response?.status;
    
    if (status === 401) {
        Cookies.remove('token');
        Cookies.remove('role');
        window.location.href = '/login';
        return true; // handled
    }
    return false; // not handled
};
