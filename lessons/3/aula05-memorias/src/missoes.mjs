// Edite estas QUATRO funções. Preserve assinaturas e contratos de MISSOES.md.
// O avaliador e o aplicativo importam este mesmo arquivo.
/**
 * M1 · Estado da tela — até 2 pontos.
 * @param {import('./tipos').Status} status
 * @param {readonly import('./tipos').Registro[]} base
 * @param {readonly import('./tipos').Registro[]} visiveis
 * @returns {import('./tipos').Tela}
 */
export function classificarTela(status, base, visiveis) {
  if (status === 'carregando' || status === 'erro') return status;
  if (base.length === 0) return 'vazia';
  return visiveis.length === 0 ? 'semResultado' : 'conteudo';
}

/**
 * M2 · Busca e filtros — até 3 pontos. Nunca altere a coleção recebida.
 * @param {readonly import('./tipos').Registro[]} registros
 * @param {string} busca
 * @param {string} categoria
 * @param {string} periodo
 * @returns {import('./tipos').Registro[]}
 */
export function filtrar(registros, busca, categoria = 'Todas', periodo = 'Todos') {
  const termo = busca.trim().toLowerCase();
  return registros.filter(item =>
    item.titulo.trim().toLowerCase().includes(termo) &&
    (categoria === 'Todas' || item.categoria === categoria) &&
    (periodo === 'Todos' || item.periodo === periodo)
  );
}

/**
 * M3 · Lista com identidade — até 2 pontos.
 * @param {readonly import('./tipos').Registro[]} visiveis
 * @returns {import('./tipos').Linha[]}
 */
export function prepararLista(visiveis) {
  return visiveis.map(item => ({ key: String(item.id), item }));
}

/**
 * M4 · Resumo visual — até 3 pontos.
 * @param {readonly import('./tipos').Registro[]} visiveis
 * @param {import('./tipos').Trilha} trilha
 * @returns {import('./tipos').Resumo}
 */
export function resumir(visiveis, trilha) {
  const total = visiveis.length;
  if (trilha === 'eda') {
    const barras = visiveis.flatMap(item => {
      const { valor } = item;
      if (item.unidade !== '%' || typeof valor !== 'number' ||
          !Number.isFinite(valor) || valor < 0 || valor > 100) return [];
      const nome = `${item.titulo} · ${item.periodo || 'sem período'}`;
      return [{ nome, valor, unidade: '%', largura: valor, texto: `${nome}: ${valor}%` }];
    });
    const segundo = visiveis.filter(item => item.categoria === 'atencao').length;
    return { total, segundo, barras };
  }

  const contagens = new Map();
  for (const { categoria } of visiveis) {
    contagens.set(categoria, (contagens.get(categoria) ?? 0) + 1);
  }
  const maior = Math.max(1, ...contagens.values());
  const barras = Array.from(contagens, ([nome, valor]) => ({
    nome,
    valor,
    unidade: 'memórias',
    largura: (valor / maior) * 100,
    texto: `${nome}: ${valor} memórias`,
  }));
  return { total, segundo: contagens.size, barras };
}
