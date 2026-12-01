import { useRouter } from "expo-router";
import { Botao, Pagina, Voltar } from "../../src/telas";
import { useRegistros } from "../../src/registros";

export default function Lista() {
  const router = useRouter();
  const { registros } = useRegistros();

  return (
    <Pagina titulo="Lista de memórias">
      <Voltar destino="/" />
      <Botao titulo="Nova memória" acao={() => router.push("/memorias/nova")} />
      {registros.map(item => (
        <Botao key={item.id} titulo={item.titulo} acao={() => router.push({
          pathname: "/memorias/[id]", params: { id: String(item.id) },
        })} />
      ))}
    </Pagina>
  );
}
