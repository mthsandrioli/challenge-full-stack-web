import {
  Container,
  Sidebar,
  SidebarHeader,
  SidebarTitle,
  SidebarNav,
  SidebarNavTitle,
  SidebarNavItem,
  SidebarNavLink,
  MainContent,
} from './Layout.styles';

export default function Layout({ children }) {
  return (
    <Container>
      <Sidebar>
        <SidebarHeader>
          <SidebarTitle>+A Educação</SidebarTitle>
        </SidebarHeader>
        <SidebarNav>
          <SidebarNavTitle>Módulo Acadêmico</SidebarNavTitle>
          <ul>
            <SidebarNavItem>
              <SidebarNavLink to="/">
                Alunos
              </SidebarNavLink>
            </SidebarNavItem>
          </ul>
        </SidebarNav>
      </Sidebar>

      <MainContent>
        {children}
      </MainContent>
    </Container>
  );
}