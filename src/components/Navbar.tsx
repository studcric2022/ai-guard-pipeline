import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Stack,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useMediaQuery,
  useTheme,
  Box
} from '@mui/material';
import { styled } from '@mui/material/styles';
import SecurityIcon from '@mui/icons-material/Security';
import GitHubIcon from '@mui/icons-material/GitHub';
import DashboardIcon from '@mui/icons-material/Dashboard';
import FolderIcon from '@mui/icons-material/Folder';
import DescriptionIcon from '@mui/icons-material/Description';
import SettingsIcon from '@mui/icons-material/Settings';
import MenuIcon from '@mui/icons-material/Menu';
import LogoutIcon from '@mui/icons-material/Logout';
import { mockStore } from '@/mockData';
import { useNavigate } from 'react-router-dom';

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: '#021B23',
  backdropFilter: 'blur(20px)',
  borderBottom: '1px solid rgba(10, 182, 188, 0.2)',
  boxShadow: '0 4px 20px rgba(10, 182, 188, 0.1)',
  position: 'sticky',
  top: 0,
  zIndex: theme.zIndex.appBar
}));

const NavButton = styled(Button)(({ theme }) => ({
  color: '#F6F6F6',
  textTransform: 'none',
  padding: '8px 16px',
  borderRadius: '8px',
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: 'rgba(10, 182, 188, 0.1)',
    color: '#0AB6BC'
  }
}));

const GitHubSignInButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(45deg, #0AB6BC, #045C43)`,
  color: 'white',
  textTransform: 'none',
  padding: '8px 20px',
  borderRadius: '20px',
  border: '1px solid rgba(10, 182, 188, 0.3)',
        '&:hover': {
        background: `linear-gradient(45deg, #0AB6BC, #045C43)`,
    boxShadow: '0 4px 15px rgba(10, 182, 188, 0.3)'
  }
}));

const StyledDrawer = styled(Drawer)(({ theme }) => ({
  '& .MuiDrawer-paper': {
    backgroundColor: 'rgba(2, 27, 35, 0.98)',
    borderRight: '1px solid rgba(10, 182, 188, 0.2)',
    backdropFilter: 'blur(20px)',
    width: 250
  }
}));

interface NavigationBarProps {
  currentPage?: 'dashboard' | 'repositories' | 'logs' | 'settings';
  onPageChange?: (page: string) => void;
  isAuthenticated?: boolean;
  onSignIn?: () => void;
  onSignOut?: () => void;
}

const Navbar: React.FC<NavigationBarProps> = ({
  currentPage = 'dashboard',
  onPageChange,
  isAuthenticated = false,
  onSignIn,
  onSignOut
}) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };
  const handleGitHubLogin = () => {
    if (onSignIn) {
      onSignIn();
      // Redirect to dashboard after successful sign-in
      navigate('/dashboard');
    } else {
      // Fallback for when onSignIn is not provided
      console.log("Redirecting to GitHub OAuth...");
      alert("GitHub OAuth integration would be implemented here with backend support");
    }
  };

  const handleSignOut = () => {
    handleProfileMenuClose();
    onSignOut?.();
    navigate('/');
  };

  const navigationItems = [
    { key: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
    { key: 'repositories', label: 'Repositories', icon: <FolderIcon /> },
    { key: 'logs', label: 'CI/CD Logs', icon: <DescriptionIcon /> },
    { key: 'settings', label: 'Settings', icon: <SettingsIcon /> }
  ];

  const renderDesktopNav = () => (
    <Stack direction="row" spacing={2} alignItems="center">
      {isAuthenticated && navigationItems.map((item) => (
        <NavButton
          key={item.key}
          startIcon={item.icon}
          onClick={() => onPageChange?.(item.key)}
          sx={{
            backgroundColor: currentPage === item.key ? 'rgba(10, 182, 188, 0.15)' : 'transparent',
            color: currentPage === item.key ? theme.palette.primary.main : '#F6F6F6'
          }}
        >
          {item.label}
        </NavButton>
      ))}
    </Stack>
  );

  const renderMobileNav = () => (
    <StyledDrawer
      anchor="left"
      open={mobileMenuOpen}
      onClose={() => setMobileMenuOpen(false)}
    >
      <Box sx={{ p: 2, borderBottom: '1px solid rgba(10, 182, 188, 0.2)' }}>
        <Stack direction="row" alignItems="center" spacing={2}>
          <SecurityIcon sx={{ color: '#0AB6BC', fontSize: '2rem' }} />
          <Typography variant="h6" sx={{ color: '#F6F6F6', fontWeight: 600 }}>
            AI Security
          </Typography>
        </Stack>
      </Box>
      <List>
        {isAuthenticated && navigationItems.map((item) => (
          <ListItem
            key={item.key}
            onClick={() => {
              onPageChange?.(item.key);
              setMobileMenuOpen(false);
            }}
            sx={{
              backgroundColor: currentPage === item.key ? 'rgba(10, 182, 188, 0.15)' : 'transparent',
              '&:hover': {
                backgroundColor: 'rgba(10, 182, 188, 0.1)'
              }
            }}
          >
            <ListItemIcon sx={{ color: currentPage === item.key ? '#0AB6BC' : '#B0BEC5' }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText 
              primary={item.label} 
              sx={{ 
                color: currentPage === item.key ? '#0AB6BC' : '#F6F6F6' 
              }} 
            />
          </ListItem>
        ))}
      </List>
    </StyledDrawer>
  );

  return (
    <>
      <StyledAppBar position="sticky">
        <Toolbar>
          {isMobile && (
            <IconButton
              edge="start"
              color="inherit"
              onClick={() => setMobileMenuOpen(true)}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          )}

          {/* Logo */}
          <Stack direction="row" alignItems="center" spacing={2} sx={{ flexGrow: isMobile ? 1 : 0, minWidth: 0 }}>
            <SecurityIcon sx={{ color: '#0AB6BC', fontSize: { xs: '1.5rem', sm: '2rem' } }} />
            <Typography 
              variant="h6" 
              sx={{ 
                color: '#F6F6F6', 
                fontWeight: 600,
                fontSize: { xs: '1rem', sm: '1.25rem' },
                display: { xs: 'none', sm: 'block' },
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}
            >
              AI Security for CI/CD
            </Typography>
          </Stack>

          {/* Desktop Navigation */}
          {!isMobile && (
            <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center', px: 2 }}>
              {renderDesktopNav()}
            </Box>
          )}

          {/* Auth Section */}
          <Stack direction="row" alignItems="center" spacing={1} sx={{ flexShrink: 0 }}>
            {isAuthenticated ? (
              <>
                <Avatar
                  src={mockStore.user.avatar}
                  alt={mockStore.user.username}
                  sx={{ 
                    width: 32, 
                    height: 32, 
                    cursor: 'pointer',
                    border: '2px solid rgba(10, 182, 188, 0.3)'
                  }}
                  onClick={handleProfileMenuOpen}
                />
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleProfileMenuClose}
                  PaperProps={{
                    sx: {
                      backgroundColor: 'rgba(2, 27, 35, 0.95)',
                      backdropFilter: 'blur(20px)',
                      border: '1px solid rgba(10, 182, 188, 0.2)',
                      mt: 1
                    }
                  }}
                >
                  <MenuItem onClick={handleProfileMenuClose} sx={{ color: '#F6F6F6' }}>
                    <Avatar sx={{ width: 24, height: 24, mr: 2 }} src={mockStore.user.avatar} />
                    {mockStore.user.username}
                  </MenuItem>
                  <MenuItem onClick={handleSignOut} sx={{ color: '#F6F6F6' }}>
                    <LogoutIcon sx={{ mr: 2 }} />
                    Sign Out
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <GitHubSignInButton
                startIcon={<GitHubIcon />}
                onClick={handleGitHubLogin}
              >
                Sign in with GitHub
              </GitHubSignInButton>
            )}
          </Stack>
        </Toolbar>
      </StyledAppBar>

      {/* Mobile Navigation Drawer */}
      {isMobile && renderMobileNav()}
    </>
  );
};

export default Navbar;