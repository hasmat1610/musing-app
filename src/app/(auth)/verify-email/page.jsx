'use client';

import Link from 'next/link';
import { useState, Suspense } from 'react';
import { Formik, Form } from 'formik';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'react-toastify';
import AuthStyles from '../../../assets/css/auth.module.css';
import logo from '../../../assets/images/logo.svg';
import bannerImg from '../../../assets/images/auth/email-verification.jpg';
import { vendorAuthApi } from '../../../lib/api';
import { setAuth } from '../../../lib/auth';
import { verifyEmailSchema } from '../../../lib/validation';

function VerifyEmailForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || '';
  const [digits, setDigits] = useState(['', '', '', '', '', '']);

  const handleCodeChange = (index, value, setFieldValue) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newDigits = [...digits];
      newDigits[index] = value;
      setDigits(newDigits);
      setFieldValue('code', newDigits.join(''));
      if (value && index < 5) {
        const nextInput = document.getElementById(`code-${index + 1}`);
        if (nextInput) nextInput.focus();
      }
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handlePaste = (e, setFieldValue) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (/^\d+$/.test(pastedData)) {
      const newDigits = [...digits];
      for (let i = 0; i < pastedData.length && i < 6; i++) {
        newDigits[i] = pastedData[i];
      }
      setDigits(newDigits);
      setFieldValue('code', newDigits.join(''));
      const nextEmptyIndex = newDigits.findIndex((d, idx) => idx >= pastedData.length && !d);
      const focusIndex = nextEmptyIndex !== -1 ? nextEmptyIndex : 5;
      const nextInput = document.getElementById(`code-${focusIndex}`);
      if (nextInput) nextInput.focus();
    }
  };

  if (!email) {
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
                  <h1 className={`h2 ${AuthStyles['auth-title']}`}>Verify Your Email Address</h1>
                  <p className={`${AuthStyles['auth-subtitle']}`}>We’ve sent a 6-digit verification code to your registered email.<br /> Enter code to verify your account.</p>
                </div>
              </header>
              <main className={`${AuthStyles['auth-middle-card']}`}>
                <div className="alert alert-warning" role="alert">
                  Email not found. Please <Link className='link-btn link-dark-btn' href="/signup">sign up</Link> first.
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
                <h1 className={`h2 ${AuthStyles['auth-title']}`}>Verify Your Email Address</h1>
                <p className={`${AuthStyles['auth-subtitle']}`}>We’ve sent a 6-digit verification code to your registered email.<br /> Enter code to verify your account.</p>
              </div>
            </header>

            <main className={AuthStyles['auth-middle-card']}>
              <div className="form-group email-vrf-form-group">
                <div className="edit-email-btn">
                  <p>{email}</p>
                </div>
              </div>

              <Formik
                initialValues={{ code: '' }}
                validationSchema={verifyEmailSchema}
                onSubmit={async (values) => {
                  const res = await vendorAuthApi.verifyEmail({ email, code: values.code });
                  if (res.status === 'success' && res.data?.user) {
                    setAuth(res.data.user.token, res.data.user);
                    toast.success('Email verified successfully');
                    router.push('/selling');
                  } else {
                    toast.error(res.message || 'Verification failed');
                  }
                }}
              >
                {({ errors, touched, isSubmitting, setFieldValue, setFieldTouched }) => (
                  <Form noValidate>
                    <div className="row">
                      <div className="col-md-12">
                        <div className="form-group">
                          <div className="otp-code-inputs" role="group" aria-label="6-digit verification code">
                            {digits.map((digit, index) => (
                              <input
                                key={index}
                                id={`code-${index}`}
                                type="text"
                                inputMode="numeric"
                                pattern="[0-9]*"
                                maxLength={1}
                                value={digit}
                                placeholder="0"
                                onChange={(e) => handleCodeChange(index, e.target.value, setFieldValue)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                onPaste={index === 0 ? (e) => handlePaste(e, setFieldValue) : undefined}
                                onBlur={() => setFieldTouched('code', true)}
                                className={`code-input form-control text-center ${touched.code && errors.code ? 'is-invalid' : ''}`}
                                aria-label={`Digit ${index + 1} of verification code`}
                              />
                            ))}
                          </div>
                          {touched.code && errors.code && (
                            <div className="error-message" role="alert">
                              {errors.code}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="col-md-12">
                        <div className={AuthStyles['auth-btn-group']}>
                          <button
                            type="submit"
                            className="btn btn-primary w-100 btn-h48"
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? 'Verifying...' : 'Continue'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </Form>
                )}
              </Formik>
            </main>

            <footer>
              <nav className={`${AuthStyles['auth-bottom-card']}`} aria-label="Authentication navigation">
                <p>
                  Didn’t receive the code?&nbsp;
                  <Link
                    className="link-btn"
                    href="#"
                    onClick={async (e) => {
                      e.preventDefault();
                      const res = await vendorAuthApi.resendVerification({ email });
                      if (res.status === 'success') {
                        toast.success('Verification code sent to your email.');
                      } else {
                        toast.error(res.message || 'Failed to resend');
                      }
                    }}
                  >
                    Resend Code
                  </Link>
                </p>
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

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="main-wrapper p-5 text-center">Loading...</div>}>
      <VerifyEmailForm />
    </Suspense>
  );
}
