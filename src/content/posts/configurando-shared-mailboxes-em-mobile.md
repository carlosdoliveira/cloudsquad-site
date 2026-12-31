---
title: "Configurando Shared Mailboxes em Mobile"
description: "Muita gente não sabe, mas oficialmente a Microsoft não dá suporte à configuração de caixas de correio compartilhadas e isso pode complicar muitos projetos em que a estratégia é Mobile First. Depois de muito procurar..."
pubDate: 2018-06-19
updatedDate: 2019-01-04
slug: "configurando-shared-mailboxes-em-mobile"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2017/12/logo-exchange.png"
tags:
  - "Exchange Online"
  - "Office 365"
draft: false
---

<!--kg-card-begin: html-->Muita gente não sabe, mas oficialmente a Microsoft não dá suporte à configuração de caixas de correio compartilhadas e isso pode complicar muitos projetos em que a estratégia é <em>Mobile First</em>.

Depois de muito procurar finalmente encontrei uma forma de criar uma conexão estável com caixas de correio compartilhada, mas exige uma certa criatividade para funcionar. Vamos aprender neste tópico como realizar as configurações necessárias para conectar sua caixa de correio compartilhada em seu celular/tablet.

<!--more-->

A primeira coisa a se levar em consideração é que esta configuração é feita via IMAP. Ou seja, depois de configurado <strong>apenas os e-mails estarão disponíveis para acesso no celular</strong>. Informações como Contatos ou Calendário <strong>não serão sincronizadas</strong>.

Tendo isso em mente vamos iniciar nossa configuração.
<h3>Configuração no iOS</h3>
<h4>Informações de Conta</h4>
<ul>
 	<li>Nome da conta: <mark>&lt;Defina com o nome que você quiser&gt;</mark> (ex: Cloudsquad &#8211; Contato)</li>
 	<li>E-mail: cx.compartilhada@dominio.com.br (ex: contato@cloudsquad.cm.br)</li>
</ul>
<h4>Informações de Servidor de Entrada (IMAP)</h4>
<ul>
 	<li>Servidor de entrada: outlook.office365.com</li>
 	<li>Usuario: usuario@dominio.com.br/cx.compartilhada (ex: carlos.oliveira@40.114.89.154/contato)</li>
 	<li>Senha: <mark>SuaSenhaDeUsuario</mark></li>
</ul>
<h4>Informações do servidor de saida (SMTP)</h4>
<ul>
 	<li>Servidor de saída: smtp.office365.com:587</li>
 	<li>Usuario: usuario@dominio.com.br (ex: carlos.oliveira@40.114.89.154)</li>
 	<li>Senha: <mark>SuaSenhaDeUsuario</mark></li>
</ul>

<hr />

<h3></h3>
<h3>Configurações no Android</h3>
<h4>Informações de Conta</h4>
<ul>
 	<li>Nome da conta: <mark>&lt;Defina com o nome que você quiser&gt;</mark> (ex: Cloudsquad &#8211; Contato)</li>
 	<li>E-mail: cx.compartilhada@dominio.com.br (ex: contato@cloudsquad.cm.br)</li>
</ul>
<h4>Informações de Servidor de Entrada (IMAP)</h4>
<ul>
 	<li>Servidor de entrada: outlook.office365.com</li>
 	<li>Usuario: usuario@dominio.com.br/cx.compartilhada (ex: carlos.oliveira@40.114.89.154/contato)</li>
 	<li>Senha: <mark>SuaSenhaDeUsuario</mark></li>
</ul>
<h4>Informações do servidor de saida (SMTP)</h4>
<ul>
 	<li>Servidor de saída: smtp.office365.com</li>
 	<li>Usuario: usuario@dominio.com.br (ex: carlos.oliveira@40.114.89.154)</li>
 	<li>Senha: <mark>SuaSenhaDeUsuario</mark></li>
</ul>
<h2>Considerações finais</h2>
É um processo chato de fazer porque você precisa se atentar, principalmente em relação à configuração do SMTP no iOS, já que você deve especificar a porta 587 durante a configuração do servidor de saída. O pior de tudo é que caso alguma configuração esteja incorreta o aplicativo não dá mensagens consistentes avisando do erro, então preste bem atenção.

Por último, mas não menos importante, certifique-se de que o usuário primário, que vai ter acesso à caixa de correio compartilhada, possui as permissões corretas de delegação (<strong>Manage and Read</strong> e <strong>Send As</strong>). Eu pretendo inserir um post falando sobre como realizar esta configuração e criarei um link aqui para isso.
<h2>Conclusão</h2>
Neste post você aprendeu a configurar uma caixa de correio compartilhada em dispositivos móveis.

Até logo e nos vemos em breve!<!--kg-card-end: html-->
