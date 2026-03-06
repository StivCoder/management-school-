/**
 * API Service Module for Albert School LMS
 * Handles all communication with backend server
 * 
 * Usage: Include this file in all LMS pages
 * <script src="api-service.js"></script>
 */

class APIService {
    constructor() {
        // Change this to your backend URL when deployed
        this.baseURL = localStorage.getItem('apiBaseURL') || 'http://localhost:3000/api';
        this.timeout = 10000; // 10 seconds
    }

    /**
     * Generic API call method with error handling
     */
    async call(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const token = localStorage.getItem('authToken');

        const headers = {
            'Content-Type': 'application/json',
            ...options.headers
        };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), this.timeout);

            const response = await fetch(url, {
                ...options,
                headers,
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            // Handle unauthorized (token expired)
            if (response.status === 401) {
                localStorage.removeItem('authToken');
                localStorage.removeItem('userId');
                window.location.href = '/login.html';
                throw new Error('Session expired. Please login again.');
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || `API Error: ${response.status}`);
            }

            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    /**
     * AUTHENTICATION ENDPOINTS
     */

    async login(email, password) {
        return this.call('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });
    }

    async register(email, password, firstName, lastName) {
        return this.call('/auth/register', {
            method: 'POST',
            body: JSON.stringify({ email, password, firstName, lastName })
        });
    }

    async logout() {
        localStorage.removeItem('authToken');
        localStorage.removeItem('userId');
        localStorage.removeItem('currentUser');
    }

    /**
     * STUDENT ENDPOINTS
     */

    async getMyInfo() {
        return this.call('/students/me');
    }

    async getStudent(id) {
        return this.call(`/students/${id}`);
    }

    async getAllStudents(page = 1, limit = 20) {
        return this.call(`/students?page=${page}&limit=${limit}`);
    }

    /**
     * ASSIGNMENT ENDPOINTS
     */

    async getAssignments(filter = 'all') {
        return this.call(`/assignments?filter=${filter}`);
    }

    async getAssignment(id) {
        return this.call(`/assignments/${id}`);
    }

    async getAssignmentSubmissions(assignmentId) {
        return this.call(`/assignments/${assignmentId}/submissions`);
    }

    async submitAssignment(assignmentId, formData) {
        return this.call(`/assignments/${assignmentId}/submit`, {
            method: 'POST',
            headers: {}, // Let browser set Content-Type for FormData
            body: formData
        });
    }

    async gradeSubmission(submissionId, grade, feedback) {
        return this.call(`/submissions/${submissionId}/grade`, {
            method: 'PUT',
            body: JSON.stringify({ grade, feedback })
        });
    }

    /**
     * GRADES ENDPOINTS
     */

    async getMyGrades() {
        return this.call('/grades/my');
    }

    async getGradesByStudent(studentId) {
        return this.call(`/grades/student/${studentId}`);
    }

    async createGrade(studentId, subject, term, year, percentage, gradeLetter) {
        return this.call('/grades', {
            method: 'POST',
            body: JSON.stringify({
                studentId,
                subject,
                term,
                year,
                percentage,
                gradeLetter
            })
        });
    }

    /**
     * RESOURCES ENDPOINTS
     */

    async getResources() {
        return this.call('/resources');
    }

    async getResourcesByType(type) {
        return this.call(`/resources?type=${type}`);
    }

    async getResourcesBySubject(subject) {
        return this.call(`/resources?subject=${subject}`);
    }

    async uploadResource(formData) {
        return this.call('/resources', {
            method: 'POST',
            headers: {},
            body: formData
        });
    }

    /**
     * CLASSES ENDPOINTS
     */

    async getClasses() {
        return this.call('/classes');
    }

    async getClass(id) {
        return this.call(`/classes/${id}`);
    }

    async getMyClasses() {
        return this.call('/classes/my');
    }

    /**
     * TEACHERS ENDPOINTS
     */

    async getTeachers() {
        return this.call('/teachers');
    }

    async getTeacher(id) {
        return this.call(`/teachers/${id}`);
    }

    async searchTeachers(query) {
        return this.call(`/teachers/search?q=${encodeURIComponent(query)}`);
    }

    /**
     * ATTENDANCE ENDPOINTS
     */

    async getMyAttendance() {
        return this.call('/attendance/my');
    }

    async recordAttendance(classId, attendanceData) {
        return this.call('/attendance', {
            method: 'POST',
            body: JSON.stringify({
                classId,
                ...attendanceData
            })
        });
    }

    /**
     * UTILITY METHODS
     */

    isAuthenticated() {
        return !!localStorage.getItem('authToken');
    }

    getCurrentUserId() {
        return localStorage.getItem('userId');
    }

    getCurrentUser() {
        const stored = localStorage.getItem('currentUser');
        return stored ? JSON.parse(stored) : null;
    }

    setAPIURL(url) {
        localStorage.setItem('apiBaseURL', url);
        this.baseURL = url;
    }
}

// Create global instance
const apiService = new APIService();

// Export for Node.js/module systems if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = APIService;
}
