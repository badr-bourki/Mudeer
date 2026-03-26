import { useState, useEffect } from 'react';
import InputField from './InputField';
import Button from './Button';
import MaterialIcon from './MaterialIcon';

/**
 * ClientForm component - Reusable form for creating/editing clients
 * @param {Object} props
 * @param {Object} props.client - Client data for editing (null for create mode)
 * @param {function} props.onSubmit - Form submit handler
 * @param {function} props.onCancel - Cancel handler
 * @param {boolean} props.isLoading - Loading state
 * @param {string} props.error - Error message
 */
export default function ClientForm({
  client = null,
  onSubmit = () => {},
  onCancel = () => {},
  isLoading = false,
  error = null,
}) {
  const isEditMode = Boolean(client);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    status: 'active',
  });

  const [formErrors, setFormErrors] = useState({});

  // Initialize form with client data when editing
  useEffect(() => {
    if (client) {
      setFormData({
        name: client.name || '',
        email: client.email || '',
        company: client.company || '',
        phone: client.phone || '',
        status: client.status || 'active',
      });
    }
  }, [client]);

  /**
   * Handle input change
   */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (formErrors[name]) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: null,
      }));
    }
  };

  /**
   * Validate form data
   */
  const validateForm = () => {
    const errors = {};

    if (!formData.name?.trim()) {
      errors.name = 'Client name is required';
    }

    if (!formData.email?.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email';
    }

    if (!formData.company?.trim()) {
      errors.company = 'Company name is required';
    }

    return errors;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    onSubmit(formData);
  };

  return (
    <div className="bg-surface-container p-8 rounded-xl">
      {/* Form Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 rounded-lg bg-surface-container-high">
          <MaterialIcon
            icon={isEditMode ? 'edit' : 'person_add'}
            className="text-primary text-lg"
          />
        </div>
        <h2 className="font-headline text-2xl font-bold text-on-surface">
          {isEditMode ? 'Edit Client' : 'Add New Client'}
        </h2>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-error/10 border border-error rounded-lg">
          <p className="text-sm text-error font-medium">{error}</p>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        {/* Client Name */}
        <InputField
          id="client-name"
          name="name"
          label="Client Name"
          type="text"
          placeholder="Acme Corporation"
          icon="business"
          value={formData.name}
          onChange={handleInputChange}
          error={formErrors.name}
          disabled={isLoading}
        />

        {/* Email */}
        <InputField
          id="client-email"
          name="email"
          label="Email Address"
          type="email"
          placeholder="contact@acme.com"
          icon="alternate_email"
          value={formData.email}
          onChange={handleInputChange}
          error={formErrors.email}
          disabled={isLoading}
        />

        {/* Company */}
        <InputField
          id="client-company"
          name="company"
          label="Company / Organization"
          type="text"
          placeholder="Acme Inc."
          icon="location_city"
          value={formData.company}
          onChange={handleInputChange}
          error={formErrors.company}
          disabled={isLoading}
        />

        {/* Phone */}
        <InputField
          id="client-phone"
          name="phone"
          label="Phone Number"
          type="tel"
          placeholder="+1 (555) 123-4567"
          icon="phone"
          value={formData.phone}
          onChange={handleInputChange}
          error={formErrors.phone}
          disabled={isLoading}
        />

        {/* Status */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold tracking-widest text-on-surface-variant uppercase font-label">
            Status
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleInputChange}
            disabled={isLoading}
            className="w-full px-4 py-3 bg-surface border border-outline rounded-lg text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="prospect">Prospect</option>
          </select>
        </div>

        {/* Form Actions */}
        <div className="flex gap-4 pt-6">
          <Button
            type="submit"
            variant="primary"
            disabled={isLoading}
            className="flex-1"
          >
            {isLoading
              ? isEditMode
                ? 'Updating...'
                : 'Creating...'
              : isEditMode
                ? 'Update Client'
                : 'Create Client'}
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={isLoading}
            className="flex-1"
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
