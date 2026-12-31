---
title: "Mudar SMTP de um grupo do Office 365"
description: "Você criou um grupo do Office 365 e agora descobriu que precisa mudar o SMTP principal do seu grupo, seja porque o domínio será descontinuado, ou porque exigiram usar o mesmo e-mail criado automaticamente pelo seu..."
pubDate: 2019-09-06
updatedDate: 2020-09-21
slug: "mudar-smtp-de-um-grupo-do-office-365"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2017/11/office365-post.png"
tags:
  - "Exchange Online"
  - "Office 365"
  - "Office 365 Powershell"
draft: false
---

<!--kg-card-begin: html-->
<p>Você criou um grupo do Office 365 e agora descobriu que precisa mudar o SMTP principal do seu grupo, seja porque o domínio será descontinuado, ou porque exigiram usar o mesmo e-mail criado automaticamente pelo seu grupo.</p>



<p class="warn"><strong>Importante</strong>!<br>Para realizar os comandos abaixo é obrigatório conectar-se ao Exchange Online via shell. Mais informações <a href="https://docs.microsoft.com/pt-br/powershell/exchange/exchange-online/connect-to-exchange-online-powershell/connect-to-exchange-online-powershell?view=exchange-ps" target="_blank" rel="noreferrer noopener" aria-label="aqui (abre numa nova aba)">aqui</a></p>



<p>Para realizar esta alteração basta usar o comando abaixo:</p>



<script src="https://gist.github.com/carlosdoliveira/e11dfe75f3bb49f504cea492d1df2601.js"></script>



<h2>Quer fazer em massa?</h2>



<p>Fácil! Basta criar uma tabela com os cabeçalhos UserEmail e NewEmail. Salve o arquivo no formato .csv no caminho C:\Temp\Emails.csv. Por fim, use o comando abaixo</p>



<div class="wp-block-image"><figure class="aligncenter is-resized"><img loading="lazy" src="https://cloudsquad.blob.core.windows.net/content/2019/09/image.png" alt="" class="wp-image-1587" width="591" height="105" sizes="(max-width: 591px) 100vw, 591px" /><figcaption>Exeplo de como montar a tabela de e-mails</figcaption></figure></div>



<div class="wp-block-image"><figure class="aligncenter is-resized"><img loading="lazy" src="https://cloudsquad.blob.core.windows.net/content/2019/09/image-1.png" alt="" class="wp-image-1588" width="561" height="172" sizes="(max-width: 561px) 100vw, 561px" /><figcaption>Arquivo CSV depois de ser salvo no caminho C:\Temp\</figcaption></figure></div>



<script src="https://gist.github.com/carlosdoliveira/112879974a9f0b5ac670a6923bf5c1a1.js"></script>



<p>Por hoje é só pessoal! Até a próxima!</p>
<!--kg-card-end: html-->
