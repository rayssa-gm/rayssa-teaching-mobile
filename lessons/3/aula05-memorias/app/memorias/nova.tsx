import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { Text } from "react-native";
import { Botao, Campo, Pagina, Voltar } from "../../src/telas";
import { useRegistros } from "../../src/registros";
import type { CategoriaMemoria } from "../../src/dominio";

const categorias: CategoriaMemoria[] = ["Relato", "Lugar", "Celebração"];

export default function Formulario() {
  const router = useRouter();
  const { adicionar } = useRegistros();
  const [titulo, setTitulo] = useState("");
  const [resumo, setResumo] = useState("");
  const [erro, setErro] = useState("");
  const enviado = useRef(false);
  const [comunidade, setComunidade] = useState("");
  const [categoria, setCategoria] = useState<CategoriaMemoria>("Relato");

  function salvar() {
    if (enviado.current) return;
    if (titulo.trim().length < 3) return setErro("Escreva um título com pelo menos 3 caracteres.");
    if (resumo.trim().length < 10) return setErro("Escreva uma descrição com pelo menos 10 caracteres.");
    if (!comunidade.trim()) return setErro("Informe a comunidade fictícia.");
    enviado.current = true;
    const id = adicionar({ titulo: titulo.trim(), resumo: resumo.trim(), comunidade: comunidade.trim(), categoria });
    router.replace({ pathname: "/memorias/[id]", params: { id: String(id) } });
  }

  return (
    <Pagina titulo="Nova memória">
      <Voltar destino="/memorias" />
      <Campo rotulo="Título" value={titulo} onChangeText={setTitulo} />
      <Campo rotulo="Descrição" value={resumo} onChangeText={setResumo} multiline />
      <Campo rotulo="Comunidade fictícia" value={comunidade} onChangeText={setComunidade} />
      <Text>Categoria da memória</Text>
      {categorias.map(item => (
        <Botao key={item} titulo={item} selecionado={categoria === item} acao={() => setCategoria(item)} />
      ))}
      {erro !== "" && <Text accessibilityRole="alert" style={{ color: "#991B1B" }}>{erro}</Text>}
      <Botao titulo="Salvar memória" acao={salvar} />
    </Pagina>
  );
}
