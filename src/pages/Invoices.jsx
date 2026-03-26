import { useState, useEffect } from 'react';
import Button from '../components/Button';
import MaterialIcon from '../components/MaterialIcon';

/**
 * Invoices page - Invoice management
 * Protected page for authenticated users
 */
export default function Invoices() {
  const [invoices] = useState([]);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="font-headline text-4xl font-extrabold text-on-surface mb-2">
              Invoices
            </h1>
            <p className="text-on-surface-variant">
              Create and manage your invoices
            </p>
          </div>

          {/* Create Invoice Button */}
          <Button
            variant="primary"
            className="w-auto px-6"
            icon="add"
          >
            Create Invoice
          </Button>
        </div>
      </div>

      {/* Empty State */}
      {invoices.length === 0 && (
        <div className="bg-surface-container rounded-xl p-12 text-center">
          <div className="flex justify-center mb-4">
            <div className="p-4 rounded-full bg-surface-container-high">
              <MaterialIcon icon="receipt_long" className="text-4xl text-on-surface-variant" />
            </div>
          </div>
          <h3 className="font-headline text-xl font-bold text-on-surface mb-2">
            No invoices yet
          </h3>
          <p className="text-on-surface-variant mb-6">
            Start by creating your first invoice
          </p>
          <Button
            variant="primary"
            className="w-auto px-6"
            icon="add"
          >
            Create Invoice
          </Button>
        </div>
      )}

      {/* Invoice List Placeholder */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {invoices.map((invoice) => (
          <div
            key={invoice.id}
            className="bg-surface-container p-6 rounded-xl border border-outline"
          >
            <p className="text-on-surface-variant">{invoice.number}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
