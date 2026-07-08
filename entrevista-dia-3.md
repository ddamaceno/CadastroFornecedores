# Dia 3 - Entrevista de Requisitos - Cadastro de Fornecedores

09:00 Ana (Analista): Hoje eu queria validar o entendimento consolidado, fechar o escopo inicial e registrar os pontos que ficaram como fase posterior. Vou seguir em formato de conversa para irmos ajustando.

09:01 Marcelo (Compras): Perfeito. Eu revisei minhas anotacoes e o principal para a primeira entrega e tirar o cadastro novo do e-mail.

09:02 Paula (Financeiro): Para mim tambem. Se conseguirmos garantir dados bancarios e status claro, ja muda bastante.

09:03 Renata (Juridico): E desde que o historico documental fique preservado.

09:04 Ana: Entao vou confirmar o fluxo-base. O solicitante interno abre a solicitacao com dados minimos e justificativa. O sistema verifica possivel duplicidade. Se nao bloquear, envia convite ao fornecedor preencher o restante. Correto?

09:05 Marcelo: Correto.

09:06 Ana: O fornecedor acessa por link temporario, pode salvar parcial, anexar documentos e concluir o envio.

09:07 Paula: Sim. E se passar sete dias sem concluir, o sistema deveria avisar o solicitante e permitir reenvio.

09:08 Ana: Depois da conclusao, Compras faz a primeira triagem e, estando coerente, libera para analise paralela de Financeiro e Juridico.

09:09 Marcelo: Isso. A triagem de Compras nao precisa ser uma aprovacao pesada, mas uma conferida inicial para nao mandar lixo para frente.

09:10 Ana: Se Financeiro ou Juridico identificar problema externo, o cadastro volta para ajuste do fornecedor, mantendo visibilidade para o solicitante.

09:11 Paula: Exato.

09:12 Renata: E se for problema interno, a pendencia fica entre as areas sem reabrir para o fornecedor.

09:13 Ana: Quando todas as areas obrigatorias aprovarem, o cadastro passa para aprovado pendente de integracao. Depois, integrado quando o ERP confirmar recebimento.

09:14 Paula: Esse ponto precisa estar bem claro para nao acharem que aprovado ja significa apto para pagamento imediato se a integracao falhar.

09:15 Ana: Sobre reprovacao, entendi que qualquer area pode reprovar dentro da sua etapa, com motivo obrigatorio. Esse motivo pode ser visivel integralmente ou com restricao por perfil.

09:16 Renata: Sim. Observacoes juridicas sensiveis nao devem ficar abertas para todos.

09:17 Ana: Vou validar agora o escopo da primeira entrega. Item um: cadastro de fornecedor novo, nao entra alteracao cadastral pos-aprovacao.

09:18 Marcelo: Concordo.

09:19 Paula: Desde que fique registrado que alteracao de dados bancarios sera uma fase seguinte prioritaria.

09:20 Ana: Item dois: tipos de fornecedor previstos no modelo desde o inicio, mas podemos ativar primeiro pessoa juridica nacional e pessoa fisica.

09:21 Marcelo: Sim. Fornecedor estrangeiro pode ficar depois, porque muda bastante campo e documento.

09:22 Renata: E cooperativa tambem pode entrar depois.

09:23 Ana: Item tres: validacoes automaticas basicas em CNPJ, CPF, e-mail, CEP e campos obrigatorios. Consulta externa de CNPJ fica como desejavel, nao bloqueante para a primeira entrega.

09:24 Paula: Correto.

09:25 Marcelo: Se houver prazo e isso entrar, otimo. Mas nao podemos depender disso para entregar.

09:26 Ana: Item quatro: anexos com armazenamento, substituicao e historico minimo de envio. Sem gestao avancada de vencimento documental na primeira fase.

09:27 Renata: Sim. O controle de vencimento pode ser depois, mas nao quero perder versao antiga.

09:28 Ana: Item cinco: trilha de auditoria com eventos de criacao, envio de convite, preenchimento, devolucao por pendencia, aprovacao, reprovacao, reinvio e integracao.

09:29 Paula: E alteracao manual de campos sensiveis.

09:30 Ana: Certo. Sobre relatorios, voces esperam algo ja na primeira fase?

09:31 Marcelo: Pelo menos uma visao de lista com filtros por status, solicitante, fornecedor e periodo.

09:32 Paula: E por area pendente, para eu saber o que esta parado no Financeiro.

09:33 Ana: Dashboard gerencial fica para depois?

09:34 Marcelo: Sim. Lista operacional primeiro.

09:35 Ana: Notificacoes: quem deve receber e em quais momentos?

09:36 Marcelo: Solicitante quando o fornecedor for convidado, quando concluir, quando houver pendencia e quando terminar aprovado ou reprovado.

09:37 Paula: Analistas devem receber quando um cadastro entrar na fila deles.

09:38 Renata: E o fornecedor quando houver convite, lembrete de prazo e devolucao para ajuste.

09:39 Ana: Frequencia do lembrete antes de expirar o link?

09:40 Marcelo: Talvez no quinto e no setimo dia.

09:41 Paula: No setimo dia ja seria expiracao. Eu faria no quinto e no sexto, e no setimo marca expirado.

09:42 Ana: Faz sentido. Vou registrar assim.

09:43 Ana: Agora uma pergunta sobre governanca. Existe necessidade de administrador conseguir cadastrar manualmente sem fornecedor externo?

09:44 Marcelo: Sim, para excecoes. Mas isso precisa ficar restrito e auditado.

09:45 Paula: Casos de contingencia, por exemplo fornecedor pequeno sem estrutura, ainda acontecem.

09:46 Ana: Entao entrada manual administrativa entra no escopo inicial ou fica para depois?

09:47 Marcelo: Se couber sem complicar muito o fluxo, eu colocaria no inicial.

09:48 Renata: Desde que nao vire atalho padrao para burlar documento.

09:49 Ana: Vou registrar como necessidade de negocio e deixar para avaliacao tecnica de impacto. Se apertar prazo, cai para a fase dois.

09:50 Paula: Tudo bem.

09:51 Ana: Criterio de aceite pratico: um solicitante cria pedido, fornecedor completa por link, Compras valida, Financeiro e Juridico aprovam em paralelo, sistema registra historico e envia para ERP com retorno. Isso representa o minimo utilizavel?

09:52 Marcelo: Sim, representa.

09:53 Paula: Para mim falta so dizer que duplicidade precisa alertar logo no inicio.

09:54 Ana: Incluido.

09:55 Renata: E que reprovacao deve guardar motivo e perfil de visibilidade.

09:56 Ana: Incluido tambem.

09:57 Ana: Entao o que fica claramente fora da primeira entrega e alteracao cadastral completa, fornecedor estrangeiro, controle de vencimento documental, dashboard gerencial e talvez cadastro manual administrativo dependendo do esforco.

09:58 Marcelo: Perfeito. Com isso ja da para seguir para especificacao funcional.

09:59 Paula: Concordo. O encadeamento das reunioes ajudou bastante a separar o essencial do desejavel.

10:00 Ana: Fechamos aqui. Vou transformar esse entendimento na especificacao detalhada da demanda.
