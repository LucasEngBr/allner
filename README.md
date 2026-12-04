# Allner

![Allner — skill de design para Codex, com uma composição geométrica em azul e amarelo](docs/images/allner.png)

**Allner é uma skill de design multidisciplinar para o Codex.** Ela ajuda a criar e revisar identidades, layouts editoriais, interfaces, campanhas e visualizações de dados. Em uma revisão, por exemplo, ela relaciona cada mudança ao que a pessoa precisa encontrar, entender ou fazer.

O nome homenageia Alexandre Wollner, pioneiro do design gráfico brasileiro e participante da criação da Escola Superior de Desenho Industrial. [Perfil na ESDI](https://esdi.uerj.br/esdianos/442/alexandre-wollner)

## Experimente no Codex

1. Clone o repositório e abra a pasta como projeto no Codex.

   ```sh
   git clone https://github.com/LucasEngBr/allner.git
   ```

2. Chame a skill com `$allner` ou faça um pedido de design. O Codex pode selecioná-la pelo contexto quando a tarefa envolver decisões visuais, de comunicação ou de experiência.

A edição pública funciona com os arquivos deste repositório. Para usar a skill em outro projeto, copie a pasta `.agents/skills/allner/` para o mesmo caminho nesse projeto.

### Três pedidos para começar

- **Editorial.** “Use $allner para revisar este cartaz. A data e a inscrição precisam ser encontradas numa leitura rápida.”
- **Interface.** “Revise este formulário no celular e com teclado. Confira o que acontece se o envio falhar.”
- **Identidade.** “Proponha duas direções para uma oficina de reparos. Mostre como cada uma funciona em uma ficha de atendimento.”

## Em prática

### Oficina de reparos

Exercício fictício de hierarquia editorial. A composição dá destaque à data e à inscrição e agrupa as instruções no rodapé.

<p><img src="docs/images/oficina.png" width="480" alt="Cartaz fictício de oficina de reparos com data, local e instrução para inscrição destacados"></p>

### VOLTA

Protótipo fictício de uma oficina de bicicletas. A tela de conferência permite revisar e editar os dados antes do envio simulado. Baixe o repositório e abra [o protótipo](examples/volta/index.html) no navegador. O endereço `examples/volta/index.html?scenario=retry` permite experimentar a recuperação da falha simulada.

![Tela de conferência do protótipo VOLTA com nome fictício, pedido e opção de voltar para editar](docs/images/volta.png)

## Sobre a versão pública

A v1.0 reúne a [skill](.agents/skills/allner/SKILL.md), [referências de trabalho](.agents/skills/allner/references/disciplines.md) e exemplos originais com dados fictícios. A demonstração de ativação no Codex cobriu uma chamada direta, um pedido de design por contexto e uma tarefa de código sem efeito na interface. As verificações de aplicação foram internas. O laboratório de revisão independente ficou como pesquisa futura.

O acervo de livros, os índices da biblioteca, a memória de projetos e as notas de estudo ficam no ambiente privado do Designer OS.
