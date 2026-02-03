type Props = {
  url: string;
  rotate?: number;
  w: string | number;
  h: string | number;
};

export const Icon = ({url, w, h, rotate}: Props) => {

  const rStyle = rotate ?? 0 
  return (
    <img
    src={String(url)}
    alt=""
    style={{ transform: `rotate(${rStyle}deg)` }}
    width={String(w)}
    height={String(h)}
    aria-hidden="true"
    />
  );
};
