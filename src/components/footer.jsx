function Footer() {
    const currentYear = new Date().getFullYear();
  return (
    <footer>
      <p>&copy; {currentYear} My App. All rights reserved.</p>
    </footer>
  );
}

export default Footer;