'use client';

import Link from 'next/link';
import OnboardStyles from '../../../assets/css/onboard.module.css';
import OnboardSidebar from '../../../components/OnboardSidebar';

export default function Subscription() {
  return (
    <section className={`${OnboardStyles['onboard-section']}`} role="main" id="main-content" aria-label="Organization Information">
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
                            status: 'current'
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
              <h1 className='h2 text-dark mb-1'>Choose The Subscription Plan</h1>
              <p>Plan your convenient plan based on your team strength</p>
            </div>

            <div className={`${OnboardStyles['content-body']}`}>

              <div className={`${OnboardStyles['sub-plans-root']}`}>
                <div className={`${OnboardStyles['sub-plan-card']}`}>
                  <div className={`${OnboardStyles['sub-plan-left-card']}`}>
                    <h2 className={`title-28 ${OnboardStyles['sub-title']}`}>For Companies With <br /> 5–50 Employees</h2>
                    <p className={`${OnboardStyles['price']}`}><span>$24.99</span> <small>/per month</small></p>
                    <Link href={"/payment"} className={`btn btn-primary ${OnboardStyles['btn-full']}`}>Subscribe Now</Link>
                  </div>

                  <div className={`${OnboardStyles['sub-plan-right-card']}`}>
                    <h3 className={`h5 ${OnboardStyles['sub-plan-fts-title']}`}>What’s Included</h3>
                    <ul className={`${OnboardStyles['sub-plan-fts-list']}`}>
                      <li>
                        <i className="icon-circle-check-new"></i>
                        <span>Designed For Teams Of 5–50 Employees</span>
                      </li>
                      <li>
                        <i className="icon-circle-check-new"></i>
                        <span>Advanced Mood Trend Analytics</span>
                      </li>
                      <li>
                        <i className="icon-circle-check-new"></i>
                        <span>Historical Photo Storage</span>
                      </li>
                      <li>
                        <i className="icon-circle-check-new"></i>
                        <span>Facial Recognition (1 Scan Per Day)</span>
                      </li>
                      <li>
                        <i className="icon-circle-check-new"></i>
                        <span>Extended Reset Sessions (Up To 5 Minutes)</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className={`${OnboardStyles['sub-plan-card']}`}>
                  <div className={`${OnboardStyles['sub-plan-left-card']}`}>
                    <h2 className={`title-28 ${OnboardStyles['sub-title']}`}>For Companies With <br /> 51+ Employees</h2>
                    <p className={`${OnboardStyles['price']}`}>Custom Pricing</p>
                    <Link href={"/payment"} className={`btn btn-outline-primary ${OnboardStyles['btn-full']}`}>Custom Quote</Link>
                  </div>

                  <div className={`${OnboardStyles['sub-plan-right-card']}`}>
                    <h3 className={`h5 ${OnboardStyles['sub-plan-fts-title']}`}>What’s Included</h3>
                    <ul className={`${OnboardStyles['sub-plan-fts-list']}`}>
                      <li>
                        <i className="icon-circle-check-new"></i>
                        <span>Designed For Teams Of 5–50 Employees</span>
                      </li>
                      <li>
                        <i className="icon-circle-check-new"></i>
                        <span>Advanced Mood Trend Analytics</span>
                      </li>
                      <li>
                        <i className="icon-circle-check-new"></i>
                        <span>Historical Photo Storage</span>
                      </li>
                      <li>
                        <i className="icon-circle-check-new"></i>
                        <span>Facial Recognition (1 Scan Per Day)</span>
                      </li>
                      <li>
                        <i className="icon-circle-check-new"></i>
                        <span>Extended Reset Sessions (Up To 5 Minutes)</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}