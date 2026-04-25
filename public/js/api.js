/**
 * API Endpoints Configuration
 * These endpoints map to the Express backend routes.
 */
const API_ENDPOINTS = {
    users: '/api/users',
    projects: '/api/projects',
    reports: '/api/reports',
    status: '/api/admin/status'
};

/**
 * Utility functions to fetch data from the backend
 */
const api = {
    /**
     * Fetch users from the backend
     * @returns {Promise<Array>} List of users
     */
    getUsers: async () => {
        try {
            const response = await fetch(API_ENDPOINTS.users);
            if (!response.ok) throw new Error('Failed to fetch users');
            return await response.json();
        } catch (error) {
            console.error('Error fetching users:', error);
            return [];
        }
    },

    /**
     * Fetch projects from the backend
     * @returns {Promise<Array>} List of projects
     */
    getProjects: async () => {
        try {
            const response = await fetch(API_ENDPOINTS.projects);
            if (!response.ok) throw new Error('Failed to fetch projects');
            return await response.json();
        } catch (error) {
            console.error('Error fetching projects:', error);
            return [];
        }
    },

    /**
     * Fetch reports from the backend
     * @returns {Promise<Array>} List of reports
     */
    getReports: async () => {
        try {
            const response = await fetch(API_ENDPOINTS.reports);
            if (!response.ok) throw new Error('Failed to fetch reports');
            return await response.json();
        } catch (error) {
            console.error('Error fetching reports:', error);
            return [];
        }
    },

    /**
     * Fetch admin status from the backend
     * @returns {Promise<Object>} Server status object
     */
    getStatus: async () => {
        try {
            const response = await fetch(API_ENDPOINTS.status);
            if (!response.ok) throw new Error('Failed to fetch status');
            return await response.json();
        } catch (error) {
            console.error('Error fetching status:', error);
            return null;
        }
    }
};

// Export the api object if using modules, otherwise it will be available globally
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { API_ENDPOINTS, api };
}
