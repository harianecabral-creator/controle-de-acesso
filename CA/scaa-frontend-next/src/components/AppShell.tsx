'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  CAvatar,
  CBadge,
  CContainer,
  CDropdown,
  CDropdownDivider,
  CDropdownItem,
  CDropdownMenu,
  CDropdownToggle,
  CFooter,
  CHeader,
  CHeaderBrand,
  CHeaderNav,
  CNavGroup,
  CNavItem,
  CNavTitle,
  CSidebar,
  CSidebarBrand,
  CSidebarFooter,
  CSidebarHeader,
  CSidebarNav,
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilBell, cilLockLocked, cilShieldAlt, cilUser } from '@coreui/icons';
import { navGroups } from '@/lib/nav';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  }

  return (
    <div className="d-flex" style={{ minHeight: '100vh' }}>
      <CSidebar className="scaa-sidebar border-end" colorScheme="dark" unfoldable={false}>
        <CSidebarHeader className="border-bottom d-flex align-items-center justify-content-center py-3">
          <CSidebarBrand as={Link} href="/app/dashboard">
            <Image
              src="/img/brand/logo1.png"
              alt="Power Solution"
              width={160}
              height={90}
              style={{ height: 'auto', width: '100%', maxWidth: 140 }}
              priority
            />
          </CSidebarBrand>
        </CSidebarHeader>
        <CSidebarNav>
          <CNavItem active={pathname === '/app/dashboard'}>
            <Link href="/app/dashboard" className="nav-link">
              Dashboard
            </Link>
          </CNavItem>
          {navGroups.map((group) => (
            <div key={group.title}>
              <CNavTitle>{group.title}</CNavTitle>
              {group.items.map((item) =>
                item.children ? (
                  <CNavGroup
                    key={item.href}
                    toggler={item.label}
                    visible={item.children.some((c) => pathname.startsWith(c.href))}
                  >
                    {item.children.map((child) => (
                      <CNavItem key={child.href} active={pathname.startsWith(child.href)}>
                        <Link href={child.href} className="nav-link">
                          {child.label}
                        </Link>
                      </CNavItem>
                    ))}
                  </CNavGroup>
                ) : (
                  <CNavItem key={item.href} active={pathname.startsWith(item.href)}>
                    <Link href={item.href} className="nav-link">
                      {item.label}
                    </Link>
                  </CNavItem>
                ),
              )}
            </div>
          ))}
        </CSidebarNav>
        <CSidebarFooter className="border-top small text-center text-white-50 py-2">
          SCAA Admin
        </CSidebarFooter>
      </CSidebar>

      <div className="flex-grow-1 d-flex flex-column">
        <CHeader className="scaa-header mb-0">
          <CContainer fluid className="justify-content-between">
            <CHeaderBrand className="fw-semibold">SCAA Admin</CHeaderBrand>
            <CHeaderNav className="ms-auto align-items-center">
              <CNavItem className="d-none d-md-flex align-items-center me-3">
                <CIcon icon={cilBell} size="lg" className="text-body-secondary" />
                <CBadge color="danger" shape="rounded-pill" className="ms-1">
                  0
                </CBadge>
              </CNavItem>
              <CDropdown variant="nav-item" placement="bottom-end">
                <CDropdownToggle caret={false} className="py-0">
                  <CAvatar src="/img/avatars/6.jpg" size="md" />
                </CDropdownToggle>
                <CDropdownMenu>
                  <CDropdownItem>
                    <CIcon icon={cilUser} className="me-2" /> Perfil
                  </CDropdownItem>
                  <CDropdownItem>
                    <CIcon icon={cilShieldAlt} className="me-2" /> Bloquear Conta
                  </CDropdownItem>
                  <CDropdownDivider />
                  <CDropdownItem role="button" onClick={handleLogout}>
                    <CIcon icon={cilLockLocked} className="me-2" /> Terminar sessão
                  </CDropdownItem>
                </CDropdownMenu>
              </CDropdown>
            </CHeaderNav>
          </CContainer>
        </CHeader>

        <CContainer fluid className="py-4 flex-grow-1">
          {children}
        </CContainer>

        <CFooter className="scaa-footer justify-content-between">
          <span>SCAA Admin &copy; {new Date().getFullYear()}</span>
          <span>
            Desenvolvido por{' '}
            <a target="_blank" rel="noreferrer" href="https://powersolutioncv.com">
              Power Solution
            </a>
          </span>
        </CFooter>
      </div>
    </div>
  );
}
