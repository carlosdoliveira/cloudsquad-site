---
title: "Como obter um certificado SSL Wildcard de graça"
description: "Introdução Você provavelmente precisou trabalhar em um ambiente de testes para configurações de ADFS ou uma aplicação web e se deparou com o fato de ser necessário utilizar um certificado SSL. Ao pesquisar preços..."
pubDate: 2018-08-15
updatedDate: 2018-09-23
slug: "certificado-ssl-wildcard-de-graca"
featureImage: "/images/wordpress/2018/05/logo-azure.png"
tags:
  - "Azure"
  - "Azure Web Apps"
draft: false
---

<!--kg-card-begin: html--><h1>Introdução</h1>
Você provavelmente precisou trabalhar em um ambiente de testes para configurações de ADFS ou uma aplicação web e se deparou com o fato de ser necessário utilizar um certificado SSL. Ao pesquisar preços encontrou certificados com um valor bastante proibitivo, certo? Nesse post quero apresentar como utilizar certificados wildcard (sim, para qualquer host) sem gastar um único centavo e em um método bem simples.
<h1>Requisitos</h1>
Para realizar este passo a passo, você precisará dos seguintes componentes:
<ul>
 	<li>Uma assinatura do Microsoft Azure Ativa;</li>
 	<li>Permissão para provisionar um plano básico no Azure App Service;</li>
 	<li>OpenSSL;</li>
 	<li>Domínio próprio registrado publicamente;</li>
</ul>
Para este laboratório, criei um aplicativo web no wordpress chamado http://www.testecloud.com.br e atualmente já está publicado e registrado.
<h2>Criando o certificado SSL</h2>
<ul>
 	<li>Acesse a página https://www.sslforfree.com/ e na página principal insira o seu domínio conforme a imagem abaixo:</li>
</ul>
<img loading="lazy" class="aligncenter size-large wp-image-1261" src="https://cloudsquad.blob.core.windows.net/content/2018/08/ssl-1-1024x238.png" alt="" width="800" height="186" sizes="(max-width: 800px) 100vw, 800px" />
<ul>
 	<li>Insira seu domínio desta maneira: <strong>*.dominio.com.br, dominio.com.br</strong>. Isso garantirá que não só os hosts do seu domínio, mas também a raiz dele, utilizem da mesma thumbprint na hora de configurar a bind do certificado;</li>
 	<li>Clique em <strong>Create Free SSL Certificate</strong>, em seguida, vá para o rodapé da página e clique em <strong>Manually Verify Domain;</strong><img loading="lazy" class="size-full wp-image-1262 aligncenter" src="https://cloudsquad.blob.core.windows.net/content/2018/08/ssl-2.png" alt="" width="993" height="268" sizes="(max-width: 993px) 100vw, 993px" /></li>
 	<li>Você receberá dois registros de DNS que deverão ser inseridos no seu DNS público. Insira os registros conforme informado. No meu caso estou, o gerenciamento é feito pelo Azure DNS.</li>
</ul>
Obtendo informação dos registros:

<img loading="lazy" class="aligncenter size-full wp-image-1263" src="https://cloudsquad.blob.core.windows.net/content/2018/08/ssl-3.png" alt="" width="999" height="494" sizes="(max-width: 999px) 100vw, 999px" />

Inserindo registros no meu DNS público (Clique aqui para ver como <a href="/azure/gerenciando-zonas-dns-com-azure-dns/" target="_blank" rel="noopener">gerenciar seu DNS no Azure</a>):

<img loading="lazy" class="aligncenter wp-image-1264 size-medium" src="https://cloudsquad.blob.core.windows.net/content/2018/08/ssl-4-300x276.png" alt="" width="300" height="276" sizes="(max-width: 300px) 100vw, 300px" />
<div class="info">

<strong>Observação</strong>:

Se vocês notarem eu deixei o TTL em 1 segundo. Isso acontece porque a próxima etapa exige a validação dos registros para ver se está tudo certo para a criação do certificado.

</div>
<ul>
 	<li>Clique em &#8220;Verify <strong>_acme-challenge.dominio.com.br</strong>&#8221; e você será direcionado para uma nova página que irá fazer uma checagem da propagação do DNS. Isso acontece porque primeiro você deve provar que você é dono do domínio o qual você quer obter o certificado SSL. Quando estiver propagado e replicado você verá uma tela mais ou menos assim:</li>
</ul>
<img loading="lazy" class="aligncenter size-full wp-image-1266" src="https://cloudsquad.blob.core.windows.net/content/2018/08/ssl-5.png" alt="" width="796" height="246" sizes="(max-width: 796px) 100vw, 796px" />
<ul>
 	<li>Ao receber esta tela está tudo certo, só clicar em <strong>Download SSL Certificate</strong></li>
 	<li>O conteúdo de cada certificado será mostrado na próxima tela e se você quiser, pode salvar os arquivos para utilização posterior. Ou então, mais facilmente, você pode baixar o certificado + chave privada por um arquivo zip. É só rolar a página mais para baixo e clicar em <strong>Download All SSL Certificate Files</strong>.</li>
</ul>
<img loading="lazy" class="aligncenter size-large wp-image-1267" src="https://cloudsquad.blob.core.windows.net/content/2018/08/ssl-6-1024x393.png" alt="" width="800" height="307" sizes="(max-width: 800px) 100vw, 800px" />
<ul>
 	<li>Pronto, terminamos a parte inicial de obter o certificado!</li>
</ul>
<div class="warn">

<strong>Importante</strong>:

Certificados SSL criado para um host específico têm validade de 90 dias. No entanto, certificados Wildcard têm validade de 60 dias. Sendo assim, recomendo que você se registre para ser notificado sobre a expiração do certificado SSL.

</div>
<h2>Convertendo o certificado e importando ao Web App</h2>
<h3>Converter o certificado</h3>
O primeiro ponto é, os web apps do Azure aceitam apenas arquivos .pfx e será necessário utilizar uma senha para tal. Utilize sua console bash porque nesta etapa vamos usar o OpenSSL para fazer esta conversão. Não vou abordar tanto sobre como abrir o bash ou abrir o OpenSSL então vou me restringir às etapas principais.
<ul>
 	<li>Pegue o arquivo zip e descompacte;</li>
 	<li>Acesse a pasta e você encontrará 3 arquivos: certificate.crt, private.key e ca_bundle.crt;</li>
 	<li>Abra o bash e insira este comando:</li>
</ul>
<pre class="toolbar:1 lang:default decode:true" title="Converter um certificado CER para PFX">openssl pkcs12 -export -out webappssl.pfx -inkey private.key -in certificate.crt -certfile ca_bundle.crt</pre>
<img loading="lazy" class="aligncenter size-full wp-image-1268" src="https://cloudsquad.blob.core.windows.net/content/2018/08/ssl-7.png" alt="" width="830" height="39" sizes="(max-width: 830px) 100vw, 830px" />
<ul>
 	<li>Defina uma senha para o seu certificado;</li>
 	<li>Confirme e o seu certificado estará pronto!</li>
</ul>
<h3>Importando o certificado no Aplicativo Web</h3>
Esta configuração funciona tanto para aplicativos web baseados em Windows ou Linux. O que você precisa se atentar é que para ter suporte ao SSL você deve usar um App Service na camada Básica ou superior.

<img loading="lazy" class="aligncenter size-medium wp-image-1271" src="https://cloudsquad.blob.core.windows.net/content/2018/08/ssl-8-198x300.png" alt="" width="198" height="300" sizes="(max-width: 198px) 100vw, 198px" />

Faça o Upload do SSL em <strong>Upload Certificate </strong>na blade SSL Settings.

<img loading="lazy" class="aligncenter size-large wp-image-1272" src="https://cloudsquad.blob.core.windows.net/content/2018/08/ssl-9-1024x523.png" alt="" width="800" height="409" sizes="(max-width: 800px) 100vw, 800px" />
<ul>
 	<li>Mantenha a opção Private certificate (.pfx)</li>
 	<li>Clique em Select a File para selecionar o arquivo .pfx e insira a senha que foi definida anteriormente.</li>
 	<li>Clique em <strong>Upload </strong>e o certificado será carregado para o WebApp</li>
 	<li>Se tudo der certo, você verá uma notificação de sucesso</li>
</ul>
<img loading="lazy" class="aligncenter size-full wp-image-1273" src="https://cloudsquad.blob.core.windows.net/content/2018/08/ssl-10.png" alt="" width="398" height="116" sizes="(max-width: 398px) 100vw, 398px" />

Depois de carregado, seu certificado SSL estará disponível no acervo do Azure, juntamente com a data de validade dele. Ele estará disponível na tela SSL Settings, próximo ao rodapé.

<img loading="lazy" class="aligncenter wp-image-1274" src="https://cloudsquad.blob.core.windows.net/content/2018/08/ssl-11.png" alt="" width="400" height="127" sizes="(max-width: 400px) 100vw, 400px" />

Na área <strong>Bindings</strong>, dentro do SSL Settings, nós vamos adicionar dois bindings: um para o host <strong>www.testecloud.com.br</strong> e outro para <strong>testecloud.com.br</strong>, desta forma, mesmo que os usuários utilizem a raiz do domínio, será utilizado o certificado.

<img loading="lazy" class="aligncenter size-full wp-image-1276" src="https://cloudsquad.blob.core.windows.net/content/2018/08/ssl-12.png" alt="" width="417" height="618" sizes="(max-width: 417px) 100vw, 417px" />

Em <strong>Hostname</strong>, selecione qual o host você deseja amarrar ao certificado. Em <strong>Private certificate Thumbprint</strong> Selecione o Thumbprint que aponta aos domínios <em>*.dominio.com.br</em> e <em>dominio.com.br</em>. Por fim, mantenha o <strong>SSL Type</strong> como <strong>SNI SSL</strong>.

Um último toque seria finalizar obrigando sempre utilizar protocolo HTTPS ao acessar seu aplicativo web. Vá para SSL Configuration e ative a configuração, conforme mostra a figura:

<img loading="lazy" class="aligncenter size-full wp-image-1277" src="https://cloudsquad.blob.core.windows.net/content/2018/08/ssl-13.png" alt="" width="712" height="232" sizes="(max-width: 712px) 100vw, 712px" />
<h2>Teste sua configuração</h2>
Para saber se deu certo, basta acessar a URL de seu webapp. Aparecendo a notificação de <strong>Seguro</strong> significa que seu aplicativo já está trabalhando com HTTPS

<img loading="lazy" class="aligncenter size-full wp-image-1278" src="https://cloudsquad.blob.core.windows.net/content/2018/08/ssl-14.png" alt="" width="248" height="36" />
<h1>Conclusão</h1>
Neste post vocês tiveram a oportunidade de criar gratuitamente um certificado SSL e publicá-lo em uma aplicação web hospedada no Azure. Claro que, por ser um certificado SSL Wildcard, você poderá utilizá-lo com várias outras situações e quis deixar esta como uma das formas.

Por hoje é só!<!--kg-card-end: html-->
