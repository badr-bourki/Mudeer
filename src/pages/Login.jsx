import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../layouts/AuthLayout';
import InputField from '../components/InputField';
import Button from '../components/Button';
import Brand from '../components/Brand';
import PageHeading from '../components/PageHeading';
import SectionDivider from '../components/SectionDivider';
import SocialProviderButton from '../components/SocialProviderButton';
import SignInPrompt from '../components/SignInPrompt';
import { BRAND, SOCIAL_PROVIDERS } from '../constants/config';
import { useAuthStore } from '../store/authStore';

/**
 * Login page component
 * Displays login form with email/password authentication
 */
export default function Login() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const error = useAuthStore((state) => state.error);
  const isLoading = useAuthStore((state) => state.isLoading);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [formErrors, setFormErrors] = useState({});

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
   * Validate form before submission
   */
  const validateForm = () => {
    const errors = {};

    if (!formData.email?.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      errors.password = 'Password is required';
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

    const { error } = await login(formData.email, formData.password);

    if (!error) {
      // Login successful, navigate to dashboard
      navigate('/dashboard');
    }
    // Error is stored in auth store and will be displayed
  };

  /**
   * Handle social login
   */
  const handleSocialLogin = (providerId) => {
    console.log(`Login with ${providerId}`);
    // TODO: Implement social login
  };

  /**
   * Navigate to register page
   */
  const handleRegisterClick = () => {
    navigate('/register');
  };

  return (
    <AuthLayout>
      {/* Mobile Brand Logo */}
      <Brand size="sm" className="lg:hidden mb-10" />

      {/* Page Heading */}
      <PageHeading
        title="Welcome Back"
        subtitle="Sign in to your Mudeer account"
      />

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-error/10 border border-error rounded-lg">
          <p className="text-sm text-error font-medium">{error}</p>
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        {/* Email Field */}
        <InputField
          label="Work Email"
          id="email"
          name="email"
          type="email"
          placeholder="sterling@command.com"
          icon="alternate_email"
          value={formData.email}
          onChange={handleInputChange}
          error={formErrors.email}
          disabled={isLoading}
        />

        {/* Password Field */}
        <InputField
          label="Password"
          id="password"
          name="password"
          type="password"
          placeholder="••••••••••••"
          icon="lock"
          value={formData.password}
          onChange={handleInputChange}
          error={formErrors.password}
          togglePasswordVisibility={true}
          disabled={isLoading}
        />

        {/* Call-to-Action Section */}
        <div className="pt-4 space-y-6">
          {/* Submit Button */}
          <Button
            type="submit"
            variant="primary"
            disabled={isLoading}
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </Button>

          {/* Divider */}
          <SectionDivider text="or continue with" />

          {/* Social Provider Buttons */}
          <div className="grid grid-cols-2 gap-4">
            {SOCIAL_PROVIDERS.map((provider) => (
              <SocialProviderButton
                key={provider.id}
                {...provider}
                onClick={() => handleSocialLogin(provider.id)}
                disabled={isLoading}
              />
            ))}
          </div>
        </div>
      </form>

      {/* Register Prompt */}
      <div className="mt-12 text-center">
        <p className="text-on-surface-variant text-sm">
          Don't have an account?{' '}
          <button
            onClick={handleRegisterClick}
            className="text-primary font-bold hover:underline decoration-primary/30 underline-offset-4 transition-all"
          >
            Create Account
          </button>
        </p>
      </div>
    </AuthLayout>
  );
}
