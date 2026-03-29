'use client';

import Link from 'next/link';
import { Formik, Form } from 'formik';
import Image from 'next/image';
import { toast } from 'react-toastify';
import AuthStyles from '../../../assets/css/auth.module.css';
import FormInput from '../../../components/FormInput';
import logo from '../../../assets/images/logo.svg';
import bannerImg from '../../../assets/images/auth/forgot-password.jpg';
import { vendorAuthApi } from '../../../lib/api';
import { forgotPasswordSchema } from '../../../lib/validation';

export default function ForgotPasswordPage() {
  return (
    <section className={`${AuthStyles['auth-section']}`} role="main" id="main-content" aria-label="Authentication">
      <div className={`${AuthStyles['auth-row']}`}>
        <div className={`${AuthStyles['auth-content-col']}`}>
          <div className={`${AuthStyles['auth-card']}`}>
            <header className={`${AuthStyles['auth-top-card']}`}>
              <div className={AuthStyles['logo-div']}>
                <Link className={AuthStyles['logo-link']} href="/" aria-label="Go to homepage">
                  <Image className={AuthStyles.logo} src={logo} alt="Musing App logo" width={100} height={100} priority />
                </Link>
              </div>
              <div>
                <h1 className={`h2 ${AuthStyles['auth-title']}`}>Forgot Password?</h1>
                <p className={`${AuthStyles['auth-subtitle']}`}>Enter your email to receive a verification link and reset your password securely.</p>
              </div>
            </header>

            <main className={AuthStyles['auth-middle-card']}>
              <div className={AuthStyles['auth-form']}>
                <Formik
                  initialValues={{ email: '' }}
                  validationSchema={forgotPasswordSchema}
                  onSubmit={async (values) => {
                    const res = await vendorAuthApi.forgotPassword(values);
                    if (res.status === 'success') {
                      toast.success('If the email exists, a reset link has been sent. Please check your inbox.');
                    } else {
                      toast.error(res.message || 'Request failed');
                    }
                  }}
                >
                  {({ errors, touched, isSubmitting, handleChange, handleBlur, values }) => (
                    <Form noValidate>
                      <div className={AuthStyles['form-group']}>
                        <FormInput
                          label="Email Address"
                          type="email"
                          id="email"
                          placeholder="Enter email address"
                          value={values.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          required
                          error={touched.email && errors.email}
                        />
                      </div>
                      <div className={AuthStyles['form-actions']}>
                        <button
                          type="submit"
                          className={`btn btn-primary w-100 ${AuthStyles['submit-button']}`}
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? 'Sending...' : 'Send Verification Link'}
                        </button>
                      </div>
                    </Form>
                  )}
                </Formik>
              </div>
            </main>

            <footer>
              <nav className={`${AuthStyles['auth-bottom-card']}`} aria-label="Authentication navigation">
                <Link className="link-btn link-dark-btn" href="/login">
                  Back to Log In
                </Link>
              </nav>
            </footer>
          </div>
        </div>

        <div className={`${AuthStyles['auth-image-col']}`} aria-hidden="true">
          <div className={`${AuthStyles['auth-image']}`}>
            <Image src={bannerImg} alt="" width={720} height={992} priority />
          </div>
          <div className={`${AuthStyles['auth-thumb-text']}`}>
            <div className={`${AuthStyles['auth-row-text']}`}>
              <span className={AuthStyles['auth-icon-dv']}><i className='icon-nav-dashboard'></i></span>
              <div className={AuthStyles['auth-text-dv']}>
                <p className={AuthStyles['text-20']}>Executive Wellness Dashboard</p>
                <p>Real-time employee wellness insights at a glance.</p>
              </div>
            </div>
            <div className={`${AuthStyles['auth-row-text']}`}>
              <span className={AuthStyles['auth-icon-dv']}><i className='icon-nav-user'></i></span>
              <div className={AuthStyles['auth-text-dv']}>
                <p className={AuthStyles['text-20']}>Employee Management</p>
                <p>Add, manage, and monitor your workforce easily.</p>
              </div>
            </div>
            <div className={`${AuthStyles['auth-row-text']}`}>
              <span className={AuthStyles['auth-icon-dv']}><i className='icon-nav-sparkles'></i></span>
              <div className={AuthStyles['auth-text-dv']}>
                <p className={AuthStyles['text-20']}>Subscription Control</p>
                <p>Track plans, renewals, and billing in one place.</p>
              </div>
            </div>
            <div className={`${AuthStyles['auth-row-text']}`}>
              <span className={AuthStyles['auth-icon-dv']}><i className='icon-nav-lock'></i></span>
              <div className={AuthStyles['auth-text-dv']}>
                <p className={AuthStyles['text-20']}>Secure Administration</p>
                <p>Enterprise-level security and protected access.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
