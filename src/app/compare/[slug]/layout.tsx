import type { ReactNode } from "react";

type Props = { children: ReactNode };

export default function ComparisonLayout({ children }: Props) {
  return (
    <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[780px] py-10 md:py-14">
        {children}
      </div>
    </div>
  );
}
