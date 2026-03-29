'use client';

import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { useRouter } from 'next/navigation';
import OnboardStyles from '../../../assets/css/onboard.module.css';
import FormInput from '../../../components/FormInput';
import ProfilePicture from '../../../components/ProfilePicture';
import Select from '../../../components/Select';
import OnboardSidebar from '../../../components/OnboardSidebar';

export default function OrganizationInformation() {
    const router = useRouter();

    return (
        <section className={`${OnboardStyles['onboard-section']}`} role="main" id="main-content" aria-label="Organization Information">
            <div className={`${OnboardStyles['onboard-row']}`}>
                <OnboardSidebar
                    steps={[
                        {
                            title: 'Organization Information',
                            description: 'Add your organization details to personalize your Musing experience',
                            status: 'current'
                        },
                        {
                            title: 'Subscription',
                            description: 'Select the subscription that fits your needs',
                            status: 'default'
                        },
                        {
                            title: 'Payment',
                            description: 'Confirm your payment to unlock full access for your organization',
                            status: 'default'
                        }
                    ]}
                />

                <div className={`${OnboardStyles['onboard-content']}`}>
                    <div className={`${OnboardStyles['container']}`}>

                        <div className={`${OnboardStyles['content-header']} text-center`}>
                            <h1 className='h2 text-dark mb-1'>Organization Information</h1>
                            <p>Provide your company details to personalize and activate your corporate wellness dashboard</p>
                        </div>

                        <div className={`${OnboardStyles['content-body']}`}>
                            <Formik
                                initialValues={{
                                    logo: '',
                                    organizationName: '',
                                    location: '',
                                    employees: '',
                                }}
                                validationSchema={Yup.object({
                                    organizationName: Yup.string().required('Organization name is required'),
                                    location: Yup.string().required('Location is required'),
                                    employees: Yup.string().required('Please select number of employees'),
                                })}
                                onSubmit={(values) => {
                                    router.push('/subscription');
                                }}
                            >
                                {({ values, errors, touched, setFieldValue, handleChange, handleBlur }) => (
                                    <Form>
                                        <ProfilePicture
                                            profileImage={values.logo || 'profile-avtar.svg'}
                                            onImageChange={(image) => setFieldValue('logo', image)}
                                            className={OnboardStyles['profile-picture-group']}
                                        />

                                        <FormInput
                                            label="Organization"
                                            id="organizationName"
                                            name="organizationName"
                                            placeholder="Enter organization name"
                                            value={values.organizationName}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            error={touched.organizationName && errors.organizationName}
                                            required
                                        />

                                        <FormInput
                                            label="Organization Location"
                                            id="location"
                                            name="location"
                                            placeholder="Enter location"
                                            value={values.location}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            error={touched.location && errors.location}
                                            required
                                        />

                                        <Select
                                            label="Number Of Employees"
                                            id="employees"
                                            name="employees"
                                            placeholder="Select number of employees"
                                            options={[
                                                { value: '0-5', label: '0-5 Employees' },
                                                { value: '5-50', label: '5-50 Employees' },
                                                { value: '51+', label: '51+ Employees' },
                                            ]}
                                            value={values.employees}
                                            onChange={(option) => setFieldValue('employees', option.value)}
                                            error={touched.employees && errors.employees}
                                            required
                                        />

                                        <div className={OnboardStyles['submit-btn-wrapper']}>
                                            <button type="submit" className={`btn btn-primary btn-grd2 ${OnboardStyles['btn-save']}`}>
                                                Save
                                            </button>
                                        </div>
                                    </Form>
                                )}
                            </Formik>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}