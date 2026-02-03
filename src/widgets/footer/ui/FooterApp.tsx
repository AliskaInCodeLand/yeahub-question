import styles from './FooterApp.module.css';
import YeahubLigth from '../../../shared/assets/images/YeahubLigth.svg';
import Youtube from "../../../shared/assets/images/Youtube.svg";
import Github from '../../../shared/assets/images/Github.svg';
import Instagram from "../../../shared/assets/images/Instagram.svg";
import Telegram from "../../../shared/assets/images/Telegram.svg";
import FigmaLogo from "../../../shared/assets/images/FigmaLogo.svg";

export const FooterApp = () => {
    return (
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.extra}>
            <img src={YeahubLigth} alt="logo" />
            <p className={styles.extra_text}>
              Выбери, каким будет IT завтра, вместе с нами
            </p>
            <ul className={styles.extra_list}>
              <li>
                <img className={styles.link} src={Youtube} alt="Youtube" />
              </li>
              <li>
                <img className={styles.link} src={Github} alt="Github" />
              </li>
              <li>
                <img className={styles.link} src={Instagram} alt="Instagram" />
              </li>
              <li>
                <img className={styles.link} src={Telegram} alt="Telegram" />
              </li>
            </ul>
          </div>
          <p className={styles.footer_description}>
            YeaHub — это полностью открытый проект, призванный объединить и
            улучшить IT-сферу. Наш исходный код доступен для просмотра на
            GitHub. Дизайн проекта также открыт для ознакомления в Figma.
          </p>
          <hr />
          <div className={styles.company}>
            <div className={styles.info}>
              <p>© 2024 YeaHub</p>
              <p>Документы</p>
            </div>

            <div className={styles.links}>
              <img className={styles.link} src={FigmaLogo} alt="Figma-logo" />
              <img className={styles.link} src={Github} alt="" />
            </div>
          </div>
        </div>
      </footer>
    );
}