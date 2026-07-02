const Footer = () => {
  const date = new Date().getFullYear();
  return <footer style={styles}>Copyright {date} &copy;</footer>;
};
const styles = {
  color: "var(--white-color)",
  fontSize: "21px",
  backgroundColor: "var(--primary-color)",
  display: "flex",
  justifyContent: "center",
  height: "50px",
  alignItems: "center",
};
export default Footer;
