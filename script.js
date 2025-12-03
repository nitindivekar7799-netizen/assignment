// Context Menu Functionality
let currentMenuButton = null;

function toggleMenu(button) {
    const contextMenu = document.getElementById('contextMenu');
    const rect = button.getBoundingClientRect();
    
    // If clicking the same button, close the menu
    if (currentMenuButton === button && contextMenu.classList.contains('active')) {
        contextMenu.classList.remove('active');
        currentMenuButton = null;
        return;
    }
    
    // Position and show the menu
    contextMenu.style.left = (rect.left - 180) + 'px';
    contextMenu.style.top = (rect.bottom + 5) + 'px';
    contextMenu.classList.add('active');
    currentMenuButton = button;
}

// Close context menu when clicking outside
document.addEventListener('click', (e) => {
    const contextMenu = document.getElementById('contextMenu');
    if (!e.target.closest('.menu-btn-sm') && !e.target.closest('.context-menu')) {
        contextMenu.classList.remove('active');
        currentMenuButton = null;
    }
});

// Context menu item actions
document.querySelectorAll('.context-menu-item').forEach(item => {
    item.addEventListener('click', () => {
        const action = item.textContent.trim();
        const contextMenu = document.getElementById('contextMenu');
        
        switch(action) {
            case 'Rerun campaign':
                alert('Rerunning campaign...');
                break;
            case 'View details':
                alert('Opening campaign details...');
                break;
            case 'Edit':
                alert('Opening editor...');
                break;
            case 'Delete':
                if (confirm('Are you sure you want to delete this campaign?')) {
                    alert('Campaign deleted!');
                }
                break;
        }
        
        contextMenu.classList.remove('active');
        currentMenuButton = null;
    });
});

// Tab switching
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
    });
});

// View toggle buttons
document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

// Search functionality
const searchInput = document.querySelector('.search-box input');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('tbody tr');
        
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    });
}

// Create Campaign button
const createBtn = document.querySelector('.btn-primary');
if (createBtn) {
    createBtn.addEventListener('click', () => {
        alert('Opening campaign creation form...');
    });
}

// Filter button
const filterBtn = document.querySelector('.filter-btn');
if (filterBtn) {
    filterBtn.addEventListener('click', () => {
        alert('Opening filter options...');
    });
}

// Pagination functionality
let currentPage = 1;
const totalPages = 20;

// Pagination number buttons
document.querySelectorAll('.pagination-number').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.pagination-number').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentPage = parseInt(btn.textContent);
        updatePaginationButtons();
    });
});

// Previous button
const prevBtn = document.getElementById('prevBtn');
if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            updateActivePage();
            updatePaginationButtons();
        }
    });
}

// Next button
const nextBtn = document.getElementById('nextBtn');
if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        if (currentPage < totalPages) {
            currentPage++;
            updateActivePage();
            updatePaginationButtons();
        }
    });
}

// Update active page
function updateActivePage() {
    document.querySelectorAll('.pagination-number').forEach(btn => {
        btn.classList.remove('active');
        if (parseInt(btn.textContent) === currentPage) {
            btn.classList.add('active');
        }
    });
}

// Update pagination button states
function updatePaginationButtons() {
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
}

// Items per page selector
const itemsPerPageSelect = document.getElementById('itemsPerPage');
if (itemsPerPageSelect) {
    itemsPerPageSelect.addEventListener('change', (e) => {
        const itemsPerPage = e.target.value;
        console.log(`Showing ${itemsPerPage} items per page`);
        // In a real application, you would reload the table data here
        alert(`Showing ${itemsPerPage} items per page`);
    });
}

// Initialize pagination state
updatePaginationButtons();

console.log('Campaign Dashboard loaded successfully!');
