---
title: "Adicionando um domínio ao Office 365"
description: "Ter seu e-mail funcionando em um ambiente gerenciado traz muitas vantagens e, no Office 365 não é muito diferente. Pensando nisso, é extremamente importante que seu sistema de e-mails funcione enquanto estiver usando..."
pubDate: 2017-11-20
updatedDate: 2018-08-17
slug: "adicionando-um-dominio-ao-office-365"
featureImage: "/images/wordpress/2017/11/office365-post.png"
tags:
  - "Exchange Online"
  - "Office 365"
draft: false
---

<!--kg-card-begin: html-->Ter seu e-mail funcionando em um ambiente gerenciado traz muitas vantagens e, no Office 365 não é muito diferente. Pensando nisso, é extremamente importante que seu sistema de e-mails funcione enquanto estiver usando um domínio personalizado.

Esteja você usando o Office 365 pela primeira vez ou queira você migrar de um provedor existente para a Microsoft recomendo muito ler o conteúdo abaixo.
<h1><!--more-->Requisitos</h1>
Antes de mais nada é extremamente importante que você tenha uma assinatura ativa do Office 365. Se você não tem uma conta, fique tranquilo, a Microsoft oferece um período de 30 dias gratuitamente para você ter acesso a uma assinatura de teste. Você pode ganhar uma assinatura <a href="https://go.microsoft.com/fwlink/p/?LinkID=510938&amp;culture=en-US&amp;country=US">aqui</a>.

Bom, vamos ao que interessa.
<h1>Confirmação de posse do domínio</h1>
Para iniciarmos, precisamos entrar no nosso painel de administrador do Office 365, então, vamos para <a href="https://portal.office.com/adminportal/home">o centro de administração do Office 365</a>.

<img loading="lazy" class="aligncenter wp-image-369 size-large" src="https://cloudsquad.blob.core.windows.net/content/2017/11/1-1024x497.png" alt="" width="800" height="388" sizes="(max-width: 800px) 100vw, 800px" />

Agora que estamos no domínio, entraremos em <strong>Configurações</strong> &gt; <strong>Domínios</strong>.

<img loading="lazy" class="aligncenter wp-image-371 size-large" src="https://cloudsquad.blob.core.windows.net/content/2017/11/2-1024x497.png" alt="" width="800" height="388" sizes="(max-width: 800px) 100vw, 800px" />

Clique em <strong>+ Adicionar Domínio</strong>.

<img loading="lazy" class="aligncenter wp-image-373 size-full" src="files.cloudsquad.com.br/wordpress/2017/11/3.png" alt="" width="941" height="613" sizes="(max-width: 941px) 100vw, 941px" />

Insira o domínio que você deseja adicionar e vá para <strong>avançar</strong>.

Depois de avançar, você deve confirmar a posse do domínio em seu provedor de DNS usando o registro TXT mostrado na tela.

<img loading="lazy" class="aligncenter wp-image-377 size-medium" src="https://cloudsquad.blob.core.windows.net/content/2017/11/4-300x227.png" alt="A imagem mostra a tela de confirmação com o registro TXT. Há uma lista com os seguintes itens: nome TXT: @; Valor TXT: MS=ms73878346; TTL: 3600" width="300" height="227" sizes="(max-width: 300px) 100vw, 300px" />

Para finalizar a confirmação de posse, após inserir os registros TXT, basta clicar em <strong>verificar</strong>.
<h1>Configurando os demais registros de DNS</h1>
Certo, agora que você já está com o seu domínio verificado, você pode dar continuidade na criação dos demais registros de DNS. É importante lembrar que o ideal é fazer isso apenas em uma das situações abaixo:
<ul>
 	<li>Você está adquirindo seu domínio agora e é a primeira vez que você vai usar seus serviços de e-mail nele; ou</li>
 	<li>Você já migrou o conteúdo de seu e-mail para o Office 365 e agora precisa fazer a virada para concluir as configurações.</li>
</ul>
<div class="info">

<b>Dica:</b>
Agora que você configurou o seu domínio, você já pode adicionar e gerenciar usuários via Powershell, usando este domínio verificado. Eu tenho um tópico em que dou mais detalhes sobre as configurações e você pode por dar uma lida nele caso já queira fazer isso agora: <a href="http://40.114.112.45/2016/01/25/gerenciamento-do-office-365-via-powershell/" target="_blank" rel="noopener">Gerenciamento do Office 365 pelo Powershell</a>.

</div>
&nbsp;

Clicando em <strong>Avançar</strong>, você deve selecionar a opção <b>Vou adicionar os registros DNS por conta própria</b>.

<img loading="lazy" class="aligncenter wp-image-444 size-full" src="https://cloudsquad.blob.core.windows.net/content/2017/11/add-domain-6.png" alt="" width="953" height="572" sizes="(max-width: 953px) 100vw, 953px" />

Agora vem a parte interessante porque vamos precisar criar os registros no nosso servidor de DNS. Cada sistema funciona de uma forma diferente, então é interessante entrar em contato com seu provedor para ver as formas corretas de criação. O que vou passar aqui são quais registros precisam ser direcionados e para onde precisam ser apontados.
<h3>Exchange Online</h3>
<div style="overflow-x: auto;">
<table style="width: 100%;">
<tbody>
<tr>
<th>Tipo</th>
<th>Prioridade</th>
<th>Nome do host</th>
<th>Valor (endereçamento)</th>
<th>TTL (segundos)</th>
</tr>
<tr>
<td>MX</td>
<td>0</td>
<td>@</td>
<td>valorPresenteNoPortal.mail.protection.outlook.com
(Por exemplo: cloudsquad-com-br.mail.protection.outlook.com)</td>
<td>3600</td>
</tr>
<tr>
<td>TXT</td>
<td>&#8211;</td>
<td>@</td>
<td>v=spf1 include:spf.protection.outlook.com -all</td>
<td>3600</td>
</tr>
<tr>
<td>CNAME</td>
<td>&#8211;</td>
<td>Autodiscover</td>
<td>Autodiscover.outlook.com</td>
<td>3600</td>
</tr>
</tbody>
</table>
</div>
<h3>Skype for Business</h3>
<div style="overflow-x: auto;">CNAME&#8212;&#8211;3600sipsipdir.online.lync.com
<table style="width: 90%;">
<tbody>
<tr>
<th>Tipo</th>
<th>Serviço</th>
<th>Protocolo</th>
<th>Porta</th>
<th>Peso</th>
<th>Prioridade</th>
<th>TTL (segundos)</th>
<th>Nome</th>
<th>Valor</th>
</tr>
<tr>
<td>SRV</td>
<td>_sip</td>
<td>_tls</td>
<td>443</td>
<td>1</td>
<td>100</td>
<td>3600</td>
<td>@</td>
<td>sipdir.online.lync.com</td>
</tr>
<tr>
<td>SRV</td>
<td>_sipfederationtls</td>
<td>tcp</td>
<td>5061</td>
<td>1</td>
<td>100</td>
<td>3600</td>
<td>@</td>
<td>sipfed.online.lync.com</td>
</tr>
<tr>
<td>CNAME</td>
<td>&#8211;</td>
<td>&#8211;</td>
<td>&#8211;</td>
<td>&#8211;</td>
<td>&#8211;</td>
<td>3600</td>
<td>lyncdiscover</td>
<td>webdir.online.lync.com</td>
</tr>
</tbody>
</table>
</div>
<h3>Mobile Device Management</h3>
<div style="overflow-x: auto;">
<table>
<tbody>
<tr>
<th>Tipo</th>
<th>Prioridade</th>
<th>Host</th>
<th>Valor</th>
<th>TTL (segundos)</th>
</tr>
<tr>
<td>CNAME</td>
<td>&#8211;</td>
<td>enterpriseregistration</td>
<td>enterpriseregistration.windows.net</td>
<td>3600</td>
</tr>
<tr>
<td>CNAME</td>
<td>&#8211;</td>
<td>enterpriseenrollment</td>
<td>enterpriseenrollment.manage.microsoft.com</td>
<td>3600</td>
</tr>
</tbody>
</table>
</div>
<h3>Registros Adicionais do Office 365</h3>
<div style="overflow-x: auto;">
<table style="width: 90%;">
<tbody>
<tr>
<th>Tipo</th>
<th>Prioridade</th>
<th>Host</th>
<th>Valor</th>
<th>TTL (segundos)</th>
</tr>
<tr>
<td>CNAME</td>
<td>&#8211;</td>
<td>msoid</td>
<td>clientconfig.microsoftonline-p.net</td>
<td>3600</td>
</tr>
</tbody>
</table>
</div>
Sim, é trabalhoso, mas acredite, vale a pena no final! Depois de configurar estes registros em seu provedor de DNS, basta aguardar o período de propagação dele para que você já comece a receber e-mails pelo Office 365.
<div class="info"><strong>Dica:</strong>
Normalmente o tempo de replicação do DNS é de até 72 horas, mas você pode saber o andamento da validação do seu domínio. A página <a href="https://dnschecker.org/">DNS Checker</a> faz uma análise do domínio que você quer pesquisar com base nos registros que você está procurando.
Para saber se o serviço de e-mail já está operacional, entre na página, digite seu domínio e selecione por &#8220;MX&#8221; nos tipos de domínio. A página mostra para você se já está propagado ou não e é uma ótima ferramenta para fazer este tipo de validação!</div>
<h1>Conclusão</h1>
Neste tópico você aprendeu a configurar seu domínio no Office 365. Este é um passo crucial para começar a usar a ferramenta na nuvem uma vez que você tem mais liberdade para poder gerenciar seus usuários, suas ativações, e garantir que sua organização seja mais produtiva com esta excelente plataforma.
Nos próximos tópicos vamos abordar outras features bem interessantes da ferramenta e em breve ensinaremos <b>como migrar seus e-mails para o Office 365</b>.

Nos vemos em breve!<!--kg-card-end: html-->
