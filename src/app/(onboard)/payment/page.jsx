'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';

import OnboardStyles from '../../../assets/css/onboard.module.css';
import OnboardSidebar from '../../../components/OnboardSidebar';
import FormInput from '../../../components/FormInput';
import Modal from '../../../components/Modal';

const PaymentUtils = {
    formatCardNumber: (value) =>
        (value.replace(/\D/g, '').match(/.{1,4}/g)?.join(' ').slice(0, 19) || ''),

    formatExpiryDate: (value) => {
        let cleanValue = value.replace(/\D/g, '');
        if (cleanValue.length > 2) {
            cleanValue = `${cleanValue.substring(0, 2)}/${cleanValue.substring(2, 4)}`;
        }
        return cleanValue.slice(0, 5);
    },

    formatCVV: (value) => value.replace(/\D/g, '').slice(0, 4),

    formatCardholderName: (value) => value.replace(/[^a-zA-Z\s]/g, '')
};

const PaymentValidationSchema = Yup.object().shape({
    cardNumber: Yup.string()
        .matches(/^\d{4} \d{4} \d{4} \d{4}$/, 'Card number must be 16 digits')
        .required('Card number is required'),
    expiryDate: Yup.string()
        .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Expiration must be MM/YY')
        .required('Expiration date is required'),
    cvv: Yup.string()
        .matches(/^\d{3,4}$/, 'CVV must be 3 or 4 digits')
        .required('CVV is required'),
    cardholderName: Yup.string()
        .min(2, 'Name too short')
        .required('Cardholder name is required'),
});

export default function PaymentPage() {
    const router = useRouter();
    const [showSuccessModal, setShowSuccessModal] = useState(false);

    const handlePaymentSubmit = async (values) => {
        try {
            setShowSuccessModal(true);
        } catch (error) {
            console.error('Payment processing failed:', error);
        }
    };

    return (
        <section className={`${OnboardStyles['onboard-section']}`} role="main" aria-label="Payment Process">
            <div className={`${OnboardStyles['onboard-row']}`}>
                <OnboardSidebar
                    steps={[
                        {
                            title: 'Organization Information',
                            description: 'Add your organization details to personalize your Musing experience',
                            status: 'completed'
                        },
                        {
                            title: 'Subscription',
                            description: 'Select the subscription that fits your needs',
                            status: 'completed'
                        },
                        {
                            title: 'Payment',
                            description: 'Confirm your payment to unlock full access for your organization',
                            status: 'current'
                        }
                    ]}
                />

                <div className={`${OnboardStyles['onboard-content']}`}>
                    <div className={`${OnboardStyles['container']}`}>

                        <header className={`${OnboardStyles['content-header']} text-center`}>
                            <h1 className='h2 text-dark mb-1'>Payment Information</h1>
                            <p>Securely complete your payment to active your subscription</p>
                        </header>

                        <div className={`${OnboardStyles['content-body']}`}>
                            <PlanSummaryCard />

                            <div className={`${OnboardStyles['payment-form-root']}`}>
                                <h2 className='text-dark h2 mb-3'>Provide The Payment Details</h2>

                                <div className={`${OnboardStyles['payment-form']}`}>
                                    <Formik
                                        initialValues={{
                                            cardNumber: '',
                                            expiryDate: '',
                                            cvv: '',
                                            cardholderName: '',
                                        }}
                                        validationSchema={PaymentValidationSchema}
                                        onSubmit={handlePaymentSubmit}
                                    >
                                        {({ values, errors, touched, setFieldValue, handleBlur }) => (
                                            <Form>
                                                <div className="row">
                                                    <FormInput
                                                        label="Card Number"
                                                        id="cardNumber"
                                                        name="cardNumber"
                                                        placeholder="Enter card number"
                                                        containerClassName="col-md-12"
                                                        value={values.cardNumber}
                                                        onChange={(e) => setFieldValue('cardNumber', PaymentUtils.formatCardNumber(e.target.value))}
                                                        onBlur={handleBlur}
                                                        error={touched.cardNumber && errors.cardNumber}
                                                        required
                                                    />

                                                    <FormInput
                                                        label="Expiry Date"
                                                        id="expiryDate"
                                                        name="expiryDate"
                                                        placeholder="MM/YY"
                                                        containerClassName="col-md-6"
                                                        value={values.expiryDate}
                                                        onChange={(e) => setFieldValue('expiryDate', PaymentUtils.formatExpiryDate(e.target.value))}
                                                        onBlur={handleBlur}
                                                        error={touched.expiryDate && errors.expiryDate}
                                                        required
                                                    />

                                                    <FormInput
                                                        label="CVV"
                                                        id="cvv"
                                                        name="cvv"
                                                        placeholder="***"
                                                        containerClassName="col-md-6"
                                                        value={values.cvv}
                                                        onChange={(e) => setFieldValue('cvv', PaymentUtils.formatCVV(e.target.value))}
                                                        onBlur={handleBlur}
                                                        error={touched.cvv && errors.cvv}
                                                        required
                                                    />

                                                    <FormInput
                                                        label="Cardholder Name"
                                                        id="cardholderName"
                                                        name="cardholderName"
                                                        placeholder="Enter cardholder name"
                                                        containerClassName="col-md-12 mb-0"
                                                        value={values.cardholderName}
                                                        onChange={(e) => setFieldValue('cardholderName', PaymentUtils.formatCardholderName(e.target.value))}
                                                        onBlur={handleBlur}
                                                        error={touched.cardholderName && errors.cardholderName}
                                                        required
                                                    />
                                                </div>

                                                <div className={`${OnboardStyles['submit-btn-wrapper']}`}>
                                                    <button type="submit" className={`btn btn-primary btn-grd2 w-100 fw-semibold`}>
                                                        Make Payment
                                                    </button>
                                                </div>
                                            </Form>
                                        )}
                                    </Formik>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <PaymentSuccessModal
                isOpen={showSuccessModal}
                onClose={() => setShowSuccessModal(false)}
            />
        </section>
    );
}

function PlanSummaryCard() {
    return (
        <div className={`${OnboardStyles['sub-plans-root']}`}>
            <article className={`${OnboardStyles['sub-plan-card']}`}>
                <div className={`${OnboardStyles['sub-plan-left-card']}`}>
                    <h2 className={`title-28 ${OnboardStyles['sub-title']}`}>For Companies With <br /> 5–50 Employees</h2>
                    <p className={`${OnboardStyles['price']}`}><span>$24.99</span> <small>/per month</small></p>
                    <Link href={"/payment"} className={`btn btn-primary ${OnboardStyles['btn-full']}`}>Subscribe Now</Link>
                </div>

                <div className={`${OnboardStyles['sub-plan-right-card']}`}>
                    <h3 className={`h5 ${OnboardStyles['sub-plan-fts-title']}`}>What’s Included</h3>
                    <ul className={`${OnboardStyles['sub-plan-fts-list']}`}>
                        <li><i className="icon-circle-check-new" /><span>Designed For Teams Of 5–50 Employees</span></li>
                        <li><i className="icon-circle-check-new" /><span>Advanced Mood Trend Analytics</span></li>
                        <li><i className="icon-circle-check-new" /><span>Historical Photo Storage</span></li>
                        <li><i className="icon-circle-check-new" /><span>Facial Recognition (1 Scan Per Day)</span></li>
                        <li><i className="icon-circle-check-new" /><span>Extended Reset Sessions (Up To 5 Minutes)</span></li>
                    </ul>
                </div>
            </article>
        </div>
    );
}

function PaymentSuccessModal({ isOpen, onClose }) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            showHeader={false}
            showFooter={false}
            className={`${OnboardStyles['payment-modal']} payment-modal`}
        >
            <div className={`${OnboardStyles['modal-success-root']}`}>
                <div className={`${OnboardStyles['success-icon-wrapper']}`}>
                    <i className="icon-check-big" />
                </div>
                <div className={`${OnboardStyles['transaction-id-pill']}`}>
                    Transaction ID: 546783092540
                </div>
                <div className="text-center">
                    <h3 className="h2 text-black mb-1">Payment Successful</h3>
                    <p className="mb-0">Your payment has been processed successfully. <br /> Your subscription is now active.</p>
                </div>
            </div>
            <footer className={`${OnboardStyles['success-modal-footer']}`}>
                <button type="button" className="btn btn-outline-secondary fw-semibold" onClick={onClose}>
                    Go To Dashboard
                </button>
                <button type="button" className="btn btn-secondary fw-semibold" onClick={onClose}>
                    Add Employee
                </button>
            </footer>
        </Modal>
    );
}