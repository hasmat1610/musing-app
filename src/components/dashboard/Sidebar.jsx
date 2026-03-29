'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image';
import logo from '../../assets/images/musing-logo.svg';
import styles from '../../assets/css/dashboard/sidebar.module.css'

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    document.body.classList.toggle('sidebar-open', isOpen);
    return () => document.body.classList.remove('sidebar-open');
  }, [isOpen]);

  const toggleSidebar = (open) => setIsOpen(open);

  const menuItems = [
    {
      items: [
        { icon: <i className='icon-nav-dashboard'></i>, label: 'Wellness Overview', href: '/' },
        { icon: <i className='icon-nav-user'></i>, label: 'Employees Insight', href: '/' },
        { icon: <i className='icon-nav-add'></i>, label: 'Invite Employee', href: '/' },
        { icon: <i className='icon-nav-subscription'></i>, label: 'Subscription Plan', href: '/' },
        { icon: <i className='icon-invoice'></i>, label: 'Transactions History', href: '/' },
        { icon: <i className='icon-setting'></i>, label: 'Settings', href: '/settings' },
      ]
    }
  ]

  const logoutItem = {
    icon: <i className='icon-logout'></i>,
    label: 'Log Out',
    href: '/'
  }

  return (
    <>
      <header className={styles['mobile-header-div']}>
        <div className={styles['logo-div']}>
          <Link className={styles['logo_link']} href="/">
            <Image
              className={styles['logo']}
              src={logo}
              alt="musing"
              width={159}
              height={60}
              priority
            />
          </Link>
        </div>
        <div className={styles['menu-btn-div']} onClick={() => toggleSidebar(true)}>
          <button
            onClick={() => toggleSidebar(true)}
            className={`${isOpen ? styles['menu-active'] : ''}`}
            aria-label="Open menu"
          >
            <i className="icon-menu" />
          </button>
        </div>
      </header>

      <div className={`${styles['sidebar-overlay']} ${isOpen ? styles['overlay-open'] : ''}`} onClick={() => toggleSidebar(false)}></div>
      <aside className={`sidebar ${styles["sidebar"]} ${isOpen ? `${styles['sidebar-open']}` : ''}`}>
        <div className={styles['sidebar-inner']}>

          <div className={styles['sidebar-top']}>
            <div className={styles['logo-div']}>
              <Link className={styles['logo_link']} href="/">
                <Image
                  className={styles['logo']}
                  src={logo}
                  alt="musing"
                  width={159}
                  height={60}
                  priority
                />
              </Link>
            </div>
          </div>

          <nav className={styles['nav-div']}>
            <button className={styles['close-dv']} onClick={() => toggleSidebar(false)}>
              <i className="icon-cross" />
            </button>
            {menuItems.map((section, sectionIndex) => (
              <div key={sectionIndex} className={styles['nav-row']}>
                {section.items.map((item, itemIndex) => {
                  const isActive = pathname.startsWith(item.href) && item.href !== '/';
                  return (
                    <div key={itemIndex} className={styles['nav-item']}>
                      <Link
                        href={item.href}
                        className={`${styles['nav-link']} ${isActive ? styles['active'] : ''}`}
                        onClick={() => toggleSidebar(false)}
                      >
                        {item.icon}
                        <span>{item.label}</span>
                      </Link>
                    </div>
                  );
                })}
              </div>
            ))}

            <div className={styles['nav-row']}>
              <div className={`${styles['nav-item']} ${styles['logout-section']}`}>
                <Link
                  href={logoutItem.href}
                  className={styles['logout-link']}
                  onClick={() => toggleSidebar(false)}
                >
                  {logoutItem.icon}
                  <span>{logoutItem.label}</span>
                </Link>
              </div>
            </div>
          </nav>


        </div>
      </aside>
    </>
  )
}

export default Sidebar