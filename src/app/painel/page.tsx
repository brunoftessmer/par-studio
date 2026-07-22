import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Painel — PAR",
};

export default function PainelPage() {
  return (
    <div className="flex flex-1 items-center justify-center px-4">
      <p className="text-muted">O painel de gestão do estúdio ainda está em construção.</p>
    </div>
  );
}
