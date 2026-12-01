import { INDICADORES, formatarValor } from "../src/dominio";

const semana1 = INDICADORES.map(item => ({
  ...item,
  categoria: item.situacao,
  descricao: `Valor: ${formatarValor(item.valor, item.unidade)}. Meta: ${formatarValor(item.meta, item.unidade)}.`,
  periodo: "Semana 1",
}));
const semana2 = [
  { id: 4, titulo: "Frequência média", valor: 92, meta: 90, unidade: "%", categoria: "adequado" },
  { id: 5, titulo: "Atividades entregues", valor: 86, meta: 90, unidade: "%", categoria: "atencao" },
  { id: 6, titulo: "Estudantes em acompanhamento", valor: 5, meta: 5, unidade: "estudantes", categoria: "adequado" },
].map(item => ({ ...item, periodo: "Semana 2", descricao: `Meta didática: ${item.meta} ${item.unidade}` }));
export const dados = [...semana1, ...semana2];
