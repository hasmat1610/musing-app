'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Dropdown } from 'react-bootstrap';
import GlobalStyles from '../../assets/css/dashboard/global.module.css';

const PageHeader = ({ title }) => {
    const pathname = usePathname();

    return (
        <div className={`${GlobalStyles['page-header']}`}>
            <div className={`${GlobalStyles['page-left-header']}`}>
                <h1 className="h2">{title}</h1>
            </div>
            <div className={`${GlobalStyles['page-right-header']}`}>
                <Dropdown className={GlobalStyles['user-dropdown']}>
                    <Dropdown.Toggle className={GlobalStyles['user-dropdown-toggle']}>
                        <div className={GlobalStyles['user-avatar-wrapper']}>
                            <Image
                                src="/images/profile-avtar.svg"
                                alt="User Profile"
                                width={40}
                                height={40}
                                className={GlobalStyles['user-avatar']}
                            />
                        </div>
                        <div className={GlobalStyles['user-info']}>
                            <span className={GlobalStyles['user-name']}>Jenny Wilson</span>
                            <span className={GlobalStyles['user-email']}>jennywilson123@gmail.com</span>
                        </div>
                        <i className={`icon-chevron-down ${GlobalStyles['dropdown-icon']}`}></i>
                    </Dropdown.Toggle>

                    <Dropdown.Menu className={`${GlobalStyles['user-dropdown-menu']} user-dropdown-menu`}>
                        <Dropdown.Item
                            href="/settings"
                            className={pathname === '/settings' ? 'active' : ''}
                        >
                            My Profile
                        </Dropdown.Item>
                        <Dropdown.Item
                            href="/settings/organization-information"
                            className={pathname === '/settings/organization-information' ? 'active' : ''}
                        >
                            Organization Information
                        </Dropdown.Item>
                        <Dropdown.Item
                            href="/settings/change-password"
                            className={pathname === '/settings/change-password' ? 'active' : ''}
                        >
                            Change Password
                        </Dropdown.Item>
                        <Dropdown.Divider />
                        <Dropdown.Item className="text-danger" href="/logout">Logout</Dropdown.Item>
                    </Dropdown.Menu>
                </Dropdown>
            </div>
        </div>
    );
};

export default PageHeader;
