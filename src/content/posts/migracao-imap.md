---
title: "Migração IMAP com o Office 365"
description: "Migrar uma plataforma de e-mail é sempre um desafio para a TI e temos que concordar que toda mudança é recebida com muita resistência por parte dos usuários. Pensando neste cenário, quero falar com um pouco sobre..."
pubDate: 2017-12-05
updatedDate: 2018-06-08
slug: "migracao-imap"
featureImage: "/images/wordpress/2017/12/logo-exchange.png"
tags:
  - "Exchange Online"
  - "Office 365"
draft: false
---

<!--kg-card-begin: html-->Migrar uma plataforma de e-mail é sempre um desafio para a TI e temos que concordar que toda mudança é recebida com muita resistência por parte dos usuários.

Pensando neste cenário, quero falar com um pouco sobre migração IMAP de <strong>qualquer</strong> plataforma de e-mail e como garantir que o impacto para seus usuários seja o menor possível.
<div class="warning"><strong>Atenção:</strong>
Tenha em mente que a plataforma de origem precisa ter suporte para IMAP, caso contrário, sua migração <strong>irá falhar</strong> usando este método.</div>
Isto posto, vamos entrar mais a fundo sobre como funciona uma migração IMAP
<h1>Informações a serem consideradas</h1>
Algumas limitações devem ser consideradas ao realizar uma migração IMAP:
<ul>
 	<li>Você pode migrar somente itens em uma caixa de entrada de usuário ou em outras pastas de email. Este tipo de migração <strong>não migra contatos, itens de calendário ou tarefas</strong>.</li>
 	<li>Você pode migrar um máximo de 500.000 itens da caixa de correio de um usuário (os emails são migrados do mais recente para o mais antigo).</li>
 	<li>O tamanho máximo de email que você pode migrar é de 35 MB.</li>
 	<li>Se você limitou as conexões ao seu sistema de email de origem, é uma boa ideia aumentá-las para melhorar o desempenho da migração. Limites de conexão comuns incluem total de conexões cliente/servidor, conexões por usuário e conexões de endereço IP no servidor ou no firewall.</li>
</ul>
<h1>Impacto da migração para os usuários</h1>
Para migrar os e-mails é necessário ter acesso à caixa de correio de cada usuário. Você pode conseguir isto de duas formas:
<ul type="circle">
 	<li>Obter acesso a usuário e senha de acesso;</li>
 	<li>Obter acesso por meio de uma conta de administrador.</li>
</ul>
Se você tiver acesso como administrador às caixas de correio, pode ficar tranquilo, não há impacto para os usuários. Caso contrário, uma forma de poder migrar o conteúdo será alterar todas as senhas de usuários para algum padrão e informá-los previamente sobre esta mudança.

Planejar um bom plano de comunicação é essencial para que todas as partes interessadas entendam em que pé está o projeto. Certamente, se os usuários não souberem qual a nova senha de seu e-mail, eles não poderão acessá-lo.
<h1>Como funciona a migração IMAP?</h1>
Podemos resumir uma migração IMAP com base na imagem abaixo:

<img loading="lazy" class="aligncenter" src="https://support.content.office.net/pt-br/media/9520806b-91a5-4a1a-ac9c-9cd1a3964ebc.png" alt="Processo para uma migração de email IMAP" width="821" height="662" />
<div class="info"><strong>Antes de iniciar:</strong> Crie os usuários no Office 365 e atribua uma licença para eles. É obrigatório que os usuários tenham uma licença válida de e-mail. Não tem uma licença ainda? <a href="https://go.microsoft.com/fwlink/p/?LinkID=510938&amp;culture=en-US&amp;country=US">Você pode criar uma conta trial</a> para conduzir uma prova de conceito (POC).</div>
Agora, basta seguir a lista abaixo:
<ol type="1">
 	<li style="list-style-type: none">
<ol type="1">
 	<li> Prepare os sistema IMAP de origem e obtenha as informações de servidor IMAP, porta além de usuário administrativo.</li>
</ol>
</li>
</ol>
Para diminuir esforço, adicione seu domínio ao office 365 e faça uma confirmação de posse dele. <a href="http://40.114.112.45/2017/11/20/adicionando-um-dominio-ao-office-365/">Eu tenho um outro post</a> onde mostro como você pode fazer esta verificação via interface gráfica.
<ol type="1">
 	<li style="list-style-type: none">
<ol type="1">
 	<li>Comunicar alterações aos usuários.</li>
</ol>
</li>
</ol>
É importante que os usuários saibam como esta migração pode afetá-los. Sendo assim desenvolva e execute um plano de migração com tarefas que devam ser feitas antes, durante e após a migração.
Por exemplo:
<em>Digamos que você está encarregado em comunicar aos usuários sobre os impactos para uma futura migração IMAP. Ao utilizar o novo Office 365 todos os usuários deverão configurar o novo outlook. Tanto o time de suporte precisa saber quando suas ações devem ser tomadas como os próprios usuários. Desta forma, ao alinhar a expectativa todos esperarão que numa futura data X, a equipe de suporte irá reconfigurar o e-mail.</em>
<ol type="1">
 	<li style="list-style-type: none">
<ol type="1">
 	<li>Configurar credenciais de administrador ou obter ou redefinir senhas de email de usuários.</li>
</ol>
</li>
</ol>
Obtenha as credenciais do administrador para não gerar impacto aos usuários, ou realize o reset de senhas para um padrão que permita a migração IMAP. Mais acima explicamos o impacto ao usuário em ambos cenários.
<ol type="1">
 	<li style="list-style-type: none">
<ol type="1">
 	<li>Você deve criar uma lista de caixas de correio para migrar (arquivo CSV);</li>
</ol>
</li>
</ol>
As instruções de migração começam a partir do Centro de administração do Exchange, e você precisa criar um arquivo CSV que liste os endereços de email, nomes de usuário e senhas das caixas de correio que você deseja migrar.
Na prática, você está criando os arquivos necessários para os lotes de migração para a sincronização dos emails de seu servidor atual para o Office 365.
<ol type="1">
 	<li style="list-style-type: none">
<ol type="1">
 	<li>Conecte o Office 365 ao sistema de email.</li>
</ol>
</li>
</ol>
Para migrar emails com sucesso, o Office 365 precisa se conectar e se comunicar com o sistema de email de origem. Para isso, o Office 365 usa um <em>ponto de extremidade de migração</em>.
<div class="info"><strong>Dica:</strong>
Pontos de extremidade de migração são as configurações que são usadas para criar a conexão entre um sistema de e-mail de origem é um sistema de e-mail de destino.</div>
<ol type="1">
 	<li style="list-style-type: none">
<ol type="1">
 	<li>Migrar caixas de correio e verificar a migração.</li>
</ol>
</li>
</ol>
Para poder migrar as caixas de correio, você deve criar um lote de migração e, em seguida, iniciar a migração. Depois da migração verifique se os lotes foram migrados com sucesso.
<ol type="1">
 	<li style="list-style-type: none">
<ol type="1">
 	<li>Iniciar o roteamento de email para o Office 365</li>
</ol>
</li>
</ol>
Esta tarefa significa que você deve alterar os registos MX de seu servidor de DNS para o Office 365 para que seus emails passem a ser recebido pelo Office 365.
<ol type="1">
 	<li style="list-style-type: none">
<ol type="1">
 	<li>Verifique o roteamento e, em seguida, interrompa a sincronização de email</li>
</ol>
</li>
</ol>
Veja as dicas que coloquei mais acima é certifique-se de que os e-mails estão sendo enviados para o Office 365. Depois, exclua os lotes de migração para interromper a sincronização dos emails.
<ol type="1">
 	<li style="list-style-type: none">
<ol type="1">
 	<li>Encaminhe um e-mail de &#8220;boas vindas&#8221;</li>
</ol>
</li>
</ol>
Traga uma experiência personalizada para seus usuários do Office 365 e envie um email apresentando o básico da plataforma como acesso ao Outlook na web, dicas e truques sobre calendários, além de um canal de comunicação em caso de dúvidas ou problemas.
<h3>Conclusão</h3>
Neste tópico você viu como planejar uma migração para o Office 365 usando a estratégia de migração IMAP. Meça os prós e contras e, se esta for a melhor estratégia, siga estas dicas para o sucesso de sua implantação!

Gostou? Então deixe um comentário com duas dúvidas e sugestões!<!--kg-card-end: html-->
