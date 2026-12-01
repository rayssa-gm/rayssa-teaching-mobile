import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import PainelAula07 from "../src/PainelAula07";
import { Voltar } from "../src/telas";
import { useRegistros } from "../src/registros";

export default function Explorar() {
  const router = useRouter();
  const { registros } = useRegistros();
  const dados = registros.map(item => ({ ...item, descricao: item.resumo }));

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Voltar destino="/" />
      <PainelAula07 dados={dados} trilha="memorias" aoAbrir={id => router.push({
        pathname: "/memorias/[id]", params: { id: String(id) },
      })} />
    </SafeAreaView>
  );
}
