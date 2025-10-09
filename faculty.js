// // frontend/faculty.js
// const facultyTable = document.getElementById('facultyTable');
// const searchInput = document.getElementById('searchInput');
// const modal = document.getElementById('facultyModal');
// const closeBtn = document.getElementsByClassName('close')[0];

// // Populate faculty table
// function populateFacultyTable(data) {
//     const tableBody = facultyTable.getElementsByTagName('tbody')[0];
//     tableBody.innerHTML = '';

//     data.forEach(faculty => {
//         const row = tableBody.insertRow();
        
//         // Format dates
//         const joinDate = new Date(faculty.joinDate).toLocaleDateString();
//         const retDate = new Date(faculty.retDate).toLocaleDateString();
        
//         row.innerHTML = `
//             <td>${faculty.name}</td>
//             <td>${faculty.expertise}</td>
//             <td>${joinDate}</td>
//             <td>${retDate}</td>
//         `;
        
//         // Add click event to show details
//         row.addEventListener('click', () => showFacultyDetails(faculty));
//     });
// }

// // Search functionality
// searchInput.addEventListener('input', (e) => {
//     const searchTerm = e.target.value.toLowerCase();
//     const rows = facultyTable.getElementsByTagName('tbody')[0].getElementsByTagName('tr');
    
//     Array.from(rows).forEach(row => {
//         const name = row.cells[0].textContent.toLowerCase();
//         const expertise = row.cells[1].textContent.toLowerCase();
        
//         if (name.includes(searchTerm) || expertise.includes(searchTerm)) {
//             row.style.display = '';
//         } else {
//             row.style.display = 'none';
//         }
//     });
// });

// // Show faculty details in modal
// function showFacultyDetails(faculty) {
//     document.getElementById('facultyName').textContent = faculty.name;
//     document.getElementById('facultyExpertise').textContent = faculty.expertise;
//     document.getElementById('facultyJoiningDate').textContent = new Date(faculty.joinDate).toLocaleDateString();
//     document.getElementById('facultyRetirementDate').textContent = new Date(faculty.retDate).toLocaleDateString();
//     document.getElementById('facultyDepartment').textContent = faculty.department;
//     document.getElementById('facultyContact').textContent = faculty.phone;
//     modal.style.display = 'block';
// }

// // Close modal
// closeBtn.onclick = function() {
//     modal.style.display = 'none';
// }

// window.onclick = function(event) {
//     if (event.target == modal) {
//         modal.style.display = 'none';
//     }
// }

// // Fetch faculties from backend
// async function fetchFaculties() {
//     const token = localStorage.getItem('token');
//     if (!token) {
//         console.log('No token found, please log in first.');
//         return;
//     }

//     try {
//         const response = await fetch('http://localhost:5000/faculty/faculties', {
//             method: 'GET',
//             headers: {
//                 'Authorization': `Bearer ${token}`
//             }
//         });

//         if (!response.ok) {
//             throw new Error('Failed to fetch faculties: ' + response.statusText);
//         }

//         const data = await response.json();
//         populateFacultyTable(data);
        
//     } catch (error) {
//         console.error('Error fetching faculties:', error);
//     }
// }

// // Call the function to fetch faculties on page load
// fetchFaculties();

// // Animation for page elements
// if (typeof gsap !== 'undefined') {
//     gsap.from('.faculty-list h1', { opacity: 0, y: -20, duration: 1, ease: 'power3.out' });
//     gsap.from('.search-container', { opacity: 0, y: 20, duration: 1, delay: 0.3, ease: 'power3.out' });
//     gsap.from('#facultyTable', { opacity: 0, y: 20, duration: 1, delay: 0.6, ease: 'power3.out' });
// }

// frontend/faculty.js
const facultyTable = document.getElementById('facultyTable');
const searchInput = document.getElementById('searchInput');
const modal = document.getElementById('facultyModal');
const closeBtn = document.getElementsByClassName('close')[0];
const authBtn = document.getElementById('authBtn');

// Check authentication status on page load
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();
    fetchFaculties();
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

// Populate faculty table
function populateFacultyTable(data) {
    const tableBody = facultyTable.getElementsByTagName('tbody')[0];
    tableBody.innerHTML = '';

    if (data.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="4" style="text-align: center; padding: 20px;">
                    No faculty data available.
                </td>
            </tr>
        `;
        return;
    }

    data.forEach(faculty => {
        const row = tableBody.insertRow();
        
        // Format dates
        const joinDate = new Date(faculty.joinDate).toLocaleDateString();
        const retDate = new Date(faculty.retDate).toLocaleDateString();
        
        row.innerHTML = `
            <td>${faculty.name}</td>
            <td>${faculty.expertise}</td>
            <td>${joinDate}</td>
            <td>${retDate}</td>
        `;
        
        // Add click event to show details
        row.addEventListener('click', () => showFacultyDetails(faculty));
    });
}

// Search functionality
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const rows = facultyTable.getElementsByTagName('tbody')[0].getElementsByTagName('tr');
    
    Array.from(rows).forEach(row => {
        const name = row.cells[0].textContent.toLowerCase();
        const expertise = row.cells[1].textContent.toLowerCase();
        
        if (name.includes(searchTerm) || expertise.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
});

// Show faculty details in modal
function showFacultyDetails(faculty) {
    document.getElementById('facultyName').textContent = faculty.name;
    document.getElementById('facultyExpertise').textContent = faculty.expertise;
    document.getElementById('facultyJoiningDate').textContent = new Date(faculty.joinDate).toLocaleDateString();
    document.getElementById('facultyRetirementDate').textContent = new Date(faculty.retDate).toLocaleDateString();
    document.getElementById('facultyDepartment').textContent = faculty.department;
    document.getElementById('facultyContact').textContent = faculty.phone;
    modal.style.display = 'block';
}

// Close modal
closeBtn.onclick = function() {
    modal.style.display = 'none';
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Fetch faculties from backend
async function fetchFaculties() {
    const token = localStorage.getItem('token');
    if (!token) {
        console.log('No token found, please log in first.');
        // Show message to user instead of just logging to console
        facultyTable.getElementsByTagName('tbody')[0].innerHTML = `
            <tr>
                <td colspan="4" style="text-align: center; padding: 20px;">
                    Please <a href="index.html" style="color: #3B82F6; text-decoration: underline;">login</a> to view faculty data
                </td>
            </tr>
        `;
        return;
    }

    try {
        const response = await fetch('http://localhost:5000/faculty/faculties', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error('Failed to fetch faculties: ' + response.statusText);
        }

        const data = await response.json();
        populateFacultyTable(data);
        
    } catch (error) {
        console.error('Error fetching faculties:', error);
        facultyTable.getElementsByTagName('tbody')[0].innerHTML = `
            <tr>
                <td colspan="4" style="text-align: center; padding: 20px; color: #ef4444;">
                    Error loading faculty data. Please try again later.
                </td>
            </tr>
        `;
    }
}

// Animation for page elements
if (typeof gsap !== 'undefined') {
    gsap.from('.faculty-list h1', { opacity: 0, y: -20, duration: 1, ease: 'power3.out' });
    gsap.from('.search-container', { opacity: 0, y: 20, duration: 1, delay: 0.3, ease: 'power3.out' });
    gsap.from('#facultyTable', { opacity: 0, y: 20, duration: 1, delay: 0.6, ease: 'power3.out' });
}