import { Link } from "expo-router";
import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CartaoIndicador } from "../components/CartaoIndicador";
import { INDICADORES } from "../src/dominio";

export default function Index() {
  const [somenteAtencao, setSomenteAtencao] = useState<boolean>(false);
  const indicadoresVisiveis = somenteAtencao
    ? INDICADORES.filter((indicador) => indicador.situacao === "atencao")
    : INDICADORES;

  function alternarFiltro(): void { setSomenteAtencao((valorAtual) => !valorAtual); }

  return (
    <SafeAreaView style={styles.tela}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        <Text style={styles.marca}>IFMA · PROTÓTIPO DIDÁTICO</Text>
        <Text accessibilityRole="header" style={styles.titulo}>Painel EDA</Text>
        <Text style={styles.introducao}>Indicadores simulados de permanência estudantil.</Text>
        <Text style={styles.aviso}>DADOS FICTÍCIOS E AGREGADOS · Não representam uma turma real.</Text>
        <Image source={require("../assets/images/painel-didatico.png")} style={styles.ilustracao} resizeMode="cover" accessible={false} />
        <View style={styles.menu}>
          <Link href="/acoes" style={styles.link}>Ações de apoio</Link>
          <Link href="/explorar" style={styles.link}>Explorar dados e filtros</Link>
        </View>

        <View style={styles.controles}>
          <Pressable
            onPress={alternarFiltro}
            accessibilityRole="button"
            accessibilityLabel={somenteAtencao ? "Mostrar todos os indicadores" : "Mostrar somente indicadores em atenção"}
            accessibilityState={{ selected: somenteAtencao }}
            style={({ pressed }) => [styles.botao, somenteAtencao && styles.botaoAtivo, pressed && styles.pressionado]}
          >
            <Text style={[styles.textoBotao, somenteAtencao && styles.textoBotaoAtivo]}>
              {somenteAtencao ? "Mostrar todos" : "Somente atenção"}
            </Text>
          </Pressable>
          <Text accessibilityLiveRegion="polite" style={styles.contagem}>{indicadoresVisiveis.length} exibidos</Text>
        </View>

        <View style={styles.lista}>
          {indicadoresVisiveis.map((indicador) => (
            <CartaoIndicador key={indicador.id} indicador={indicador} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  ilustracao: { width: "100%", height: 130, borderRadius: 12, marginTop: 16 },
  menu: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginTop: 12 },
  link: { minHeight: 48, padding: 12, color: "#166534", fontWeight: "700", textDecorationLine: "underline" },
  tela: { flex: 1, backgroundColor: "#F8FAFC" },
  conteudo: { padding: 20, paddingBottom: 36, width: "100%", maxWidth: 720, alignSelf: "center" },
  marca: { color: "#B91C1C", fontSize: 12, fontWeight: "700" },
  titulo: { color: "#166534", fontSize: 30, fontWeight: "800", marginTop: 6 },
  introducao: { color: "#334155", fontSize: 16, lineHeight: 23, marginTop: 8 },
  aviso: { color: "#64748B", fontSize: 12, lineHeight: 18, marginTop: 8 },
  controles: { alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: 12, marginTop: 20 },
  pressionado: { opacity: 0.7 },
  botao: { minHeight: 48, justifyContent: "center", backgroundColor: "#FFFFFF", borderColor: "#166534", borderRadius: 999, borderWidth: 2, paddingHorizontal: 16, paddingVertical: 10 },
  botaoAtivo: { backgroundColor: "#166534" },
  textoBotao: { color: "#166534", fontSize: 14, fontWeight: "700" },
  textoBotaoAtivo: { color: "#FFFFFF" },
  contagem: { color: "#64748B", fontSize: 14 },
  lista: { marginTop: 16 },
});
