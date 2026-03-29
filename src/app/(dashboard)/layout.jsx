'use client';

import { usePathname } from 'next/navigation';
import Sidebar from "../../components/dashboard/Sidebar";
import PageHeader from "../../components/dashboard/PageHeader";
import GlobalStyles from "../../assets/css/dashboard/global.module.css";

export default function MainLayout({ children }) {
    const pathname = usePathname();

    const titleMap = {
        '/settings': 'Settings',
        '/employees-insight': 'Employees Insight',
        '/invite-employee': 'Invite Employee',
        '/subscription-plan': 'Subscription Plan',
        '/transactions-history': 'Transactions History',
    };

    const titleKey = Object.keys(titleMap).find(key => pathname.includes(key));
    const title = titleMap[titleKey] || 'Wellness Overview';

    return (
        <div className="page-wrapper">
            <Sidebar />
            <div className="main-content">
                <PageHeader title={title} />
                <main className={`${GlobalStyles['main-dv']}`} role="main">
                    <div className={`${GlobalStyles['main-inner-dv']}`}>
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
