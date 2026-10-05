import type { HTMLAttributes } from "react";

function TitleBlock(props: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h1
      {...props}
      className={`text-[20px] font-semibold leading-tight tracking-[-0.035em] sm:text-[23px] ${props.className ?? ""}`}
    />
  );
}

export default TitleBlock;
