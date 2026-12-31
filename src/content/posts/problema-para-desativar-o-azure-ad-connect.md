---
title: "Problema para desativar o Azure AD Connect"
description: "Estava fazendo alguns laboratórios recentemente e me deparei com um Problema para desativar o Azure AD Connect [__GHOST_URL__/o365] muito curioso. De cara, este não é um problema tão comum, mas vi que faz sentido..."
pubDate: 2020-06-20
updatedDate: 2020-06-19
slug: "problema-para-desativar-o-azure-ad-connect"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/06/logo-azure-active-directory.png"
tags:
  - "Azure AD Connect"
  - "Office 365"
draft: false
---

<!--kg-card-begin: html-->
<p>Estava fazendo alguns laboratórios recentemente e me deparei com um Problema para desativar o <a href="/o365" target="_blank" rel="noreferrer noopener">Azure AD Connect</a> muito curioso. De cara, este não é um problema tão comum, mas vi que faz sentido compartilhei a qual conclusão eu cheguei. Acompanha comigo!</p>



<!--more  Read more-->



<p>Como sabemos, o processo é feito especificamente por Powershell através do cmdlet:</p>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group=""> Set-MsolDirSyncEnabled -EnableDirSync $false -Force</pre>



<p style="background-color:#ffa852;color:#ffffff" class="has-text-color has-background">Você pode visualizar a documentação específica para este conteúdo <strong><a href="https://docs.microsoft.com/en-us/office365/enterprise/turn-off-directory-synchronization" target="_blank" rel="noreferrer noopener">clicando neste link</a></strong>.</p>



<p>Até aí tudo bem. O esperado é você não ver &#8220;nenhum&#8221; output e no máximo em 72h o <a rel="noreferrer noopener" href="https://cloudsquad.com.br/o365" target="_blank">Azure AD Connect</a> estará completamente desativado do seu ambiente de M365.</p>



<p>Porém, se você recebe o erro &#8220;<strong>You cannot turn off Active Directory Synchronization</strong>&#8220;, procure ver a exception apresentada. </p>



<p>Eu digo isso porque a exception <strong>DirSyncStatusChangeNotAllowedException</strong>, em resumo, significa que você habilitou muito recentemente o <a rel="noreferrer noopener" href="https://cloudsquad.com.br/o365" target="_blank">Azure AD Connect</a>. Devido a não haver tempo para propagar esta informação para o serviço do Office 365, você realmente não conseguirá desativar o AD Connect. </p>



<h2>Por que este problema acontece? </h2>



<p>Na verdade o motivo é muito simples, evitar que você troque o tipo de sincronização rápido demais. Esta é uma medida de segurança que a Microsoft realiza para evitar este tipo de atividade. Portanto, há uma janela de tempo em que, realizar a remoção do AD Connect, simplesmente não será possível. </p>



<p>Infelizmente, não há muito o que fazer a partir daqui e você realmente precisa aguardar o tempo de propagação. Apesar de não documentado, já vi este tipo de configuração levar em torno de 12 a 48 horas para concluir. Vai depender muito do tamanho do seu ambiente, ou seja, a quantidade de objetos que você está sincronizando. </p>



<p>Para exemplificar, um tenant com 30.000 usuários levará bem mais tempo para propagar, se comparado com um tenant contendo 30 usuários. Sendo assim, <strong>paciência </strong>é a palavra da vez e, passado este período, pode executar o  comando para desativar o AD Connect tranquilamente!</p>



<p>Já se deparou com este problema para desativar o Azure AD Connect? Compartilhe sua experiência e sugestões comigo aqui nos comentários! Não deixe também de acompanhar as últimas postagens do blog. Te vejo em breve!</p>
<!--kg-card-end: html-->
