import { Header } from "antd/es/layout/layout";
import { MenuOutlined } from "@ant-design/icons";
import styles from "./HeaderApp.module.css";
import { YeahubLogo } from "@/shared/ui/logo/ui/YeahubLogo";
import { YeahubTextLogo } from "@/shared/ui/logo/ui/YeahubTextLogo";
import { Button } from "@/shared/ui/button";
import { useIsTablet, useIsDesktop } from "@/shared/lib/breakpoints";
import { Container } from "@/shared/ui/container/ui/Container";
import { Icon } from "@/shared/ui/icons/ui/Icon";

export const HeaderApp = () => {
  const isTablet = useIsTablet();
  const isDesktop = useIsDesktop();

  return (
    <Header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1,
        width: "100%",
        display: "flex",
        alignItems: "center",
        color: "#000",
        height: 64,
        paddingInline: 0,
        lineHeight: "64px",
        backgroundColor: "#fff",
      }}
    >
      <Container position="space-between">
        <div style={{ display: "flex", gap: 20 }}>
          <div className={styles.logoContainer}>
            <YeahubLogo />
            {isTablet && <YeahubTextLogo type="black" />}
          </div>

          {isDesktop && (
            <div className={styles.desktopMenu}>
              <a href="#" className={styles.navLink}>
                База вопросов
              </a>
              <a href="#" className={styles.navLink}>
                Тренажер
              </a>
            </div>
          )}

          {/* Планшетное меню — только на 768–1439px */}
          {!isDesktop && (
            <div className={styles.tabletMenu}>
              <div className={styles.selectWrapper}>
                <select id='navigation' className={styles.select}>
                  <option>Подготовка</option>
                  <option>База вопросов</option>
                  <option>Тренажёр</option>
                </select>
                <span className={styles.arrow}>
                  <Icon url="/icons/ArrowDown.svg" w="24" h="24" />
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Кнопки — только на ≥1440px */}
        {isDesktop && (
          <div className={styles.authButtons}>
            <Button className={"secondary"}>Вход</Button>
            <Button className={"primary"}>Регистрация</Button>
          </div>
        )}

        {/* Бургер-меню — только на ≤767px */}
        {!isDesktop && (
          <div className={styles.burgerMenu}>
            <MenuOutlined />
          </div>
        )}
      </Container>
    </Header>
  );
};