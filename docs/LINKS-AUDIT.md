# Revisão dos hiperlinks — 20/12/2026

Método: o ambiente de revisão não tem acesso direto à internet (os testes de abertura por HTTP falharam por falta de resolução de DNS). Por isso a checagem foi feita (1) por validação automática do código, (2) por busca na web, confirmando que a página existe e trata do assunto, e (3) por marcação clara do que **não** pôde ser aberto. **Recomenda-se clicar nos links marcados como “não confirmado” antes de publicar.**

## 1. Validação automática (todos aprovados)
- 31 URLs externas únicas, todas `https`, sem espaços e sem parâmetros de rastreamento.
- Todas as âncoras internas (`#...`) e destinos de navegação existem no HTML.
- Os 20 arquivos locais referenciados (`assets/…`, favicons) existem.
- Todo `target="_blank"` usa `rel="noopener noreferrer"`.
- `mailto:` e `wa.me` com formato válido.

## 2. Link quebrado informado no relatório
| Link | Situação |
|---|---|
| Secretaria de Cultura de Pernambuco (Torre Malakoff, 2015) | Removido da linha do tempo e da página de fontes. Não encontrei cópia ou endereço novo da matéria. **O texto do cartão de 2015 ficou sem fonte:** se você localizar a matéria, basta inserir o link de volta. |

## 3. Links trocados ou removidos
| Antes | Depois | Motivo |
|---|---|---|
| Blog da SECTI (Santa Filomena) | Diário de Pernambuco, “A caça aos meteoritos que revirou a vida em Santa Filomena” | Confirmado por busca; cita as reuniões entre órgãos de ciência e universidades (UFPE, UFRPE, Observatório Nacional). |
| — | Artigo científico sobre a chuva de Santa Filomena (repositório da UNESP) | Confirmado por busca; fonte científica sobre o mesmo evento. |
| Museu Itinerante (Serra do Magé) | Artigo da RELEA “O episódio da queda do meteorito Serra de Magé…” (DOI 10.37156/RELEA/2020.30.021) | Confirmado por busca; tema ensino de Astronomia, autoria ligada à UFRPE. |
| Agregador de registros de Alagoinha | Ficha científica do meteorito no Monnig Meteorite Collection (TCU) | O agregador não era fonte estável nem específica do tema. |
| Postagem do Facebook da UFRPE | Programação da Semana POP (PDF do INSA) | A postagem não era verificável e o próprio texto pedia conferência. O PDF foi localizado por busca. |
| Instagram com `?obrf=…` | `https://www.instagram.com/desvendandoceuaustral/` | Parâmetro de rastreamento removido (3 ocorrências). |

Os textos da seção “O céu também conta a história de cada lugar” foram ajustados para que cada afirmação tenha respaldo nas fontes novas (o trecho sobre “foguetes educativos e planetário móvel”, que dependia do link removido, saiu).

## 4. Links não confirmados nesta revisão (mantidos)
Não apareceram na busca e não puderam ser abertos aqui; devem ser testados manualmente:
- Blog `desvendandoufrpe.blogspot.com` (3 postagens de 2014) e `astronomiaufrpe.wixsite.com/desvendando` (2 links).
- `sigs.ufrpe.br` (notícia da UFRPE) e `ufrpe.br/notícias/semana-de-popularização-da-ciência-no-semiárido-chega-à-décima-edição/`.
- `alepe.pe.gov.br/2023/09/20/…` (ALEPE, 2023).
- 4 páginas de `gov.br/observatorio` (OASI) e o Google Drive do acervo.
- Instagram `@desvendandoceuaustral`.
- **Notícia da inauguração do Museu (`ufrpe.br/es/notícias/…`):** a notícia existe no portal da UFRPE (publicada em 13/05/2026, vista na página inicial), mas o endereço usa o prefixo `/es/` (versão em espanhol). Confira se abre; se não abrir, troque pelo endereço da versão em português.

## 5. Links do calendário 2027
As 10 fontes (Prefeitura do Recife, TRF5, Planalto, JFPE, IPMet/USP) foram copiadas do documento “Calendário de Feriados e Datas Especiais — Recife 2027”. Não foram abertas aqui.
