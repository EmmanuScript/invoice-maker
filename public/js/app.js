// Global state
let parsedItems = [];
const API_BASE_URL = '/api';

// Initialize date input with today's date
document.addEventListener('DOMContentLoaded', () => {
    const today = new Date().toISOString().split('T')[0];
    const dateInput = document.getElementById('invoiceDate');
    if (dateInput) {
        dateInput.value = today;
    }
    loadInvoices();
});

/**
 * Switch between tabs
 */
function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach((tab) => {
        tab.classList.remove('active');
    });

    // Remove active class from all buttons
    document.querySelectorAll('.tab-button').forEach((btn) => {
        btn.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(tabName).classList.add('active');

    // Add active class to clicked button
    event.target.classList.add('active');

    // Refresh invoices list when switching to invoices tab
    if (tabName === 'invoices') {
        loadInvoices();
    }
}

/**
 * Handle CSV file upload
 */
function uploadCSV() {
    const fileInput = document.getElementById('csvFile');
    const file = fileInput.files[0];

    if (!file) {
        showError('csvError', 'Please select a CSV file');
        return;
    }

    if (!file.name.endsWith('.csv')) {
        showError('csvError', 'Please select a valid CSV file');
        return;
    }

    const formData = new FormData();
    formData.append('csvFile', file);

    const uploadBtn = document.getElementById('uploadBtn');
    const originalText = uploadBtn.textContent;
    uploadBtn.textContent = 'Uploading...';
    uploadBtn.disabled = true;

    fetch(`${API_BASE_URL}/upload-csv`, {
        method: 'POST',
        body: formData,
    })
        .then((response) => response.json())
        .then((data) => {
            if (data.error) {
                showError('csvError', data.error);
                hideSuccess('csvSuccess');
            } else {
                parsedItems = data.items;
                showSuccess('csvSuccess', `Successfully parsed ${data.itemsCount} items from the CSV file`);
                hideError('csvError');
                displayItemsPreview();
                showCustomerForm();
                document.getElementById('fileInfo').style.display = 'block';
                document.getElementById('fileName').textContent = file.name;
            }
        })
        .catch((error) => {
            console.error('Error:', error);
            showError('csvError', 'Failed to upload CSV file');
            hideSuccess('csvSuccess');
        })
        .finally(() => {
            uploadBtn.textContent = originalText;
            uploadBtn.disabled = false;
        });
}

/**
 * Display items preview table
 */
function displayItemsPreview() {
    const tableBody = document.getElementById('itemsTableBody');
    const grandTotalElement = document.getElementById('grandTotal');

    tableBody.innerHTML = '';
    let grandTotal = 0;

    parsedItems.forEach((item, index) => {
        const row = document.createElement('tr');
        const itemTotal = item.quantity * item.unitPrice;
        grandTotal += itemTotal;

        row.innerHTML = `
            <td>${escapeHtml(item.description)}</td>
            <td>${item.quantity}</td>
            <td>$${item.unitPrice.toFixed(2)}</td>
            <td>$${itemTotal.toFixed(2)}</td>
        `;

        tableBody.appendChild(row);
    });

    grandTotalElement.textContent = `$${grandTotal.toFixed(2)}`;
    document.getElementById('itemsPreview').style.display = 'block';
}

/**
 * Show customer information form
 */
function showCustomerForm() {
    document.getElementById('customerInfo').style.display = 'block';
}

/**
 * Generate invoice PDF
 */
function generateInvoice() {
    const customerName = document.getElementById('customerName').value.trim();
    const customerEmail = document.getElementById('customerEmail').value.trim();
    const invoiceNumber = document.getElementById('invoiceNumber').value.trim();
    const invoiceDate = document.getElementById('invoiceDate').value;

    // Validation
    if (!customerName) {
        showError('generateError', 'Customer name is required');
        return;
    }

    if (!invoiceDate) {
        showError('generateError', 'Invoice date is required');
        return;
    }

    if (parsedItems.length === 0) {
        showError('generateError', 'No items to generate invoice');
        return;
    }

    const invoiceData = {
        customerName,
        customerEmail: customerEmail || '',
        items: parsedItems,
        invoiceNumber: invoiceNumber || `INV-${Date.now()}`,
        invoiceDate,
    };

    const generateBtn = event.target;
    const originalText = generateBtn.textContent;
    generateBtn.textContent = 'Generating...';
    generateBtn.disabled = true;

    fetch(`${API_BASE_URL}/generate-invoice`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(invoiceData),
    })
        .then((response) => {
            if (!response.ok) {
                return response.json().then((data) => {
                    throw new Error(data.error || 'Failed to generate invoice');
                });
            }
            return response.blob();
        })
        .then((blob) => {
            // Create download link
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `invoice-${invoiceData.invoiceNumber}.pdf`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);

            showSuccess('generateSuccess', 'Invoice generated and downloaded successfully!');
            hideError('generateError');
        })
        .catch((error) => {
            console.error('Error:', error);
            showError('generateError', error.message || 'Failed to generate invoice');
            hideSuccess('generateSuccess');
        })
        .finally(() => {
            generateBtn.textContent = originalText;
            generateBtn.disabled = false;
        });
}

/**
 * Load and display all invoices
 */
function loadInvoices() {
    const invoicesList = document.getElementById('invoicesList');

    fetch(`${API_BASE_URL}/invoices`)
        .then((response) => response.json())
        .then((data) => {
            if (data.error) {
                showError('invoicesError', data.error);
                invoicesList.innerHTML = '<p>Failed to load invoices</p>';
            } else if (data.invoices && data.invoices.length > 0) {
                invoicesList.innerHTML = '';
                data.invoices.forEach((invoice) => {
                    const card = createInvoiceCard(invoice);
                    invoicesList.appendChild(card);
                });
                hideError('invoicesError');
            } else {
                invoicesList.innerHTML = '<p>No invoices generated yet.</p>';
                hideError('invoicesError');
            }
        })
        .catch((error) => {
            console.error('Error:', error);
            showError('invoicesError', 'Failed to load invoices');
            invoicesList.innerHTML = '<p>Failed to load invoices</p>';
        });
}

/**
 * Create invoice card element
 */
function createInvoiceCard(invoice) {
    const card = document.createElement('div');
    card.className = 'invoice-card';

    const date = new Date(invoice.invoiceDate).toLocaleDateString();

    card.innerHTML = `
        <h3>${escapeHtml(invoice.invoiceNumber)}</h3>
        <p><strong>Customer:</strong> ${escapeHtml(invoice.customerName)}</p>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Total:</strong> $${invoice.total.toFixed(2)}</p>
        <p><strong>Items:</strong> ${invoice.items.length}</p>
        <div class="invoice-card-actions">
            <button class="btn btn-secondary" onclick="viewInvoiceDetails('${invoice.id}')">View Details</button>
            <button class="btn btn-danger" onclick="deleteInvoice('${invoice.id}', this)">Delete</button>
        </div>
    `;

    return card;
}

/**
 * View invoice details
 */
function viewInvoiceDetails(invoiceId) {
    fetch(`${API_BASE_URL}/invoices/${invoiceId}`)
        .then((response) => response.json())
        .then((invoice) => {
            const details = `
Invoice #: ${invoice.invoiceNumber}
Customer: ${invoice.customerName}
Email: ${invoice.customerEmail || 'N/A'}
Date: ${new Date(invoice.invoiceDate).toLocaleDateString()}
Items: ${invoice.items.length}
Total: $${invoice.total.toFixed(2)}
            `;
            alert(details);
        })
        .catch((error) => {
            console.error('Error:', error);
            alert('Failed to load invoice details');
        });
}

/**
 * Delete invoice
 */
function deleteInvoice(invoiceId, buttonElement) {
    if (!confirm('Are you sure you want to delete this invoice?')) {
        return;
    }

    buttonElement.disabled = true;
    buttonElement.textContent = 'Deleting...';

    fetch(`${API_BASE_URL}/invoices/${invoiceId}`, {
        method: 'DELETE',
    })
        .then((response) => response.json())
        .then((data) => {
            if (data.error) {
                alert(data.error);
            } else {
                loadInvoices();
            }
        })
        .catch((error) => {
            console.error('Error:', error);
            alert('Failed to delete invoice');
            buttonElement.disabled = false;
            buttonElement.textContent = 'Delete';
        });
}

/**
 * Reset form to initial state
 */
function resetForm() {
    document.getElementById('csvFile').value = '';
    document.getElementById('customerName').value = '';
    document.getElementById('customerEmail').value = '';
    document.getElementById('invoiceNumber').value = '';
    document.getElementById('itemsPreview').style.display = 'none';
    document.getElementById('customerInfo').style.display = 'none';
    document.getElementById('fileInfo').style.display = 'none';
    hideError('csvError');
    hideError('generateError');
    hideSuccess('csvSuccess');
    hideSuccess('generateSuccess');
    parsedItems = [];

    const today = new Date().toISOString().split('T')[0];
    document.getElementById('invoiceDate').value = today;
}

/**
 * Show error message
 */
function showError(elementId, message) {
    const element = document.getElementById(elementId);
    element.textContent = message;
    element.style.display = 'block';
}

/**
 * Hide error message
 */
function hideError(elementId) {
    document.getElementById(elementId).style.display = 'none';
}

/**
 * Show success message
 */
function showSuccess(elementId, message) {
    const element = document.getElementById(elementId);
    element.textContent = message;
    element.style.display = 'block';
}

/**
 * Hide success message
 */
function hideSuccess(elementId) {
    document.getElementById(elementId).style.display = 'none';
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
    };
    return text.replace(/[&<>"']/g, (m) => map[m]);
}

/**
 * Format currency
 */
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
}
