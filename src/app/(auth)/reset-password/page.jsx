'use client';

import Link from 'next/link';
import { useState, useEffect, Suspense } from 'react';
import { Formik, Form } from 'formik';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'react-toastify';
import AuthStyles from '../../../assets/css/auth.module.css';
import FormInput from '../../../components/FormInput';
import logo from '../../../assets/images/logo.svg';
import bannerImg from '../../../assets/images/auth/login.jpg';
import { vendorAuthApi } from '../../../lib/api';
import { resetPasswordSchema } from '../../../lib/validation';

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  if (!token) {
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
                  <h1 className={`h2 ${AuthStyles['auth-title']}`}>Reset Password</h1>
                  <p className={`${AuthStyles['auth-subtitle']}`}>Set a new password to regain access.</p>
                </div>
              </header>
              <main className={`${AuthStyles['auth-middle-card']}`}>
                <div className="alert alert-warning" role="alert">
                  Invalid or missing reset link. Please use the link from your email, or <Link className='link-btn link-dark-btn' href="/forgot-password">request a new one</Link>.
                </div>
              </main>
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
                <h1 className={`h2 ${AuthStyles['auth-title']}`}>Reset Passwordd</h1>
                <p className={`${AuthStyles['auth-subtitle']}`}>Set a new password to regain access.</p>
              </div>
            </header>

            <main className={AuthStyles['auth-middle-card']}>
              <Formik
                initialValues={{ newPassword: '', confirmPassword: '' }}
                validationSchema={resetPasswordSchema}
                onSubmit={async (values) => {
                  const res = await vendorAuthApi.resetPassword({
                    token,
                    new_password: values.newPassword,
                    confirm_password: values.confirmPassword,
                  });
                  if (res.status === 'success') {
                    toast.success('Password reset successfully');
                    router.push('/login');
                  } else {
                    toast.error(res.message || 'Reset failed');
                  }
                }}
              >
                {({ errors, touched, isSubmitting, handleChange, handleBlur, values }) => (
                  <Form noValidate>
                    <div className="row">
                      <div className="col-md-12">
                        <FormInput
                          label="New Password"
                          type="password"
                          id="newPassword"
                          placeholder="Enter new password"
                          value={values.newPassword}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          required
                          error={touched.newPassword && errors.newPassword}
                          showPasswordToggle
                        />
                      </div>
                      <div className="col-md-12">
                        <FormInput
                          label="Confirm Password"
                          type="password"
                          id="confirmPassword"
                          placeholder="Enter confirm password"
                          value={values.confirmPassword}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          required
                          error={touched.confirmPassword && errors.confirmPassword}
                          showPasswordToggle
                        />
                      </div>
                      <div className="col-md-12">
                        <div className={AuthStyles['auth-btn-group']}>
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="btn btn-primary w-100 btn-h48"
                          >
                            {isSubmitting ? 'Resetting...' : 'Reset Password'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </Form>
                )}
              </Formik>
            </main>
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

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="main-wrapper p-5 text-center">Loading...</div>}>
      <ResetPasswordForm />
    </Suspense>
  );
}
