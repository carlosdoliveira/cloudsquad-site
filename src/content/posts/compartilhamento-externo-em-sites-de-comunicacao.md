---
title: "Compartilhamento externo em sites de comunicação"
description: "Quem usa o Sharepoint Online já está ciente de que os sites modernos têm trazido muito mais facilidade de uso no dia-a-dia. Além de ter o mesmo poder que o sharepoint já tem hoje, ele traz uma interface muito mais..."
pubDate: 2018-04-03
updatedDate: 2020-09-22
slug: "compartilhamento-externo-em-sites-de-comunicacao"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/04/logo-sharepoint.png"
tags:
  - "Office 365"
  - "Office 365 Powershell"
  - "Sharepoint Online"
draft: false
---

<!--kg-card-begin: html-->
<p>Quem usa o Sharepoint Online já está ciente de que os sites modernos têm trazido muito mais facilidade de uso no dia-a-dia. Além de ter o mesmo poder que o sharepoint já tem hoje, ele traz uma interface muito mais <em>user-friendly</em> que as versões clássicas.</p>



<div class="wp-block-image"><figure class="aligncenter"><img loading="lazy" width="1000" height="625" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/04/SharePoint-comm-sites-1.gif" alt="" class="wp-image-799"/></figure></div>



<p>De forma rápida e prática é possível criar sites de comunicação e sites de equipe e no novo modelo de sites do Sharepoint nós vemos uma grande melhoria na experiência com o usuário final.</p>



<!--more-->



<p>Pensando neste cenário vou mostrar para vocês como criar compartilhamento externo em sites de comunicação do Sharepoint.</p>



<div class="warning"><b>Atenção</b> Este recurso está disponível apenas para Powershell. Ainda não houve a implementação deste recuros via interface gráfica.</div>



<h1>Conectando ao Sharepoint Management Shell</h1>



<p>Inicialmente armazene algumas variáveis que servirão para nos conectar ao Shell do Sharepoint Online. Lembrando sempre que devemos abrir o powershell como administrador:</p>



<ul><li><code class="language-powershell">$orgName</code>: Este é o nome da sua empresa no Sharepoint Online</li><li><code class="language-powershell">$siteName</code>: Este é o nome do seu site neste formato &#8220;https://$orgName.sharepoint.com/sites/$siteName&#8221;</li></ul>



<h1>Mudar configurações de compartilhamento externo</h1>



<p>Agora que atribuímos todas as variáveis basta inserir o comando abaixo para habilitar o compartilhamento externo:</p>



<script src="https://gist.github.com/carlosdoliveira/895c770d3fe79f806ad11a593fe310a0.js"></script>



<h1>Como saber se deu certo?</h1>



<p>Bem simples, vamos usar um cmdlet que vai nos trazer o Título do site, Owner do site e status de compartilhamento:</p>



<script src="https://gist.github.com/carlosdoliveira/895c770d3fe79f806ad11a593fe310a0#file-enableexternalsharingsharepointonline-ps1-L10"></script>



<pre class="EnlighterJSRAW" data-enlighter-language="generic" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">Get-SPOSite -Identity https://$orgName.sharepoint.com/sites/$siteName | Select-Object Title,Owner,SharingCapability</pre>



<p>O output será algo mais ou menos assim:</p>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/04/Capturar.png" alt=""/></figure></div>



<p>A partir de agora, é bem simples, basta acessar Site do Sharepoint que você acabou de configurar e você vai notar que o compartilhamento poderá ser feito publicamente.</p>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/04/Capturar-1.png" alt=""/></figure></div>



<h1>Conclusão</h1>



<p>Pessoal, neste post vocês viram como habilitar compartilhamento externo de um site de comunicações do Sharepoint. Ainda é um processo que só pode ser feito por powershell mas o resultado é realmente satisfatório.</p>



<p>Vejo vocês nos próximos posts!</p>
<!--kg-card-end: html-->
