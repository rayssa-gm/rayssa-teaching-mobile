import { createContext, useContext, useRef, useState, type ReactNode } from "react";
type Registro = { id: number; titulo: string; resumo: string };
type Campos = Omit<Registro, "id">;

const iniciais: Registro[] = [
  { id: 1, titulo: "Plantão de estudos", resumo: "Organizar encontros fictícios para revisão de conteúdos." },
  { id: 2, titulo: "Roda de acolhimento", resumo: "Reservar um espaço fictício para conversar sobre a rotina escolar." },
];

type Colecao = { registros: Registro[]; adicionar: (campos: Campos) => number };
const Contexto = createContext<Colecao | null>(null);

export function RegistrosProvider({ children }: { children: ReactNode }) {
  const [registros, setRegistros] = useState(iniciais);
  const proximoId = useRef(Math.max(0, ...iniciais.map(item => item.id)) + 1);

  function adicionar(campos: Campos) {
    const id = proximoId.current++;
    setRegistros(atuais => [...atuais, { ...campos, id }]);
    return id;
  }

  return <Contexto.Provider value={{ registros, adicionar }}>{children}</Contexto.Provider>;
}

export function useRegistros() {
  const colecao = useContext(Contexto);
  if (!colecao) throw new Error("Coleção indisponível fora do aplicativo.");
  return colecao;
}
