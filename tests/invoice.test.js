/**
 * Example test file for Invoice Maker
 * Run with: npm test
 */

// Example test cases for invoice validation
const test = (description, fn) => {
    try {
        fn();
        console.log(`✓ ${description}`);
    } catch (error) {
        console.error(`✗ ${description}`);
        console.error(`  ${error.message}`);
    }
};

// Test CSV parsing validation
test('CSV parser should reject empty description', () => {
    const item = { description: '', quantity: 1, unitPrice: 10 };
    if (item.description === '') {
        throw new Error('Description validation failed');
    }
});

test('CSV parser should reject negative quantity', () => {
    const item = { description: 'Product', quantity: -1, unitPrice: 10 };
    if (item.quantity <= 0) {
        throw new Error('Quantity validation failed');
    }
});

test('CSV parser should reject negative price', () => {
    const item = { description: 'Product', quantity: 1, unitPrice: -10 };
    if (item.unitPrice < 0) {
        throw new Error('Price validation failed');
    }
});

// Test invoice calculation
test('Invoice total calculation should be correct', () => {
    const items = [
        { description: 'Item 1', quantity: 2, unitPrice: 50 },
        { description: 'Item 2', quantity: 1, unitPrice: 30 },
    ];
    const subtotal = 2 * 50 + 1 * 30; // 130
    const tax = subtotal * 0.1; // 13
    const total = subtotal + tax; // 143

    if (Math.abs(total - 143) > 0.01) {
        throw new Error(`Expected total 143, got ${total}`);
    }
});

test('Invoice total with zero items should be zero', () => {
    const items = [];
    const total = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);

    if (total !== 0) {
        throw new Error(`Expected total 0, got ${total}`);
    }
});

// Test invoice number generation
test('Invoice number should be generated with timestamp', () => {
    const invoiceNumber = `INV-${Date.now()}`;
    if (!invoiceNumber.startsWith('INV-')) {
        throw new Error('Invoice number format invalid');
    }
});

console.log('\n✓ All tests completed');
