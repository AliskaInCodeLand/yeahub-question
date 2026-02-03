import { Outlet } from "react-router-dom";
import { Layout } from "antd";
import { Footer} from "antd/es/layout/layout";
import { HeaderApp } from "@/widgets/header/ui/HeaderApp";
import { Container } from "@/shared/ui/container/ui/Container";
import { FooterApp } from "@/widgets/footer/ui/FooterApp";

const layoutStyle = {
  overflow: "hidden",
  width: "100%",
  maxWidth: "100%",
};

const contentStyle: React.CSSProperties = {
  minHeight: "calc(100vh - 150px)",
  lineHeight: "120px",
  color: "#000",
  backgroundColor: "#F8F8F8",
};

const footerStyle: React.CSSProperties = {
  textAlign: "center",
  color: "#fff",
  backgroundColor: "#18003E",
  borderRadius: "20px 20px 0 0",
};

export const AppLayout = () => {
    return (
      <Layout style={layoutStyle}>
        <HeaderApp />
        <div style={contentStyle}>
          <Container>
            <Outlet />
          </Container>
        </div>
        <Footer style={footerStyle}>
          <FooterApp/>
        </Footer>
      </Layout>
    );
}