import { useLocalSearchParams } from "expo-router";
import { Text } from "react-native";
import { dados } from "../../src/indicadores-explorar";
import { Pagina, Voltar } from "../../src/telas";

export default function DetalheIndicador() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = dados.find(registro => String(registro.id) === id);

  return (
    <Pagina titulo={item?.titulo ?? "Indicador não encontrado"}>
      <Voltar destino="/explorar" />
      {item
        ? <Text>{item.periodo} · {item.valor} {item.unidade}{"\n"}{item.descricao}</Text>
        : <Text>Volte à lista e escolha outro indicador.</Text>}
    </Pagina>
  );
}
