import { useRouter } from "expo-router";
import { Botao, Pagina, Voltar } from "../../src/telas";
import { useRegistros } from "../../src/registros";

export default function Lista() {
  const router = useRouter();
  const { registros } = useRegistros();

  return (
    <Pagina titulo="Ações de apoio">
      <Voltar destino="/" />
      <Botao titulo="Nova ação" acao={() => router.push("/acoes/nova")} />
      {registros.map(item => (
        <Botao key={item.id} titulo={item.titulo} acao={() => router.push({
          pathname: "/acoes/[id]", params: { id: String(item.id) },
        })} />
      ))}
    </Pagina>
  );
}
