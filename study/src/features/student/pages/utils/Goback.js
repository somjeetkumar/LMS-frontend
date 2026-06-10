import { useNavigate } from 'react-router-dom';

export function useGoBack() {
    const navigate = useNavigate();

    const goBack = () => {
        // Checks if there is a history to go back to, 
        // otherwise routes to the home page ('/') as a fallback
        if (window.history.length > 1) {
            navigate(-1);
        } else {
            navigate('/student/dashbord/myCourse');
        }
    };

    return goBack;
}