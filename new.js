// frontend/new.js
const vacanciesTable = document.getElementById('vacanciesTable');
const searchInput = document.getElementById('searchInput');
const modal = document.getElementById('applicationModal');
const closeBtn = document.getElementsByClassName('close')[0];
const applicationForm = document.getElementById('applicationForm');
const authBtn = document.getElementById('authBtn');

const positionTitle = document.getElementById('positionTitle');
let selectedVacancyId = null;
let cur_pos = '';
let cur_dep = '';
let cur_exp = '';

// Check authentication status on page load
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();
    fetchVacancies();
});

// Check if user is authenticated
function checkAuthStatus() {
    const token = localStorage.getItem('token');
    if (token && authBtn) {
        authBtn.textContent = 'Logout';
        authBtn.onclick = function() {
            localStorage.removeItem('token');
            window.location.reload();
        };
    }
}

// Populate vacancies table
function populateVacanciesTable(data) {
    const tableBody = vacanciesTable.getElementsByTagName('tbody')[0];
    tableBody.innerHTML = '';

    data.forEach(vacancy => {
        const row = tableBody.insertRow();
        const deadline = new Date(vacancy.deadline).toLocaleDateString();
        
        row.innerHTML = `
            <td>${vacancy.position}</td>
            <td>${vacancy.department}</td>
            <td>${vacancy.expertise}</td>
            <td>${deadline}</td>
            <td><button class="apply-btn" data-id="${vacancy._id}">Apply</button></td>
        `;
    });
    
    // Add event listeners to apply buttons
    document.querySelectorAll('.apply-btn').forEach(button => {
        button.addEventListener('click', () => {
            const token = localStorage.getItem('token');
            if (!token) {
                alert('Please login first to apply for vacancies');
                return;
            }
            openApplicationModal(button.getAttribute('data-id'), data);
        });
    });
}

// Open application modal
function openApplicationModal(vacancyId, vacancyData) {
    const vacancy = vacancyData.find(v => v._id === vacancyId);
    
    if (vacancy) {
        positionTitle.textContent = `${vacancy.position} (${vacancy.department})`;
        cur_pos = vacancy.position;
        cur_dep = vacancy.department;
        cur_exp = vacancy.expertise;
        selectedVacancyId = vacancyId;
        modal.style.display = 'block';
    }
}

// Search functionality
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const rows = vacanciesTable.getElementsByTagName('tbody')[0].getElementsByTagName('tr');
    
    Array.from(rows).forEach(row => {
        const position = row.cells[0].textContent.toLowerCase();
        const department = row.cells[1].textContent.toLowerCase();
        const expertise = row.cells[2].textContent.toLowerCase();
        
        if (position.includes(searchTerm) || department.includes(searchTerm) || expertise.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
});

// Close modal
closeBtn.onclick = function() {
    modal.style.display = 'none';
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Handle form submission
applicationForm.onsubmit = async function(e) {
    e.preventDefault();

    const token = localStorage.getItem('token');
    if (!token) {
        alert('Please login first');
        return;
    }

    if (!selectedVacancyId) {
        alert('No vacancy selected.');
        return;
    }

    const formData = {
        name: applicationForm.fullName.value,
        email: applicationForm.email.value,
        phone: applicationForm.phone.value,
        expertise: cur_exp,
        jdate: applicationForm.jdate.value,
        rdate: applicationForm.rdate.value,
        coverLetter: applicationForm.coverLetter.value,
        v_id: selectedVacancyId,
        position: cur_pos,
        department: cur_dep
    };

    try {
        const response = await fetch('http://localhost:5000/faculty/myapply', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (!response.ok) {
            throw new Error('Failed to submit application: ' + response.statusText);
        }

        alert('Application submitted successfully!');
        modal.style.display = 'none';
        applicationForm.reset();
        
        // Refresh the vacancies list
        fetchVacancies();

    } catch (error) {
        console.error('Error submitting application:', error);
        alert('Failed to submit application. Please try again.');
    }
}

// Fetch vacancies from backend
async function fetchVacancies() {
    const token = localStorage.getItem('token');
    if (!token) {
        console.log('No token found, please log in first.');
        // Show message to user instead of just logging to console
        vacanciesTable.getElementsByTagName('tbody')[0].innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 20px;">
                    Please <a href="index.html" style="color: #3B82F6; text-decoration: underline;">login</a> to view vacancies
                </td>
            </tr>
        `;
        return;
    }

    try {
        const response = await fetch('http://localhost:5000/faculty/vacancy', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error('Failed to fetch vacancies: ' + response.statusText);
        }

        const data = await response.json();
        populateVacanciesTable(data);

    } catch (error) {
        console.error('Error fetching vacancies:', error);
        vacanciesTable.getElementsByTagName('tbody')[0].innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 20px; color: #ef4444;">
                    Error loading vacancies. Please try again later.
                </td>
            </tr>
        `;
    }
}

// Animation for page elements
if (typeof gsap !== 'undefined') {
    gsap.from('.vacancies-list h1', { opacity: 0, y: -20, duration: 1, ease: 'power3.out' });
    gsap.from('.search-container', { opacity: 0, y: 20, duration: 1, delay: 0.3, ease: 'power3.out' });
    gsap.from('#vacanciesTable', { opacity: 0, y: 20, duration: 1, delay: 0.6, ease: 'power3.out' });
}