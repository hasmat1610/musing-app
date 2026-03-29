'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import GlobalStyles from '../../../assets/css/dashboard/global.module.css';

const SETTINGS_TABS = [
    { label: 'My Profile', href: '/settings' },
    { label: 'Organization Information', href: '/settings/organization-information' },
    { label: 'Change Password', href: '/settings/change-password' },
];

export default function SettingsLayout({ children }) {
    const pathname = usePathname();

    return (
        <div className={`${GlobalStyles['page-body']}`}>
            <div className={`${GlobalStyles['page-card']}`}>
                <nav className={`${GlobalStyles['settings-tabs']}`}>
                    {SETTINGS_TABS.map((tab) => (
                        <Link
                            key={tab.href}
                            href={tab.href}
                            className={`${GlobalStyles['settings-tab-link']} ${pathname === tab.href ? GlobalStyles['active'] : ''}`}
                        >
                            {tab.label}
                        </Link>
                    ))}
                </nav>

                <div className={`${GlobalStyles['settings-content']}`}>
                    {children}
                </div>
            </div>
        </div>
    );
}
