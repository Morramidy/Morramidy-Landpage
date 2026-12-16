# Morramidy | Conversão B2B da landing

**Primeiro, corrigir o contato.** A landing promete agendamento, mas só prepara um e-mail. Antes de testar títulos, confirmar quais pedidos chegam ao comercial e viram reuniões qualificadas.

Base: `components/LandingPage.jsx` no `HEAD 413b967`, antes das edições simultâneas. Código e renderização estática em Chromium, sem dados de produção ou CRM. Os riscos são hipóteses, não perdas medidas.

## Onde a jornada perde clareza

| Prioridade | Evidência | Decisão |
| --- | --- | --- |
| P0 · Contato | “Agendar diagnóstico” leva a cinco campos, quatro obrigatórios. O aviso sobre `mailto:` vem após o botão. Não há reserva nem confirmação. O CTA final abre e-mail direto (655-675, 780-815, 1141-1182, 1203-1265). | Usar **Solicitar uma conversa** no topo, após o exemplo e no fechamento, com o mesmo destino. Manter Instagram no rodapé. |
| P1 · Oferta | Quatro etiquetas técnicas precedem o título sobre “produtos digitais escaláveis”. A dificuldade de conciliar planilhas e sistemas aparece depois (790-878). | Abrir com a dor. Explicar onde termina a conversa inicial e começa um eventual diagnóstico contratado. |
| P1 · Confiança | “Produtos” repete os quatro conceitos das abas. “Provas de capacidade” lista oito categorias, sem projeto ou resultado verificável (161-234, 539-600, 1027-1101). | Renomear para **Exemplos** e manter uma só vitrine. |
| P2 · Percurso | São 15 seções. Entre vitrine e formulário há oito soluções, sete etapas, seis diferenciais e quatro caminhos de contratação, sem CTA de contato no corpo (834-1124). | Unir problemas e comparação. Antecipar a contratação. Incorporar tecnologias e revisão humana da IA ao processo. |

**Primeira tela.** Em 375 × 667, o CTA do conteúdo ocupou de 639 a 689 px; em 1366 × 768, começou em 786 px, mas havia CTA no cabeçalho. De 681 a 920 px não há CTA fixo; até 680 px ele só aparece após 1.800 px de rolagem (`app/globals.css` 2346-2390, 2475, 2743-2776; JSX 685-689). Testar exibi-lo quando a ação inicial sair de vista e ocultá-lo no formulário.

## O que aproveitar da Clickmax

Consulta em 16/12/2026, com JavaScript ativo. São escolhas observadas, não evidência de conversão superior.

- A [página inicial](https://clickmax.io/) abre com o objetivo de atrair clientes, aceita uma tarefa em linguagem natural e informa que o cadastro dispensa cartão. Para a Morramidy, a objeção equivalente está escondida no FAQ: **“Você não precisa ter o escopo pronto.”** Levar essa frase ao CTA, sem copiar a oferta de teste grátis.
- A [página comercial](https://clickmax.io/comercial/) segue um lead do anúncio à venda, sinaliza a simulação, compara rotinas e explica a demonstração. Adaptar a lógica: mostrar uma regra e sua exceção. Antes do contato, dizer: “Na conversa, vamos identificar onde o pedido trava e quais sistemas precisam trocar dados.”

## Estrutura e texto propostos

1. **Abertura para gestores de operação** (segmento a testar). Título: **“Software sob medida para conectar sistemas e evitar redigitação.”** Apoio: “Sua equipe recebe pedidos por mensagem e lança tudo de novo no ERP? A Morramidy desenha o fluxo com quem opera e integra as etapas de aprovação.” Ações: **Solicitar uma conversa** e **Ver como um pedido é aprovado**.
2. **Exemplo imediato.** Abrir na aba Automação, hoje a terceira. No [fluxo de pedidos](../public/assets/products/automacoes.webp), o pedido aprovado atualiza o ERP; dados incompletos geram revisão e aviso à equipe. Legenda: “Exemplo ilustrativo com dados fictícios”. Os [quatro conceitos](product-image-prompts.md) não são entregas a clientes.
3. **Prova.** Caso autorizado: contexto, restrição, contribuição da Morramidy, tela anonimizada e resultado. Exemplo de medição: tempo mediano entre entrada e decisão, antes e depois, com períodos comparáveis, volume e fonte. Sem caso liberado, mostrar um critério de aceite ilustrativo: “Pedido incompleto deve ir para revisão sem gravar no ERP”. Não atribuir ganhos, logos ou depoimentos.
4. **Contratação e FAQ.** Organizar por intenção: entender o problema, validar MVP, construir ou evoluir um sistema. Mostrar o que o cliente aprova: escopo, protótipo, implantação. Explicar estimativa, integração com legado, manutenção e eventual custo do diagnóstico, conforme condições comerciais confirmadas.
5. **Contato.** Testar nome, e-mail e “Qual etapa dá mais trabalho hoje?”. Remover o exemplo de e-mail da própria Morramidy e o tipo de projeto pré-selecionado. Confirmar só após registro; preservar dados em caso de erro. Enquanto houver apenas `mailto:`, avisar antes dos campos: “Vamos abrir um rascunho. Envie pelo seu aplicativo de e-mail.” Botão: **Abrir rascunho**; oferecer endereço copiável. Referências: GOV.UK sobre [perguntas necessárias](https://www.gov.uk/service-manual/design/form-structure) e [confirmação](https://design-system.service.gov.uk/patterns/confirmation-pages/).

## Como decidir

**Métrica principal:** visitantes únicos com reunião qualificada realizada em até 30 dias / visitantes únicos expostos à variante. Validar a janela com o ciclo de venda. Qualificar quando o comercial confirmar empresa, problema dentro da oferta e próximo passo acordado.

Registrar origem, dispositivo, variante e posição do CTA. Ligar clique, início do formulário e pedido recebido à qualificação e à reunião por identificador interno, sem texto livre ou e-mail no analytics. [GA4](https://support.google.com/analytics/answer/9267735?hl=pt-BR) distingue `generate_lead` de `qualify_lead`. Abertura de rascunho é só intenção; reconciliar com a caixa de entrada.

| Teste após corrigir a captura | Sinal intermediário | Controle de qualidade |
| --- | --- | --- |
| Cinco campos × três, mesmo canal | Pedidos recebidos / formulários iniciados | Qualificados / recebidos |
| Título atual × título operacional, mesma vitrine | Inícios / visitantes | Reuniões de MVP e evolução por visitante |
| Primeira aba: CRM × aprovação de pedidos, mesmo título e CTA neutro “Ver exemplos” | Pedidos / visitantes | Reuniões realizadas / agendadas |

Rodar um teste por vez, sorteio 50/50 fixo por visitante. Definir amostra pela taxa atual e ganho mínimo relevante; fixar tolerância de queda na qualidade. Aguardar a janela completa. Adotar se o ganho atingir o mínimo, o intervalo de confiança de 95% excluir zero e a qualidade respeitar a tolerância. Se faltar volume, observar gestores explicando a oferta e pedindo contato. Registrar falhas sem declarar vencedor por cliques.
