import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../layouts/AuthLayout';
import InputField from '../components/InputField';
import Button from '../components/Button';
import Brand from '../components/Brand';
import PageHeading from '../components/PageHeading';
import SectionDivider from '../components/SectionDivider';
import SocialProviderButton from '../components/SocialProviderButton';
import { BRAND, FORM_FIELDS, SOCIAL_PROVIDERS } from '../constants/config';
import { useAuthStore } from '../store/authStore';

/**
 * Register page component
 * Displays registration form with email/password and social login options
 * Integrated with Supabase authentication
 */
export default function Register() {
  const navigate = useNavigate();
  const register = useAuthStore((state) => state.register);
  const error = useAuthStore((state) => state.error);
  const isLoading = useAuthStore((state) => state.isLoading);

  // Initialize form state from config
  const initialFormState = FORM_FIELDS.reduce((acc, field) => {
    acc[field.name] = '';
    return acc;
  }, {});

  const [formData, setFormData] = useState(initialFormState);
  const [formErrors, setFormErrors] = useState({});

  /**
   * Handle input change - updates form state dynamically
   */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: null,
      }));
    }
  };

  /**
   * Validate form data before submission
   */
  const validateForm = () => {
    const errors = {};

    if (!formData.name?.trim()) {
      errors.name = 'Full name is required';
    }

    if (!formData.email?.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      errors.password = 'Password must be at least 8 characters';
    }

    return errors;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    const { error } = await register(formData.email, formData.password);

    if (!error) {
      navigate('/dashboard');
    }
  };

  /**
   * Handle OAuth/SSO provider signup
   */
  const handleSocialSignup = (providerId) => {
    console.log(`Sign up with ${providerId}`);
  };

  /**
   * Navigate to login page
   */
  const handleSignInClick = () => {
    navigate('/login');
  };

  return (
    <AuthLayout>
      <Brand size="sm" className="lg:hidden mb-10" />

      <PageHeading
        title="Create Account"
        subtitle={BRAND.subtitle}
      />

      {error && (
        <div className="mb-6 p-4 bg-error/10 border border-error rounded-lg">
          <p className="text-sm text-error font-medium">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        {FORM_FIELDS.map((fieldConfig) => (
          <InputField
            key={fieldConfig.id}
            {...fieldConfig}
            value={formData[fieldConfig.name]}
            onChange={handleInputChange}
            error={formErrors[fieldConfig.name]}
            disabled={isLoading}
          />
        ))}

        <div className="pt-4 space-y-6">
          <Button
            type="submit"
            variant="primary"
            disabled={isLoading}
          >
            {isLoading ? 'Creating Account...' : 'Establish Presence'}
          </Button>

          <SectionDivider text="or continue with" />

          <div className="grid grid-cols-2 gap-4">
            {SOCIAL_PROVIDERS.map((provider) => (
              <SocialProviderButton
                key={provider.id}
                {...provider}
                onClick={() => handleSocialSignup(provider.id)}
                disabled={isLoading}
              />
            ))}
          </div>
        </div>
      </form>

      <div className="mt-12 text-center">
        <p className="text-on-surface-variant text-sm">
          Already an associate?{' '}
          <button
            onClick={handleSignInClick}
            className="text-primary font-bold hover:underline decoration-primary/30 underline-offset-4 transition-all"
          >
            Sign In to Dashboard
          </button>
        </p>
      </div>
    </AuthLayout>
  );
}
