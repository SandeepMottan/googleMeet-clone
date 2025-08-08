import Header from "@/components/Layout/Header";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen">
      <Header />
      <div>
        {children}
      </div> 
    </div>
  );
};

export default Layout;
