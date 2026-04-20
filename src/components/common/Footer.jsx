import React from 'react';

const Footer = () => {
  return (
    <footer style={{ padding: '2rem 0', textAlign: 'center', borderTop: '1px solid var(--glass-border)', marginTop: 'auto', backgroundColor: 'var(--bg-secondary)' }}>
      <p style={{ color: 'var(--text-muted)' }}>&copy; {new Date().getFullYear()} E-Shop Explorer. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
