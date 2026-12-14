# Conecta IFSP Guarulhos

Site do projeto de extensão **Conecta IFSP Guarulhos: Aproximação Comunitária, Captação e Atendimento de Demandas Extensionistas**, do curso de Engenharia da Computação do IFSP Campus Guarulhos.

O projeto fortalece a relação entre o campus e a comunidade: divulga a instituição, escuta a sociedade, identifica demandas e desenvolve ações extensionistas para atendê-las. O [resumo completo](docs/resumo.md) está em `docs/`.

**Endereço:** https://g03.extencom.gru.br/

## Integrantes

- Gustavo Ribeira Correa
- Kaique Lodi Mignanelli
- Marcello Pilegi Costa
- Micaelly Pereira Nerys
- Pedro Henrique Andrade Oliveira
- Pedro Henrique Medeiros dos Passos

**Demandante:** [IFSP Campus Guarulhos](https://gru.ifsp.edu.br/)

## Tecnologias

HTML, CSS e JavaScript, sem dependências nem etapa de build.

## Executar localmente

```sh
python -m http.server 8000
```

Acesse http://localhost:8000.

## Estrutura

```text
css/estilo.css   estilos
docs/resumo.md   resumo do projeto
fontes/          fontes Bricolage Grotesque e Figtree
img/             imagens e ícone
js/site.js       navegação e animações de entrada
index.html       conteúdo da página
LICENSE          licença do código
robots.txt       regras para buscadores
sitemap.xml      mapa do site
```

## Adicionar a foto de um integrante

Salve a imagem em `img/` e inclua-a no `.retrato` correspondente, em `index.html`:

```html
<div class="retrato" data-iniciais="GL">
  <img src="img/nome.webp" width="600" height="1350" loading="lazy" alt="Foto de Nome">
</div>
```

## Licença

O código é distribuído sob a [licença MIT](LICENSE). Textos e imagens não estão incluídos na licença. As fontes seguem a [SIL Open Font License](fontes/OFL.txt).
