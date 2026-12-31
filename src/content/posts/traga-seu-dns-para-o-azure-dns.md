---
title: "Traga seu DNS para o Azure DNS"
description: "Fala pessoal, como estão? Neste post vou mostrar um dos serviços mais bacanas no Azure que é o gerenciamento de DNS. Sim, usar o próprio Azure para resolver seus hosts. Vamos lá!O que você precisa saber..."
pubDate: 2018-06-27
updatedDate: 2020-02-17
slug: "traga-seu-dns-para-o-azure-dns"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/05/logo-azure.png"
tags:
  - "Azure"
  - "Networking"
draft: false
---

<!--kg-card-begin: html-->Fala pessoal, como estão?

Neste post vou mostrar um dos serviços mais bacanas no Azure que é o gerenciamento de DNS. Sim, usar o próprio Azure para resolver seus hosts. Vamos lá!
<h2>O que você precisa saber</h2>
Primeiramente, entenda que este é um serviço gerenciado. Isso quer dizer que existem coisas que você pode e coisas que você não pode mexer.
<h3>O que posso fazer?</h3>
A resposta rápida é: praticamente tudo. Mas detalhando um pouco, podemos dizer que o Azure DNS pode:
<ul>
 	<li>Criar zonas diretas;</li>
 	<li>Criar zonas inversas;</li>
 	<li>Mapear zonas privadas (disponível em public preview);</li>
 	<li>Servir de Name Server (para que você crie os apontamentos&nbsp;TXT,&nbsp; A, AAAA, CNAME, SRV, etc.</li>
</ul>
<h3>O que não posso fazer?</h3>
<ul>
 	<li>Comprar um registro de domínio;</li>
 	<li>Utilizar DNSSEC (Hoje é possível <a href="https://feedback.azure.com/forums/217313-networking/suggestions/13284393-azure-dns-needs-dnssec-support" target="_blank" rel="noopener noreferrer">apoiar a implantação deste recurso aqui</a>)</li>
</ul>
<h2>Criando sua zona DNS</h2>
Vamos botar um pouco de mão na massa. para criar sua zona é realmente bastante simples. Utilizando Azure CLI nós iremos inserir este comando:
<pre data-line="1"><code class="language-bash">az network dns zone create --resource-group &lt;grupo de recursos&gt; --name &lt;nome da sua zona&gt; --output jsonc</code></pre>
Em meu exemplo deixarei desta forma:
<pre data-line="1"><code class="language-bash">az network dns zone create --resource-group dns-demo --name cloudengineers.com.br --output jsonc</code></pre>
O resultado será este:

<img loading="lazy" class="aligncenter size-large wp-image-1195" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/06/azuredns-4-1024x370.png" alt="" width="800" height="289" sizes="(max-width: 800px) 100vw, 800px" />

Veja a chave &#8220;nameServers&#8221;. São aquelas informações que serão usadas para poder garantir a resolução de nomes utilizando o serviço. É provável que seus name servers sejam diferentes. Anote estes nomes e vamos para a próxima etapa.
<h2>Vincular seu domínio existente a uma zona do Azure DNS</h2>
Agora vem uma parte legal, uma das principais vantanges do Azure DNS é a liberdade em poder criar registros, como num servidor DNS local. Você pode definir diversos tipos diferentes de registros assim como TTLs extremamente baixos como 1 segundo, para testes/validações.

Para que você torne o Azure DNS sua zona padrão de DNS é necessário apontar os Name Servers (NS) de seu Registrar para o serviço. No exemplo a seguir eu vou transferir a zona DNS do Registro.BR para o Azure DNS, mas o mesmo se aplica independente do seu provedor.

Na página do seu registrador, verifique todos os domínios e selecione aquele que você quer levar para o Azure.

<img loading="lazy" class="aligncenter size-large wp-image-1186" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/06/azuredns-2-1024x196.png" alt="" width="800" height="153" sizes="(max-width: 800px) 100vw, 800px" />

Agora você deve navegar até a área de edição do Name Server.

<img loading="lazy" class="aligncenter size-large wp-image-1187" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/06/azuredns-3-1024x207.png" alt="" width="800" height="162" sizes="(max-width: 800px) 100vw, 800px" />

Agora nós vamos inserir o que vimos durante a criação da zona DNS. Insira preferencialmente os 4 registros apresentados e salve as alterações.

<img loading="lazy" class="aligncenter size-full wp-image-1196" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/06/azuredns-5.png" alt="" width="669" height="489" sizes="(max-width: 669px) 100vw, 669px" />

Se você tiver inserido corretamente os registros, este será seu resultado final:

<img loading="lazy" class="aligncenter size-full wp-image-1197" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/06/azuredns-6.png" alt="" width="757" height="270" sizes="(max-width: 757px) 100vw, 757px" />

Uma vez feito estes passos você terá seu DNS diretamente pelo azure!
<h2>Criando seus próprios registros</h2>
Neste último passo, nós podemos passar para a interface gráfica do Azure para o gerenciamento. Nós vamos criar um registro simples apontando o host <strong>www.</strong>cloudengineers.com.br para&nbsp;<strong>www.cloudsquad.com.br</strong>.

Usando o comando&nbsp;<code class="language-bash">az network dns record-set --help</code> nós descobrimos todos os registros possívels de serem adicionados. Em nosso caso usaremos um registro <strong>cname</strong>.

<img loading="lazy" class="aligncenter size-full wp-image-1198" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/06/azuredns-7.png" alt="" width="539" height="363" sizes="(max-width: 539px) 100vw, 539px" />

Agora, basta adicionar o comando correto para adicionar um registro CNAME usando o exemplo:
<p data-line="1"><code class="language-bash">az network dns record-set cname set-record -g &lt;Grupo de Recursos&gt; -z &lt;zona DNS&gt; -n &lt;host&gt; -c &lt;valor&gt; --output jsonc</code>
Assim como você cria um registro definindo um nome de Host e um valor para este host vamos criar da mesma forma. No meu caso fica assim:</p>

<pre data-line="1"><code class="language-bash">az network dns record-set cname set-record -g dns-demo -z cloudengineers.com.br -n www -c www.cloudsquad.com.br --output jsonc</code></pre>
<p data-line="1">O resultado final é o apontamento concluído com sucesso pelo output a seguir:
<img loading="lazy" class="aligncenter size-large wp-image-1200" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/06/azuredns-8-1024x242.png" alt="" width="800" height="189" sizes="(max-width: 800px) 100vw, 800px" />
Tem dúvida se o registro terminou de propagar? Minha dica é usar a página <a href="https://dnschecker.org" target="_blank" rel="noopener noreferrer">DNS Checker</a>, que consegue validar a propagação do seu domínio.</p>

<h2 data-line="1">Conclusão</h2>
Neste post você aprendeu a criar sua zona de DNS no Azure, além de trazer seu domínio e criar registros, tudo de forma simples através de linha de comando. Obrigado e nos vemos em breve!

&nbsp;<!--kg-card-end: html-->
