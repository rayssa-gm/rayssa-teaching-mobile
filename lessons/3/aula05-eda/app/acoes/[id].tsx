import { useLocalSearchParams } from "expo-router";
import { Text } from "react-native";
import { Pagina, Voltar } from "../../src/telas";
import { useRegistros } from "../../src/registros";

export default function Detalhe() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { registros } = useRegistros();
  const item = registros.find(registro => String(registro.id) === id);

  return (
    <Pagina titulo={item?.titulo ?? "Registro não encontrado"}>
      <Voltar destino="/acoes" />
      <Text>{item?.resumo ?? "Volte à lista e escolha outro registro."}</Text>
    </Pagina>
  );
}
