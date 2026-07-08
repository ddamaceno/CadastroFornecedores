# Dia 2 - Entrevista de Requisitos - Cadastro de Fornecedores

09:00 Ana (Analista): Retomando do encontro anterior, hoje eu queria aprofundar fluxo, validacoes e integracoes. Ontem ficou claro que precisamos separar bem os tipos de fornecedor e as etapas.

09:01 Marcelo (Compras): Sim. Depois da reuniao de ontem eu conversei com o time e vimos que o maior ganho seria obrigar o preenchimento inicial correto antes de entrar nas analises.

09:03 Ana: Vamos desenhar o fluxo ideal. Quem dispara o processo?

09:04 Marcelo: O solicitante interno. Ele informa o motivo do cadastro, a categoria de fornecimento, centro de custo relacionado e o fornecedor, se ja tiver contato.

09:05 Ana: Esse solicitante cria o registro e o sistema envia um link para o fornecedor completar?

09:06 Marcelo: Essa e a ideia.

09:07 Paula (Financeiro): Mas o solicitante deveria preencher o minimo obrigatorio antes: nome, CNPJ ou CPF se souber, e-mail do contato do fornecedor e justificativa.

09:08 Ana: Se o CNPJ informado ja existir, o que deve acontecer?

09:09 Marcelo: O sistema deve avisar na hora e sugerir usar o cadastro existente.

09:10 Ana: E se existir um cadastro inativo ou reprovado?

09:11 Paula: Nesse caso eu acho que precisa mostrar isso tambem. Dependendo do motivo, talvez nao devamos seguir com novo pedido sem revisao.

09:12 Renata (Juridico): Se um fornecedor foi reprovado por questao documental antiga, pode ser reavaliado. Mas se houve restricao grave, seria importante um alerta mais forte.

09:14 Ana: Certo. Sobre o preenchimento pelo fornecedor, quais blocos de informacao ele deve ver?

09:15 Marcelo: Dados cadastrais, contatos, endereco, dados fiscais, dados bancarios e anexos.

09:16 Paula: Dados bancarios talvez so aparecam para tipos de pagamento aplicaveis, mas para simplificar pode aparecer sempre e validar quando ficar vazio.

09:17 Ana: O fornecedor pode salvar parcialmente e continuar depois?

09:18 Marcelo: Precisa. Uma hora so para preencher tudo nao e realista.

09:19 Renata: E com prazo de expiracao do link. Nao pode ficar aberto para sempre.

09:20 Ana: Quanto tempo?

09:20 Marcelo: Sete dias inicialmente.

09:21 Paula: E com possibilidade de reenviar convite sem perder o que ja foi preenchido.

09:22 Ana: Depois que o fornecedor conclui, qual a primeira fila interna?

09:23 Marcelo: Compras primeiro, para validar se o pedido faz sentido comercialmente e se a categoria esta correta.

09:24 Ana: Depois segue em paralelo para Financeiro e Juridico ou sequencial?

09:25 Paula: Eu prefiro paralelo. Se esperar uma area terminar para a outra comecar, o prazo vai aumentar muito.

09:26 Renata: Concordo, desde que cada area tenha sua propria decisao registrada.

09:27 Ana: Entao teremos aprovacoes independentes. O cadastro so fica aprovado quando todas as obrigatorias concluirem aprovacao.

09:28 Marcelo: Isso.

09:29 Ana: Em caso de pendencia, a area devolve para quem? Para o solicitante ou para o fornecedor?

09:30 Paula: Idealmente para o fornecedor, mas com visibilidade para o solicitante acompanhar.

09:31 Renata: Dependendo da pendencia, pode ser interna. Se eu tiver duvida sobre uma categoria documental, eu falo com Compras sem envolver o fornecedor.

09:32 Ana: Entao precisamos de dois tipos de pendencia: externa e interna.

09:33 Marcelo: Isso faz bastante sentido.

09:34 Ana: Quais validacoes automaticas voces esperam no formulario?

09:35 Paula: CNPJ e CPF com mascara e validacao basica, agencia e conta com formato numerico, e-mail valido, CEP valido.

09:36 Marcelo: Se der para consultar CNPJ e trazer alguns dados automaticamente, ajudaria muito.

09:37 Ana: Consulta externa de CNPJ e requisito desejavel ou obrigatorio?

09:38 Marcelo: Para mim, desejavel forte.

09:39 Paula: Eu colocaria como importante, mas nao impeditivo para a primeira entrega.

09:40 Ana: E integracao com ERP, quando entra?

09:41 Paula: So depois da aprovacao final. O ideal e o cadastro aprovado ser enviado para o ERP sem redigitacao.

09:42 Ana: Hoje qual sistema recebe esse dado?

09:43 Paula: Nosso ERP financeiro. O master de fornecedor fica la para pagamento.

09:44 Ana: A integracao precisa ser online ou pode ser por fila/lote?

09:45 Paula: Pode ser por fila. O importante e ter retorno de sucesso ou erro.

09:46 Marcelo: E se der erro, o usuario precisa saber que o cadastro foi aprovado internamente mas nao integrado ainda.

09:47 Ana: Entao talvez um status de aprovado pendente de integracao e outro de integrado.

09:48 Paula: Sim, isso resolve bem.

09:49 Ana: Quem pode editar um cadastro depois de submetido?

09:50 Marcelo: O fornecedor, ate concluir o envio. Depois disso, so se alguma area devolver com pendencia externa.

09:51 Renata: Internamente, cada area pode complementar observacoes, mas nao deveria alterar dados criticos de outra area sem trilha.

09:52 Ana: Falando em trilha, o que voces consideram obrigatorio em auditoria?

09:53 Paula: Quem criou, quem enviou convite, quem aprovou, quem reprovou, data e hora, motivo, e alteracoes de campos sensiveis.

09:54 Renata: E download de documentos tambem seria bom registrar.

09:55 Ana: Sobre perfis, o fornecedor externo tera autenticacao completa ou acesso por link unico?

09:56 Marcelo: Para inicio, link unico com codigo ja resolve. Criar login e senha talvez complique adesao.

09:57 Paula: Mas precisamos de alguma seguranca minima, como expiracao e revalidacao por e-mail.

09:58 Ana: Certo. No proximo encontro eu trago as pendencias abertas, criterios de aceite preliminares e pontos de escopo da primeira entrega.

09:59 Renata: Se puder, traga tambem a diferenca entre cadastro novo e alteracao cadastral. Isso ficou sensivel ontem.

10:00 Ana: Combinado. Fechamos por aqui.
