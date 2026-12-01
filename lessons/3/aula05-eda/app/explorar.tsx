import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import PainelAula07 from "../src/PainelAula07";
import { Voltar } from "../src/telas";
import { dados } from "../src/indicadores-explorar";

export default function Explorar() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Voltar destino="/" />
      <PainelAula07 dados={dados} trilha="eda" aoAbrir={id => router.push({
        pathname: "/indicadores/[id]", params: { id: String(id) },
      })} />
    </SafeAreaView>
  );
}
