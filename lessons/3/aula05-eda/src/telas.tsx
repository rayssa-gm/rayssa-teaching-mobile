import { useRouter, type Href } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, type TextInputProps, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { ReactNode } from "react";

export function Pagina({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <SafeAreaView style={estilos.area}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={estilos.pagina}>
        <Text accessibilityRole="header" style={estilos.titulo}>{titulo}</Text>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function Botao({ titulo, acao, selecionado }: { titulo: string; acao: () => void; selecionado?: boolean }) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected: selecionado }}
      onPress={acao} style={({ pressed }) => [estilos.botao, pressed && estilos.pressionado]}>
      <Text style={estilos.rotulo}>{selecionado ? "✓ " : ""}{titulo}</Text>
    </Pressable>
  );
}

export function Voltar({ destino }: { destino: Href }) {
  const router = useRouter();
  return <Botao titulo="Voltar" acao={() => router.canGoBack() ? router.back() : router.replace(destino)} />;
}

export function Campo({ rotulo, ...props }: TextInputProps & { rotulo: string }) {
  return <>
    <Text style={estilos.rotulo}>{rotulo}</Text>
    <TextInput {...props} accessibilityLabel={rotulo} style={estilos.campo} />
  </>;
}

const estilos = StyleSheet.create({
  area: { flex: 1, backgroundColor: "#F8FAFC" },
  pagina: { width: "100%", maxWidth: 720, alignSelf: "center", gap: 14, padding: 20 },
  titulo: { fontSize: 25, fontWeight: "800", color: "#166534" },
  botao: { minHeight: 48, justifyContent: "center", backgroundColor: "#DCFCE7", borderRadius: 8, padding: 12 },
  pressionado: { opacity: 0.65 },
  rotulo: { color: "#14532D", fontWeight: "700" },
  campo: { color: "#0F172A", backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#64748B", borderRadius: 8, padding: 12, minHeight: 48 },
});
