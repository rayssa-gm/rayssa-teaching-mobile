import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { Text } from "react-native";
import { Botao, Campo, Pagina, Voltar } from "../../src/telas";
import { useRegistros } from "../../src/registros";

export default function Formulario() {
  const router = useRouter();
  const { adicionar } = useRegistros();
  const [titulo, setTitulo] = useState("");
  const [resumo, setResumo] = useState("");
  const [erro, setErro] = useState("");
  const enviado = useRef(false);


  function salvar() {
    if (enviado.current) return;
    if (titulo.trim().length < 3) return setErro("Escreva um título com pelo menos 3 caracteres.");
    if (resumo.trim().length < 10) return setErro("Escreva uma descrição com pelo menos 10 caracteres.");
    enviado.current = true;
    const id = adicionar({ titulo: titulo.trim(), resumo: resumo.trim() });
    router.replace({ pathname: "/acoes/[id]", params: { id: String(id) } });
  }

  return (
    <Pagina titulo="Nova ação">
      <Voltar destino="/acoes" />
      <Campo rotulo="Título" value={titulo} onChangeText={setTitulo} />
      <Campo rotulo="Descrição" value={resumo} onChangeText={setResumo} multiline />
      {erro !== "" && <Text accessibilityRole="alert" style={{ color: "#991B1B" }}>{erro}</Text>}
      <Botao titulo="Salvar ação" acao={salvar} />
    </Pagina>
  );
}
