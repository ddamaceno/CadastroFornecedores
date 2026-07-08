# Dia 1 - Entrevista de Requisitos - Cadastro de Fornecedores

09:00 Ana (Analista): Bom dia. A ideia hoje e entender o processo atual de cadastro de fornecedores, desde a solicitacao inicial ate a liberacao para uso.

09:01 Marcelo (Compras): Perfeito. Hoje esse processo acontece em partes por e-mail, partes em planilha e partes no ERP. Nao existe um fluxo unico.

09:03 Ana: Quem normalmente pede o cadastro de um novo fornecedor?

09:04 Marcelo: Em geral, Compras. Mas pode comecar tambem com Financeiro, Juridico ou ate com uma area solicitante quando surge uma demanda urgente.

09:05 Paula (Financeiro): Do nosso lado, a maior dor e que recebemos fornecedor sem dados bancarios validados ou sem documentos fiscais corretos.

09:07 Ana: Entao o cadastro comeca descentralizado e chega incompleto em algumas etapas.

09:08 Paula: Exatamente.

09:09 Ana: Hoje existe algum formulario padrao para coletar os dados do fornecedor?

09:10 Marcelo: Nao. Temos um modelo em Word que as vezes e enviado, mas nem todo mundo usa a mesma versao.

09:11 Renata (Juridico): E quando chega para o Juridico, muitas vezes falta contrato social atualizado, procuracao ou dados dos representantes legais.

09:13 Ana: Quais informacoes sao obrigatorias no minimo para considerar um fornecedor apto para cadastro?

09:14 Marcelo: Razao social, nome fantasia, CNPJ ou CPF, endereco, contato principal, categoria de fornecimento e o solicitante interno.

09:15 Paula: Para Financeiro, tambem precisamos banco, agencia, conta, tipo de conta, chave PIX quando existir e comprovante bancario.

09:16 Renata: Para Juridico, dependemos do tipo de fornecedor. Se for pessoa juridica, contrato social, documento dos socios ou representantes e certidoes em alguns casos. Se for autonomo, muda bastante.

09:18 Ana: Entao teremos tipos diferentes de fornecedor?

09:18 Marcelo: Sim. Pessoa juridica nacional, pessoa fisica, fornecedor estrangeiro e talvez cooperativa. Hoje a gente trata tudo quase igual e isso gera retrabalho.

09:20 Ana: Quem analisa se o fornecedor ja existe antes de pedir um novo cadastro?

09:21 Marcelo: Em tese quem solicita. Na pratica, muita gente nao consulta ou consulta pelo nome errado.

09:22 Paula: E ai surgem duplicidades. Mesma empresa cadastrada com razao social em um registro e nome fantasia em outro.

09:23 Ana: A demanda precisa prever bloqueio ou alerta para duplicidade.

09:24 Marcelo: Alerta ja ajudaria muito. Se conseguir comparar por CNPJ, CPF, nome e talvez e-mail, melhor ainda.

09:25 Ana: O fornecedor preenche os proprios dados ou a equipe interna digita tudo?

09:26 Marcelo: Hoje a equipe interna digita com base no que recebe por e-mail.

09:27 Paula: Isso aumenta erro de digitacao. Se o fornecedor pudesse preencher direto e anexar documento, seria melhor.

09:29 Ana: Entendi. Voces imaginam um portal externo ou um link de preenchimento?

09:30 Marcelo: Se o portal for muito complexo, acho que vai atrasar. Um link controlado por convite talvez seja suficiente para comecar.

09:31 Renata: Mas precisa ter historico do que foi enviado e quando, porque depois temos discussao sobre versao de documento.

09:32 Ana: Hoje existe SLA para cada etapa?

09:33 Marcelo: Formalmente nao. Mas a cobranca existe. Quando um fornecedor atrasa cadastro, a compra atrasa.

09:34 Paula: Eu gostaria que a gente conseguisse ver em que etapa o cadastro esta parado e com quem.

09:35 Ana: Entao visibilidade do status e prioridade tambem sao requisitos.

09:36 Marcelo: Sim, principalmente para urgencias.

09:37 Ana: Quais status fazem sentido no processo atual?

09:38 Marcelo: Algo como solicitado, aguardando preenchimento do fornecedor, em analise de compras, em analise financeira, em analise juridica, pendente de ajuste, aprovado, reprovado e inativo.

09:40 Renata: Talvez um status especifico de documentacao vencida no futuro, mas para o inicio pode ficar como pendencia.

09:41 Ana: Quem pode reprovar um cadastro?

09:42 Marcelo: Cada area pode reprovar dentro da sua analise. Compras por inadequacao comercial, Financeiro por inconsistencias bancarias, Juridico por documentacao ou risco.

09:43 Paula: E precisamos registrar o motivo da reprovacao. Hoje isso fica solto em e-mail.

09:44 Ana: O motivo precisa ficar visivel para todas as areas ou so para algumas?

09:45 Renata: Nem tudo pode ser visivel. Juridico as vezes registra observacoes sensiveis.

09:46 Ana: Entao teremos campos com controle de acesso por perfil.

09:47 Marcelo: Sim. Solicitante nao precisa ver tudo. Precisa ver o suficiente para cobrar ou corrigir.

09:48 Ana: Vamos falar de anexos. Existe limite de tipos de documentos?

09:49 Paula: PDF e imagem resolvem a maior parte. Excel so em casos especificos, mas eu evitaria.

09:50 Renata: E importante versionar os anexos ou pelo menos manter historico quando um documento for substituido.

09:51 Ana: O cadastro aprovado pode ser alterado depois?

09:52 Marcelo: Sim, bastante. Troca endereco, contato, conta bancaria, razao social apos alteracao contratual.

09:53 Paula: Principalmente dados bancarios. E isso deveria ter fluxo proprio de aprovacao, nao mudanca direta.

09:54 Ana: Essa parte de manutencao cadastral parece grande. Voces preferem tratar como mesma demanda ou fase seguinte?

09:55 Marcelo: Se der para ja prever na modelagem, melhor. Mas a entrega inicial pode focar em cadastro novo.

09:56 Renata: Concordo. Se tentar fazer tudo de uma vez, vamos alongar demais.

09:57 Ana: Ultima pergunta de hoje: quais perfis principais existem?

09:58 Marcelo: Solicitante, analista de compras, analista financeiro, analista juridico, administrador do cadastro e talvez auditoria.

09:59 Ana: Fechado. No proximo encontro eu volto com perguntas mais detalhadas sobre fluxo, regras por tipo de fornecedor e integracoes.

10:00 Paula: Perfeito. Ja ficou claro que o problema maior hoje e falta de padrao e falta de rastreabilidade.
