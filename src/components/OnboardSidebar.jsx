import Link from 'next/link';
import Image from 'next/image';
import OnboardStyles from '../assets/css/onboard.module.css';
import logo from '../assets/images/logo.svg';

const OnboardSidebar = ({ steps }) => {
  return (
    <div className={`${OnboardStyles['onboard-sidebar']}`}>
      <div className={`${OnboardStyles['logo-div']}`}>
        <Link className={`${OnboardStyles['logo-link']}`} href="/" aria-label="Go to homepage">
          <Image className={`${OnboardStyles['logo']}`} src={logo} alt="Musing App logo" width={100} height={100} priority />
        </Link>
      </div>

      <div className={`${OnboardStyles['onboard-steps-list']}`}>
        {steps.map((step, index) => {
          const statusClass = step.status === 'completed' ? OnboardStyles['completed'] : step.status === 'current' ? OnboardStyles['current'] : '';

          return (
            <div key={index} className={`${OnboardStyles['onboard-step']} ${statusClass}`}>
              <div className={`${OnboardStyles['onboard-step-icon']}`}>
                <i className={`${OnboardStyles['check-icon']} icon-tabler-check`}>
                  <span className="path1"></span>
                  <span className="path2"></span>
                  <span className="path3"></span>
                  <span className="path4"></span>
                  <span className="path5"></span>
                  <span className="path6"></span>
                </i>
                <i className={`${OnboardStyles['check-fill-icon']} icon-tabler-check-fill`}>
                  <span className="path1"></span>
                  <span className="path2"></span>
                </i>
              </div>
              <div className={`${OnboardStyles['onboard-step-content']}`}>
                <div className={`${OnboardStyles['step-title']}`}>{step.title}</div>
                <p className={`${OnboardStyles['step-description']}`}>{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OnboardSidebar;
