type DividerProps = {
  decorative?: boolean;
};

export function Divider({ decorative = true }: DividerProps) {
  return <hr className="divider" aria-hidden={decorative} />;
}

