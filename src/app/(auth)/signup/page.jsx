'use client';

import Link from 'next/link';
import { Formik, Form } from 'formik';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import AuthStyles from '../../../assets/css/auth.module.css';
import FormInput from '../../../components/FormInput';
import logo from '../../../assets/images/logo.svg';
import bannerImg from '../../../assets/images/auth/register.jpg';
import { vendorAuthApi } from '../../../lib/api';
import { setAuth } from '../../../lib/auth';
import { signupSchema } from '../../../lib/validation';

export default function SignUpPage() {
  const router = useRouter();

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
                <h1 className={`h2 ${AuthStyles['auth-title']}`}>Create Account</h1>
                <p className={`${AuthStyles['auth-subtitle']}`}>Register your account and unlock wellness insights for your team.</p>
              </div>
            </header>

            <main className={AuthStyles['auth-middle-card']}>
              <Formik
                initialValues={{
                  first_name: '',
                  last_name: '',
                  email: '',
                  phone: '',
                  password: '',
                  confirm_password: '',
                }}
                validationSchema={signupSchema}
                onSubmit={async (values) => {
                  const res = await vendorAuthApi.register({
                    first_name: values.first_name,
                    last_name: values.last_name,
                    email: values.email,
                    phone: values.phone,
                    password: values.password,
                  });
                  if (res.status === 'success' && res.data?.user) {
                    setAuth(res.data.user.token, res.data.user);
                    toast.success('Account created. Please verify your email.');
                    router.push(`/verify-email?email=${encodeURIComponent(values.email)}`);
                  } else {
                    toast.error(res.message || 'Signup failed');
                  }
                }}
              >
                {({ errors, touched, isSubmitting, handleChange, handleBlur, values }) => (
                  <Form noValidate>
                    <div className="row">
                      <div className="col-md-6">
                        <FormInput
                          label="First Name"
                          id="first_name"
                          placeholder="Enter first name"
                          value={values.first_name}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          required
                          error={touched.first_name && errors.first_name}
                        />
                      </div>
                      <div className="col-md-6">
                        <FormInput
                          label="Last Name"
                          id="last_name"
                          placeholder="Enter last name"
                          value={values.last_name}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          required
                          error={touched.last_name && errors.last_name}
                        />
                      </div>
                      <div className="col-md-6">
                        <FormInput
                          label="Email Address"
                          id="email"
                          type="email"
                          placeholder="Enter email address"
                          value={values.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          required
                          error={touched.email && errors.email}
                        />
                      </div>
                      <div className="col-md-6">
                        <FormInput
                          label="Phone Number"
                          id="phone"
                          type="tel"
                          placeholder="Enter phone number"
                          value={values.phone}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          required
                          error={touched.phone && errors.phone}
                        />
                      </div>
                      <div className="col-md-6">
                        <FormInput
                          label="Password"
                          id="password"
                          type="password"
                          placeholder="Create a password"
                          value={values.password}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          required
                          error={touched.password && errors.password}
                          showPasswordToggle
                        />
                      </div>
                      <div className="col-md-6">
                        <FormInput
                          label="Confirm Password"
                          id="confirm_password"
                          type="password"
                          placeholder="Confirm your password"
                          value={values.confirm_password}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          required
                          error={touched.confirm_password && errors.confirm_password}
                          showPasswordToggle
                        />
                      </div>
                      <div className="col-md-12">
                        <div className={AuthStyles['auth-btn-group']}>
                          <button
                            type="submit"
                            className="btn btn-primary w-100 btn-h48"
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? 'Creating Account...' : 'Create Account'}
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
                  Already have an account? <Link className="link-btn" href="/login">Login</Link>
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
