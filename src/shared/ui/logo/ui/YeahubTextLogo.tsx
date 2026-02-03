// YeahubTextLogo
type Props = {
  type: 'black' | 'white'
}

export const YeahubTextLogo = ({type}: Props) => {
    let path = "/logos/yeahub-logo-text.svg";

    if (type === 'white') {
        path = "/logos/yeahub-logo-text_White.svg";
    }

  return (
    <a href="/" aria-label="Перейти на главню страницу">
      <img src={path} alt="YeaHub" width="99" height="33" />
    </a>
  );
};
