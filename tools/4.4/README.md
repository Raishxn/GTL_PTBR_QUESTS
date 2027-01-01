# GregTech Leisure Enhanced 4.4 — localização candidata

Esta pasta contém somente fontes de localização, auditoria e o montador local; nenhum JAR ou modpack original no Git. A mantenedora confirmou autorização dos criadores para disponibilizar os pacotes completos em 01/01/2027. [4.4 RC1 — cliente e servidor](https://github.com/Raishxn/GTL_PTBR_QUESTS/releases/tag/gtl-enhanced-4.4-rc1). Projeto de tradução comunitária não oficial, com créditos aos criadores do modpack e addons. Não substitui a 4.0.2 estável nem a 4.2 RC1.

## Versões exatas

- Minecraft 1.20.1, Forge 47.4.16, Java 21 (classes major 65 no Enhancedcore).
- Arquivo original GregTech Leisure Enhanced 4.4, Enhancedcore 7.8.24, GTLCore 1.2.3.4-fix2, GTMAdvancedHatch 0.1.10 fix11-Enhanced.
- GTL-EL 0.2.13 e HK3GTL 1.4.17-fix1 fornecidos pelo usuário. A 4.4 é declarada compatível nos dados de origem destes mods.
- **Não use o antigo hk3gtl-quest-relay 1.0.1:** exige HK3 1.4.14–1.4.15; a partir de HK3 1.4.16, o suporte já vem integrado e o próprio changelog determina remover o patch separado.
- GTL-Supb 5.9.2 e Configuration não foram incluídos nesta candidata. Não foram fornecidas versões novas nem feita validação funcional deles para 4.4.
- Os addons GTL-EL e HK3GTL são declarados All Rights Reserved. Use os arquivos originais autorizados pelo autor. O montador local não os baixa ou distribui.

## Montagem privada do cliente

Faça o download autorizado do modpack 4.4 e dos dois addons nos canais dos autores. Os hashes exatos constam de source-inventory.json. Com Python 3.11+ e a raiz deste repositório como diretório de trabalho, use:

```bash
python tools/4.4/apply_localization.py --pack "GregTech Leisure-增强版 4.4.zip" --gtlel GTL-EL-0.2.13.jar --hk3gtl hk3gtl-1.4.17-fix1.jar --locale pt_br --output GTLE-4.4-pt_br.mrpack
```

(Substitua o caminho do pacote original pela localização real no seu computador.) Os idiomas disponíveis são pt_br, en_us e zh_cn. Para verificar apenas as três entradas originais, substitua --output por --verify-inputs. O arquivo de saída não deve existir. Importe o MRPACK em nova instância no Prism, Java 21, e faça backup do save antes de migrar.

Os templates GTL-EL e HK3 são injetados somente nas entradas SNBT correspondentes dos JARs fornecidos, mantendo todos os demais dados. Não copie templates diretamente para a pasta de capítulos: o addon escolhe/gera os ramos dinamicamente. Os recursos de idioma em resourcepack-src são complementares: as traduções não abrangem todos os nomes e interfaces. Não alteram receitas nem código.

## Validação estática

- 50 arquivos SNBT por idioma (32 base, 1 GTL-EL, 17 HK3GTL), 5.446 campos de texto por idioma; 5.523 IDs de objetos FTB, sem duplicações detectadas. Comparados todos os caracteres não textuais após mascarar somente campos localizáveis.
- 280 textos distintos novos/alterados revisados PT/EN (nomes próprios de créditos preservados); dois campos de créditos mantêm nomes chineses. A revisão 4.2 já continha alterações editoriais de formatação e descrição, preservadas quando a fonte continua idêntica.
- Tooltips novos/alterados dos mods auditados abrangidos; toda chave sem tradução PT-BR conserva o fallback nativo. A interface de produção passiva, ME Ore Center, Pattern Generator e os novos textos dos addons têm revisão adicional; não se afirma tradução completa de todas as interfaces.
- O código do addon nunca é executado pelo montador; nenhuma instância ou mundo é modificado.
## Validação do servidor dedicado PT-BR

Três testes executados em ambiente privado isolado, Java 21 / Forge 47.4.16, sem conexão externa, heap máximo de 6 GiB:

| Teste | Tempo total | Done | Resultado |
| --- | ---: | ---: | --- |
| Mundo normal novo | 49,2 s | 4,585 s | PASS |
| Reabrir mundo normal | 39,9 s | 0,853 s | PASS |
| Mundo Skyblock novo | 48,3 s | 8,517 s | PASS |

Os três testes registraram 62.892 receitas, 3 grupos, 39 capítulos, 2.179 quests e 7 tabelas de recompensas. Saída normal após save-all e stop, todas as dimensões salvas, zero erros fatais; oito scripts KubeJS carregaram sem erros. Os 50 SNBT gerados têm 5.533 IDs de objetos distintos, sem duplicação ou erros de parsing. Os geradores normal e Skyblock foram confirmados pelo level.dat; as quests PT-BR dos dois addons foram geradas.

**Limites:** houve avisos não fatais de alvos antigos de mixin GTLAdditions, duas receitas Avaritia com fallback para vanilla, acesso a classes de cliente em servidor e um arquivo de cliente ignorado pelo Forge. Verificar a funcionalidade das máquinas/receitas antes de versão estável. Cliente gráfico, multiplayer autenticado, migração de saves existentes e servidores EN/ZH ainda não foram testados. Veja [runtime-validation.json](runtime-validation.json).

### English

Unofficial community localization prerelease; full bundles are available in the associated GitHub release. The local assembly tool requires the exact user-provided original archives, verifies SHA-256, applies only locale-specific text/template assets and leaves upstream files unchanged. Java 21 is required. Remove the obsolete separate HK3 relay patch, now built into HK3GTL. Three isolated PT-BR dedicated server smoke tests passed: new normal world, reopening and new Skyblock world. Full gameplay/client/authenticated multiplayer and EN/ZH runtime tests remain outstanding; redistribution permission for the bundles was confirmed by the localization maintainer on 2027-01-01.

### Chinês original

A variante zh_cn preserva as quests e os addons originais, seleciona zh_cn no cliente e não inclui um resourcepack de tradução.
