import type { ReactNode } from "react";
import { FlowShell } from "@/components/layout/FlowShell";

export const ScanShell = ({
  children,
  centerContent = false,
}: {
  children: ReactNode;
  centerContent?: boolean;
}) => {
  return (
    <FlowShell
      title="အစားအစာကို စစ်ဆေးမယ်"
      backTo="/"
      backLabel="ပင်မစာမျက်နှာသို့ ပြန်သွားရန်"
      centerContent={centerContent}
    >
      {children}
    </FlowShell>
  );
};
