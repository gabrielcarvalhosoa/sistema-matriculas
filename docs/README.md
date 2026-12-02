# 📚 Documentação e Modelos UML

O enunciado pede que o repositório guarde **todas as versões produzidas dos modelos UML**. Por isso, cada versão fica em uma pasta própria dentro de `modelos/`, e nenhuma versão é apagada.

## Versões dos modelos

| Versão | Data | Etapa do enunciado | Resumo | Pasta |
|--------|------|--------------------|--------|-------|
| v1 | 30/11/2026 | Modelo de Análise | Versão inicial: casos de uso, histórias, classes, estados, dados, pacotes e componentes | [modelos/v1](./modelos/v1/README.md) |
| v2 | 01/12/2026 | Projeto Estrutural | Métodos ligados ao código, sequência do encerramento, triggers e permissões do banco, chave publishable, pacotes conferidos contra os imports | [modelos/v2](./modelos/v2/README.md) |
| **v3** ⭐ atual | 01/12/2026 | Implementação e correção dos diagramas | Mudanças das Fases 4 a 8, histórias cumpridas, sequência do acesso, pacotes idênticos ao grafo real de imports, tabela método → código conferida por script | [modelos/v3](./modelos/v3/README.md) |

Se o professor pedir ajustes depois da apresentação, eles entram numa **v4**, seguindo o mesmo processo.

## Como uma nova versão é criada

1. Copiar a pasta da versão atual: `modelos/vN` → `modelos/vN+1`.
2. Alterar **somente** a pasta nova. As versões anteriores ficam congeladas.
3. No `README.md` da pasta nova, preencher **"O que mudou em relação à versão anterior"**, com o motivo de cada mudança.
4. Exportar de novo as imagens da pasta `img/`.
5. Atualizar a tabela acima, os links do README principal e o histórico em [decisoes.md](./decisoes.md).
6. Fazer o commit e criar a tag `modelos-vN+1`.

Assim, na apresentação final, dá para abrir as versões lado a lado e mostrar o que mudou entre o modelo inicial e o código.

## Documento vivo

| Documento | Conteúdo |
|-----------|----------|
| [Decisões e regras de negócio](./decisoes.md) | Definições, interpretação do enunciado, regras RN01–RN10 e histórico de mudanças com a versão dos modelos afetada |
| [Roteiro de testes](./roteiro-de-testes.md) | Teste ponta a ponta manual, um bloco por história de usuário |
| [Roteiro da apresentação](./apresentacao.md) | Comparação modelo × código, evolução v1 → v3 e demonstração ao vivo |
