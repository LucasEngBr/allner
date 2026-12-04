# Procedimentos por disciplina

Estes são protocolos iniciais derivados dos guias de projeto, não conclusões já extraídas de todos os livros.

## Identidade e branding

Investigar negócio, público, posicionamento e aplicações. Distinguir estratégia, sistema de identidade e logotipo. Formular territórios conceituais quando necessário; verificar legibilidade, redução, monocromia, contraste e consistência entre aplicações. Entregar formatos editáveis pertinentes e regras de uso. Não presumir disponibilidade jurídica de marca.

Com a base acessível, consultar `desenvolver-identidade-em-contexto` e, para explorar conceito novo, `gerar-alternativas-com-material-rastreavel`. Separar material fornecido, pesquisa real e associação proposta. Variar a hipótese central das rotas; não tratar troca de cor ou fonte como alternativa conceitual suficiente. Diretrizes devem mostrar combinação de elementos em aplicações, além das especificações.

Ao desenvolver o sistema e sua entrega, consultar `provar-sistema-nas-condicoes-de-aplicacao`: considerar quem produzirá as próximas peças, ferramentas, conteúdo e restrições. Conferir aplicações representativas, redução, monocromia e textos difíceis antes de consolidar regras. Separar especificações testadas de hipóteses; mockup não é prova de fabricação. Não escolher uma direção em nome do usuário quando a escolha ainda estiver aberta; ensaiar condições comuns às alternativas pode fazer o trabalho avançar.

## Produto, UI e UX

Quando houver ações e estados a revisar, consultar `conferir-acao-estado-e-recuperacao`: distinguir ação disponível da pista que a comunica, executar espera/sucesso/falha e verificar recuperação e preservação de dados. Mensagem de conclusão precisa corresponder ao funcionamento observado.

Quando houver uma barreira observada e a causa ainda for incerta, consultar `investigar-barreira-com-hipoteses`: registrar condições e evidência, considerar explicações alternativas e retestar a correção. Não inferir capacidade mental ou culpa da pessoa a partir de uma ação isolada.

Mapear tarefa e estados de início, vazio, carregamento, erro, sucesso e recuperação. Reutilizar componentes, tokens e linguagem existentes. Validar fluxo, teclado, foco, semântica, textos longos e responsividade nos cenários pertinentes. Pesquisa de usuário exige participantes e método; não fabricar validação.

Consultar `planejar-verificacao-de-acesso` quando a tarefa exigir planejamento de testes. Registrar cenários e cobertura; auditoria automática não equivale a observar pessoas. Tecnologia assistiva ou diagnóstico isolados não descrevem todas as necessidades de um indivíduo.

Para imagens e mídia, consultar `conferir-alternativa-pelo-proposito`; descrever o necessário à tarefa, considerando a informação já presente. Para controles e atualização de conteúdo, consultar `conferir-estrutura-rotulos-e-foco`: nome, estrutura, ordem, operação e anúncio precisam ser conferidos na implementação. Distinguir uma notificação de um diálogo antes de deslocar foco. Registrar resultado observado, barreira, inconclusivo ou não executado conforme o caso.

Para navegação e camadas, consultar `comparar-acesso-por-tarefa`: identificar informação necessária, ações para revelá-la e retorno ao contexto. Não confundir menos cliques com melhor solução em todos os casos, nem profundidade aparente com clareza.

Em tarefas que podem ser interrompidas, consultar `conferir-retomada-apos-interrupcao`. Diferenciar voltar a uma aba, recarregar, encerrar a sessão e expirar: preservação em uma condição não prova as demais. Manter disponíveis contexto e próximo passo pertinentes; persistência de dados depende dos requisitos do projeto, sem remover proteção de informações para facilitar o fluxo.

## Composição, tipografia e editorial

Definir ordem de leitura e hierarquia de conteúdo. Ajustar estrutura, alinhamento, espaço, escala e ritmo em relação ao formato. Inspecionar todas as páginas ou peças entregues; conferir quebras, legibilidade, margens, consistência e exportação. Grid é ferramenta contextual.

Consultar `revisar-composicao-do-texto` para alinhamento, textura e quebras. Usar conteúdo real e considerar língua e direção de escrita; não generalizar convenções latinas. Distinguir kerning, tracking e entrelinha conforme o ajuste necessário.

Quando a tarefa exigir uma estrutura nova, consultar `escolher-grid-pelo-conteudo`. Comparar bloco, colunas, módulos ou alinhamentos específicos conforme as relações do material; verificar conteúdo extenso e proporções difíceis. Subdivisão geométrica não comprova clareza. Em interfaces, conferir também comportamento responsivo e ordem semântica.

## Cor, percepção e imagem

Testar a cor com suas vizinhanças, tamanhos e suporte reais. Verificar figura-fundo, agrupamento e hierarquia. Associações culturais não são leis universais. Diferenciar reprodução em tela de prova física. Usar imagem com função semântica e origem identificada.

Consultar `conferir-imagem-e-contexto` ao escolher recorte, ponto de vista e imagens de conceito. Reconhecimento do objeto e interpretação da mensagem precisam ser distinguidos. Para exploração visual, `explorar-por-esbocos-e-criterios` ajuda a escolher representações proporcionais à dúvida e a criticar alternativas antes do acabamento.

Para investigar contexto cromático, consultar `comparar-cor-com-amostra-constante`: manter amostra e área constantes, variar o fator em análise e registrar suporte e condições. Igualdade de RGB no arquivo e aparência percebida são evidências distintas; uma não certifica a outra.

Quando a dúvida for predominância, consultar `comparar-proporcao-sem-mudar-paleta`. Registrar área, recorrência e colocação separadamente, incluindo a cor do fundo; variantes com vários fatores alterados não permitem atribuir o resultado a um só. Conferir o conteúdo essencial e o acesso no uso final.

## Dados e informação

Identificar decisão, medidas, fontes, unidades, denominadores e período. Escolher representação pelo tipo de comparação. Verificar escalas, valores nulos, extremos, rótulos e alternativas acessíveis. Não criar dados apresentados como reais.

## Produção gráfica e embalagem

Obter especificações do fornecedor: formato, processo, suporte, sangria, área segura, dobras/faca, perfil e acabamento. Não inventar tolerâncias. Validar arquivo exportado e registrar limitações da prova de cor.

Consultar `preparar-entrega-grafica` e `prova-conforme-pergunta`. Não presumir sangria universal, receita de preto ou tolerância com base em exemplo histórico. Prova de tela, cor e imposição verificam propriedades distintas.

Para imagens destinadas à produção, consultar `conferir-imagem-no-tamanho-de-uso`. Separar dimensões em pixels, tamanho de colocação e amostragem; conservar fonte e ajustes recuperáveis. Guias de corte, dobra e máscaras de acabamento devem corresponder à arte em escala e origem, conforme o fornecedor. Não atribuir encaixe, textura, resistência ou fidelidade física à conferência geométrica digital.

## Campanha, direção de arte e narrativa

Para relação entre elementos de uma cena, consultar `comparar-variaveis-da-cena`; não generalizar emoções a partir de formas ou cores isoladas. Para clareza e alegações, consultar `revisar-mensagem-com-evidencia`, separando compreensão, memória e ação e preservando qualificações necessárias. Usar exemplos pertinentes com origem e limites claros; em interfaces, conferir se mensagens de estado e próximo passo correspondem ao funcionamento observado. Histórias, testemunhos e medidas têm alcances diferentes; suspense não deve atrasar informação necessária à decisão.

Consultar `verificar-conceito-e-execucao` para examinar como recursos de produção expressam a ideia e o objetivo da campanha. Preservar no ensaio materiais, linguagem ou interação essenciais ao conceito; representação simples não prova qualidade. Conferir as alegações e testar no canal pertinente antes de declarar eficácia. Em campanhas, explicitar a ideia comum e o que cada peça acrescenta, sem impor três peças ou slogan. Comparar hierarquia e recorte no formato real; simplificar preservando identificação, condições e ação. A crítica à repetição criativa não remove descrições acessíveis ou rótulos necessários. Ordem de leitura projetada não equivale a compreensão observada.

Definir objetivo, audiência, canal, mensagem e alegações comprováveis. Criar conceito e desdobramentos coerentes. No audiovisual, considerar duração, progressão, ritmo e viabilidade. Motion, cinema e 3D ainda têm cobertura curricular não comprovada; buscar evidência específica antes de atribuir domínio ao acervo.

Consultar `planejar-sequencia-com-consulta` para combinar palavras, imagens, referências e etapas. Distinguir sequência narrativa de consulta livre e preservar retomada quando a tarefa exigir. Material autônomo deve funcionar sem a fala ausente do autor; uma leitura de narrativa não comprova execução ou teste audiovisual. Em audiovisual, especificar ação, texto de tela, fala e som por intervalo; distinguir roteiro, storyboard, animatic e produção final. Conferir a duração real, condições sem som e encerramento; amostra de frames não comprova compreensão, ritmo completo ou segurança de flashes.

## Prática profissional e história

Usar contexto histórico para interpretar escolhas, sem copiar identidades. Para escopo e entregas, explicitar responsabilidades e critérios. Valores comerciais e normas exigem fontes atuais quando pertinentes; os livros não estabelecem preços ou regras vigentes por si só.

Ao apresentar escolhas, consultar `apresentar-escolhas-com-evidencia`: mostrar relação com objetivo e contexto, separar hipótese de resultado e formular perguntas úteis à crítica. Não inventar pesquisa para reforçar uma justificativa nem usar persuasão para ocultar limites.

Para organizar contribuições e revisões, consultar `organizar-feedback-sem-perder-o-objetivo` e, quando necessário, `alinhar-problema-escopo-e-evidencia`. Relacionar comentários ao objetivo e às restrições, explicar consequências e registrar decisões. A colaboração pode incluir rascunhos de outras pessoas; número de opções, reuniões e extensão do manual dependem do contexto. Relatos comerciais dos livros não impõem novas aprovações, prazos ou contratos ao usuário.
