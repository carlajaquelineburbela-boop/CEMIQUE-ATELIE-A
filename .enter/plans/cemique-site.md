# CEMIQUE — site completo do atelier de pintura

## Resultado esperado

Um site institucional completo, em português do Brasil, com sete páginas navegáveis, identidade visual autoral de risografia/pop art e uma área de programação e inscrição que funciona de ponta a ponta na interface. Todos os dados que o pedido proíbe inventar (endereço, telefone, valores, datas reais, Instagram) ficam em um único arquivo de conteúdo editável e aparecem no site marcados como provisórios, para substituição posterior.

A referência visual citada não acompanhou o pedido; a direção será construída a partir da descrição: risografia, retícula, recortes, colagem, CMYK e pop art.

## Escopo e páginas

- **Início (`/`)** — capa com nome CEMIQUE, frase de impacto e botões "Conhecer as atividades" e "Falar no WhatsApp"; apresentação curta do atelier; destaques das experiências; seção "Como funciona" em etapas; prévia do espaço; chamada final para a programação.
- **Sobre (`/sobre`)** — conceito da marca, origem do nome a partir da mistura CMYK e da mistura de pessoas, pintura como expressão, socialização e vínculo, e apresentação do ambiente acolhedor.
- **Experiências (`/experiencias`)** — cards com imagem, descrição e acesso para: oficinas de pintura, eventos especiais, aluguel de salas, planos de créditos (4, 8 e 12) e participação avulsa. Os planos são apresentados como comparação informativa, sem checkout.
- **Programação (`/programacao`)** — lista de oficinas com imagem, proposta, técnica, data, horário, duração, valor/quantidade de créditos, vagas, materiais incluídos e botão de inscrição; filtros por tipo de atividade, período/data e modalidade (avulso ou plano).
- **Inscrição (`/inscricao`)** — formulário com nome, e-mail, telefone, atividade e modalidade, validação de campos, resumo do que foi escolhido, confirmação visual e orientações para finalizar; a mesma inscrição pode ser aberta em modal a partir de qualquer atividade, já preenchida.
- **O espaço (`/espaco`)** — galeria/composição visual dos ambientes (mesas de pintura, materiais, convivência) com legendas e texto sobre o clima do atelier.
- **Contato (`/contato`)** — informações de contato, canais, endereço, perguntas frequentes em acordeão e observações sobre acessibilidade e participação de quem nunca pintou.

Navegação fixa com Início, Sobre, Experiências, Programação, O Espaço e Contato, versão mobile e botão de WhatsApp sempre acessível.

## Identidade visual

- Poppins local (pesos 400 a 800) substituindo a fonte atual, com arquivos WOFF2 licenciados incluídos no projeto e acentuação portuguesa coberta.
- Paleta CMYK — ciano, magenta, amarelo e preto — sobre papel escuro com textura de impressão, alternando áreas claras; magenta usado como acento, nunca dominante. Cores complementares em pequenas doses.
- Composições com retícula, sobreposições, formas recortadas, fitas, carimbos, numeração e colagens; tipografia grande e pesada nos títulos, leve nos textos.
- Microinterações discretas (hover, entrada de seções, marquee, transições) respeitando `prefers-reduced-motion`; contraste e legibilidade preservados.
- Layout responsivo de 360 px a telas largas, com grids que colapsam e filtros utilizáveis no celular.

## Conteúdo provisório e editável

- Um único arquivo de conteúdo centraliza marca, contatos, endereço, horários, oficinas, planos, FAQ e textos de apoio. A troca dos dados não exige mexer no layout.
- Nada de endereço, telefone, Instagram, preços, datas ou vagas inventados como se fossem reais: onde o dado não existe, a interface mostra um estado claramente identificado ("a confirmar", "valor sob consulta", "programação demonstrativa") e a página de Programação exibe um aviso discreto de que datas, valores e vagas serão confirmados pelo atelier.
- A programação demonstrativa usa atividades coerentes com os serviços descritos (técnicas, duração, materiais) e datas de exemplo sinalizadas, suficientes para testar filtros e inscrição.
- WhatsApp, Instagram e endereço só viram links quando o dado for preenchido; enquanto vazio, o canal aparece como "a configurar" com orientação de contato, sem número falso. Os CTAs de WhatsApp continuam visuais e levam à área de contato quando o número não está configurado.

## Inscrições

- Fluxo funcional no navegador: seleção da atividade e modalidade, validação de nome, e-mail e telefone, revisão, confirmação com resumo (atividade, data, modalidade, dados) e orientações para finalizar o agendamento.
- A confirmação informa com clareza que a inscrição ainda não foi transmitida ao atelier nem gravada em um sistema de agendamento — não há backend de reservas nesta entrega. A estrutura fica isolada em um ponto de envio preparado para receber a integração real (banco de dados, e-mail ou sistema de agenda) sem refazer o formulário.
- Sem cobrança, pagamento ou promessa de vaga confirmada; vagas e disponibilidade são ilustrativas e sinalizadas.
- Erros acessíveis, foco correto, dados preservados ao trocar de modalidade e confirmação legível no celular.

## Imagens

- Até 8 imagens ilustrativas geradas em estilo consistente de impressão risográfica, com grão, sobreposição de tintas e clima de atelier; duas antes da primeira prévia e as demais depois.
- Usos: capa, oficina, eventos, salas, três ambientes do espaço e imagem social. Planos e avulso usam composições gráficas, sem foto.
- Imagens tratadas e salvas no projeto em tamanho adequado, com texto alternativo; ficam identificadas como ilustrativas e substituíveis por fotos reais do atelier.

## SEO, idioma e acessibilidade

- Site de idioma único (pt-BR) na raiz, sem seletor de idioma; título, descrição e Open Graph próprios para cada uma das sete rotas, com todas as páginas registradas no sitemap.
- Dados estruturados apenas para o que está visível: organização/site na home e FAQ na página de contato. Sem endereço, avaliações, preços ou eventos fabricados.
- HTML semântico, hierarquia de títulos, foco visível, navegação por teclado, contraste adequado, textos alternativos e página 404 coerente com a identidade.

## Fora do escopo desta entrega

- Backend real de agendamento, banco de dados de inscrições, painel administrativo e envio de e-mails.
- Pagamentos, assinaturas de créditos e checkout (planos apenas informativos).
- Dados reais de contato, endereço, agenda, valores ou depoimentos; métricas/GA e site multilíngue.

## Entregáveis e critérios de verificação

- [ ] As sete páginas abrem pela navegação, com URLs próprias, títulos e descrições únicos, e o menu funciona no celular e no desktop.
- [ ] A home apresenta marca, frase de impacto, CTA para atividades, experiências e o passo a passo do atelier.
- [ ] Experiências mostra os cinco serviços com imagens, descrições e CTAs; os planos 4/8/12 são comparáveis.
- [ ] Programação lista atividades completas e os três filtros combinam corretamente, inclusive esvaziando com estado vazio claro.
- [ ] A inscrição valida os campos, permite escolher atividade e modalidade, mostra confirmação com resumo e informa de forma explícita que a inscrição não foi enviada a um sistema real.
- [ ] Nenhum endereço, valor, data real, telefone, Instagram ou depoimento inventado aparece como dado confirmado; os provisórios estão marcados.
- [ ] Contato reúne FAQ, acessibilidade e canais, com WhatsApp tratado corretamente quando não configurado.
- [ ] O visual CMYK/risografia é coerente nas sete páginas, com magenta não dominante, Poppins aplicada e contraste legível.
- [ ] Imagens ilustrativas consistentes, com texto alternativo e sem atrasar a primeira prévia.
- [ ] Lint, checagem de tipos e verificação de SEO passam; títulos, descrições e Open Graph conferidos no HTML gerado; nenhuma chave de tradução não resolvida.
- [ ] O layout funciona de 360 px a desktop, com navegação por teclado e respeito a movimento reduzido.
