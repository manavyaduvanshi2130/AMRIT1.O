// Report form submission handling with localStorage integration and dynamic report history rendering

const reportForm = document.getElementById('reportForm');
const confirmationMessage = document.getElementById('confirmationMessage');
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');
const viewHistoryBtn = document.getElementById('viewHistoryBtn');
const reportHistoryBody = document.getElementById('reportHistoryBody');
const reportHistorySection = document.querySelector('.report-history-section');

// Utility function to generate unique complaint ID
function generateComplaintId() {
    const prefix = 'RPT';
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return prefix + randomNum;
}

// Utility function to get current date in YYYY-MM-DD format
function getCurrentDate() {
    const d = new Date();
    return d.toISOString().split('T')[0];
}

// Load complaints from localStorage
function loadComplaints() {
    const complaints = localStorage.getItem('amritComplaints');
    return complaints ? JSON.parse(complaints) : [];
}

// Save complaints to localStorage
function saveComplaints(complaints) {
    localStorage.setItem('amritComplaints', JSON.stringify(complaints));
}

// Render report history table rows dynamically
function renderReportHistory() {
    const complaints = loadComplaints();
    reportHistoryBody.innerHTML = '';

    // Update affected count display
    const affectedCountElem = document.getElementById('affectedCount');
    if (affectedCountElem) {
        affectedCountElem.textContent = `Total People Affected by Diseases: ${complaints.length}`;
    }

    if (complaints.length === 0) {
        reportHistoryBody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No reports found.</td></tr>';
        return;
    }

    complaints.forEach(complaint => {
        const tr = document.createElement('tr');

        // Status label with color coding
        let statusClass = '';
        let statusIcon = '';
        switch (complaint.status) {
            case 'Processing':
                statusClass = 'pending';
                statusIcon = '&#x23F3;'; // Hourglass
                break;
            case 'Solved':
                statusClass = 'solved';
                statusIcon = '&#x2705;'; // Checkmark
                break;
            case 'Rejected':
                statusClass = 'rejected';
                statusIcon = '&#x274C;'; // Cross mark
                break;
            default:
                statusClass = 'pending';
                statusIcon = '&#x23F3;';
        }

        tr.innerHTML = `
            <td>${complaint.complaintId}</td>
            <td>${complaint.date}</td>
            <td><span class="status ${statusClass}">${complaint.status} ${statusIcon}</span></td>
            <td>${complaint.area}</td>
            <td>${complaint.adminComment ? complaint.adminComment : ''}</td>
        `;
        reportHistoryBody.appendChild(tr);
    });
}

// Initialize report history on page load
renderReportHistory();

if (reportForm) {
    reportForm.addEventListener('submit', function(event) {
        event.preventDefault();

        // Simple validation check
        if (!reportForm.checkValidity()) {
            reportForm.reportValidity();
            return;
        }

        // Gather form data
        const name = reportForm.name.value.trim();
        const mobile = reportForm.mobile.value.trim();
        const area = reportForm.area.value;
        const problemType = reportForm.problemType.value;
        const description = reportForm.description.value.trim();

        // Create new complaint object
        const newComplaint = {
            complaintId: generateComplaintId(),
            name,
            mobile,
            area,
            problemType,
            description,
            date: getCurrentDate(),
            status: 'Processing'
        };

        // Load existing complaints and add new one
        const complaints = loadComplaints();
        complaints.push(newComplaint);
        saveComplaints(complaints);

        // Update report history table
        renderReportHistory();

        // Show confirmation message
        if (confirmationMessage) {
            confirmationMessage.style.display = 'block';
        }

        // Show modal popup with new complaint ID
        if (modal) {
            const newReportIdElem = document.getElementById('newReportId');
            if (newReportIdElem) {
                newReportIdElem.textContent = newComplaint.complaintId;
            }
            modal.style.display = 'block';
        }

        // Reset form after submission
        reportForm.reset();

        // Hide confirmation message after 5 seconds
        setTimeout(() => {
            if (confirmationMessage) {
                confirmationMessage.style.display = 'none';
            }
        }, 5000);
    });
}

if (modalClose) {
    modalClose.addEventListener('click', () => {
        if (modal) {
            modal.style.display = 'none';
        }
    });
}

if (viewHistoryBtn) {
    viewHistoryBtn.addEventListener('click', () => {
        if (modal) {
            modal.style.display = 'none';
        }
        if (reportHistorySection) {
            reportHistorySection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// Close modal when clicking outside modal content
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});
