import { useState } from 'react';
import { GitBranch, ArrowRight, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { submitContribution } from '../lib/api';
import { mockSubmitContribution } from '../lib/mockData';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { CATEGORIES, type Category } from '../types';
import { cn } from '../utils/helpers';
import { isSupabaseConfigured } from '../lib/supabase';

type ContributionType = 'new_software' | 'update' | 'report_broken_link';

const contributionTypes: { value: ContributionType; label: string; description: string }[] = [
  {
    value: 'new_software',
    label: 'Suggest New Software',
    description: 'Add a new tool to the directory',
  },
  {
    value: 'update',
    label: 'Update Existing Software',
    description: 'Report new version or updated information',
  },
  {
    value: 'report_broken_link',
    label: 'Report Broken Link',
    description: 'Download link or website not working',
  },
];

export function ContributePage() {
  const [type, setType] = useState<ContributionType>('new_software');
  const [formData, setFormData] = useState({
    softwareName: '',
    softwareUrl: '',
    category: '' as Category | '',
    description: '',
    reporterEmail: '',
    reporterGithub: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.softwareName.trim()) {
      newErrors.softwareName = 'Software name is required';
    }

    if (formData.softwareUrl && !isValidUrl(formData.softwareUrl)) {
      newErrors.softwareUrl = 'Please enter a valid URL';
    }

    if (type === 'new_software' && !formData.category) {
      newErrors.category = 'Please select a category';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.trim().length < 20) {
      newErrors.description = 'Description must be at least 20 characters';
    }

    if (formData.reporterEmail && !isValidEmail(formData.reporterEmail)) {
      newErrors.reporterEmail = 'Please enter a valid email';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValidUrl = (url: string) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const useMock = !isSupabaseConfigured();
      const result = useMock
        ? await mockSubmitContribution({
            type,
            softwareName: formData.softwareName.trim(),
            softwareUrl: formData.softwareUrl.trim() || undefined,
            category: formData.category || undefined,
            description: formData.description.trim(),
            reporterEmail: formData.reporterEmail.trim() || undefined,
            reporterGithub: formData.reporterGithub.trim() || undefined,
          })
        : await submitContribution({
            type,
            softwareName: formData.softwareName.trim(),
            softwareUrl: formData.softwareUrl.trim() || undefined,
            category: formData.category || undefined,
            description: formData.description.trim(),
            reporterEmail: formData.reporterEmail.trim() || undefined,
            reporterGithub: formData.reporterGithub.trim() || undefined,
          });

      if (result.success) {
        setSubmitStatus('success');
        setSubmitMessage('Thank you! Your contribution has been submitted for review.');
        setFormData({
          softwareName: '',
          softwareUrl: '',
          category: '',
          description: '',
          reporterEmail: '',
          reporterGithub: '',
        });
      } else {
        setSubmitStatus('error');
        setSubmitMessage(result.error || 'Failed to submit. Please try again.');
      }
    } catch (error) {
      setSubmitStatus('error');
      setSubmitMessage('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 py-12">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Contribute to Dev Software Hub
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Help us build the most comprehensive directory of development tools.
              Your contributions make this resource better for everyone.
            </p>
          </div>

          {/* Contribution Type Selector */}
          <Card variant="outlined" className="mb-8">
            <CardContent className="pt-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">What would you like to contribute?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4" role="radiogroup" aria-label="Contribution type">
                {contributionTypes.map(t => (
                  <label
                    key={t.value}
                    className={cn(
                      'p-4 rounded-lg border-2 cursor-pointer transition-all',
                      type === t.value
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    )}
                  >
                    <input
                      type="radio"
                      name="type"
                      value={t.value}
                      checked={type === t.value}
                      onChange={() => setType(t.value as ContributionType)}
                      className="sr-only"
                    />
                    <div className="font-medium text-gray-900 dark:text-white">{t.label}</div>
                    <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">{t.description}</div>
                  </label>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Form */}
          <Card variant="outlined">
            <CardHeader>
              <CardTitle>{contributionTypes.find(t => t.value === type)?.label}</CardTitle>
              <CardDescription>
                All submissions are reviewed by maintainers before being published.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <Input
                  label="Software Name *"
                  value={formData.softwareName}
                  onChange={e => handleChange('softwareName', e.target.value)}
                  error={errors.softwareName}
                  placeholder="e.g., React, Node.js, PostgreSQL"
                  required
                />

                <Input
                  label="Software Website / Repository URL"
                  type="url"
                  value={formData.softwareUrl}
                  onChange={e => handleChange('softwareUrl', e.target.value)}
                  error={errors.softwareUrl}
                  placeholder="https://example.com"
                />

                {type === 'new_software' && (
                  <Select
                    label="Category *"
                    value={formData.category || ''}
                    onChange={e => handleChange('category', e.target.value)}
                    error={errors.category}
                    placeholder="Select a category"
                    options={CATEGORIES.map(c => ({ value: c.id, label: c.name }))}
                    required
                  />
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Description * {type === 'report_broken_link' ? '(Describe the issue)' : ''}
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={e => handleChange('description', e.target.value)}
                    className={cn(
                      'w-full min-h-[120px] rounded-lg border px-3 py-2 text-sm',
                      'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
                      'dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100',
                      errors.description ? 'border-red-500' : 'border-gray-300'
                    )}
                    placeholder={type === 'report_broken_link'
                      ? 'Describe the broken link or issue...'
                      : 'Describe the software, its key features, and why it should be included...'}
                    rows={5}
                    required
                  />
                  {errors.description && (
                    <p className="mt-1.5 text-sm text-red-600 dark:text-red-400" role="alert">
                      {errors.description}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    {formData.description.length}/5000 characters
                  </p>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-4">Contact Information (Optional)</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                    We'll only use this to contact you about your submission if needed.
                  </p>

                  <Input
                    label="Email"
                    type="email"
                    value={formData.reporterEmail}
                    onChange={e => handleChange('reporterEmail', e.target.value)}
                    error={errors.reporterEmail}
                    placeholder="your@email.com"
                  />

                  <Input
                    label="GitHub Username"
                    value={formData.reporterGithub}
                    onChange={e => handleChange('reporterGithub', e.target.value)}
                    placeholder="githubusername"
                  />
                </div>

                {submitStatus !== 'idle' && (
                  <div
                    className={cn(
                      'p-4 rounded-lg flex items-center gap-3',
                      submitStatus === 'success'
                        ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                        : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                    )}
                    role="alert"
                  >
                    {submitStatus === 'success' ? (
                      <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0" />
                    )}
                    <p className={cn(
                      submitStatus === 'success'
                        ? 'text-green-800 dark:text-green-300'
                        : 'text-red-800 dark:text-red-300'
                    )}>
                      {submitMessage}
                    </p>
                  </div>
                )}

                <div className="flex gap-4 pt-4">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="flex-1"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        Submitting...
                      </>
                    ) : (
                      'Submit Contribution'
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={() => window.open('https://github.com/yasharth328/dev-software-hub/issues/new/choose', '_blank')}
                  >
                    <GitBranch className="h-4 w-4 mr-2" />
                    Open on GitHub
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Guidelines */}
          <Card variant="outlined" className="mt-8">
            <CardHeader>
              <CardTitle>Contribution Guidelines</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Only suggest software that is actively maintained and has a stable release</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Provide official website and/or repository links</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Include accurate version information and download links</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Search existing tools before suggesting to avoid duplicates</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Be respectful and constructive in all interactions</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}