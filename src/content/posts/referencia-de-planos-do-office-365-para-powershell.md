---
title: "Referência de Planos do Office 365 para PowerShell"
description: "Exatamente! Você, administrador do Office 365 recebeu a tarefa de licenciar todo os seus usuários e descobriu que precisa fazer isto em massa, e precisa fazer isso rápido rápido. Quero trazer neste tópico uma forma..."
pubDate: 2019-10-02
updatedDate: 2022-01-27
slug: "referencia-de-planos-do-office-365-para-powershell"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2016/01/logo-powershell.png"
tags:
  - "Office 365"
  - "Office 365 Powershell"
draft: false
---

<!--kg-card-begin: html-->
<p>Exatamente! Você, administrador do Office 365 recebeu a tarefa de licenciar todo os seus usuários e descobriu que precisa fazer isto em massa, e precisa fazer isso rápido rápido.</p>



<p>Quero trazer neste tópico uma forma inteligente de conhecer os planos do Office 365 de forma que você possa utilizar o PowerShell a seu favor.</p>



<p class="info"><strong>Importante!</strong><br>A lista em si pode não conter todos os produtos mas terá os principais. Para uma lista mais completa, <a rel="noreferrer noopener" aria-label="acesse esta documentação (abre numa nova aba)" href="https://docs.microsoft.com/en-us/azure/active-directory/users-groups-roles/licensing-service-plan-reference" target="_blank">acesse esta documentação</a>.</p>



<p>Abaixo da lista de produtos eu vou inserir um comando de powershell para que você possa licenciar seus usuários</p>



<h3 id="lista-de-produtos-planos">Lista de produtos (Planos)</h3>



<p>Esteja à vontade para fazer o download da planilha abaixo ou usar como referência.</p>



<iframe loading="lazy" width="500" height="400" frameborder="0" scrolling="no" src="https://onedrive.live.com/embed?resid=7EB835A002D70077%21196474&#038;authkey=%21AExjD6zE44BukVo&#038;em=2&#038;ActiveCell='Sheet1'!A1&#038;Item=Table1&#038;wdHideGridlines=True&#038;wdDownloadButton=True&#038;wdInConfigurator=True"></iframe>



<h3 id="como-licenciar-seus-usuarios-em-massa">Como licenciar seus usuários em massa</h3>



<p>Agora vem a parte legal. Você deve montar uma planilha com as seguintes colunas: <strong>UserPrincipalName,Licenses</strong>.</p>



<p>Popule estas colunas utilizando o <strong>UserPrincipalName </strong>e a <strong>SKU</strong>, como informada acima (Por exemplo, ao invés de usar Office 365 Enterprise E3 você deve usar o contoso:ENTERPRISEPACK. </p>



<p class="info"><strong>Dica!</strong><br>Para saber que nome colocar antes da SKU (contoso:) você pode usar o comando <code>Get-MsolAccountSku</code> </p>



<p>Um template sugerido que você pode fazer seu arquivo CSV</p>



<div class="wp-block-image"><figure class="aligncenter is-resized"><img loading="lazy" src="https://cloudsquad.blob.core.windows.net/content/2019/10/image-1024x668.png" alt="" class="wp-image-1605" width="399" height="260" sizes="(max-width: 399px) 100vw, 399px" /></figure></div>



<p>Uma vez feito seu arquivo CSV, salve o mesmo no caminho C:\Temp (se a pasta não existir é só criar). O scrip usa este caminho como base. <strong>Importante</strong>: o arquivo deve ter o nome <strong>users.csv</strong></p>



<p>Finalizado este último processo é só conectar ao Office 365 e rodar o comando abaixo:</p>



<script src="https://gist.github.com/carlosdoliveira/d457f15b064375f7dce3979a5a43879d.js"></script>



<p class="info"><strong>Dica</strong><br>Não sabe como conectar no seu tenant usando powershell? Eu tenho um artigo explicando o passo a passo <strong><a rel="noreferrer noopener" aria-label="clicando aqui (abre numa nova aba)" href="http://40.114.89.154/o365/gerenciamento-do-office-365-via-powershell" target="_blank">clicando aqui</a></strong>.</p>



<h3 id="como-saber-se-funcionou">Como saber se funcionou?</h3>



<p>Se o comando não trouxer nenhuma mensagem de erro, pode comemorar, o usuário foi atualizado com sucesso!</p>



<p>exemplo: </p>



<div class="wp-block-image"><figure class="aligncenter is-resized"><img loading="lazy" src="https://cloudsquad.blob.core.windows.net/content/2019/10/image-1-1024x510.png" alt="" class="wp-image-1611" width="474" height="235" sizes="(max-width: 474px) 100vw, 474px" /><figcaption>Visão no Powershell</figcaption></figure></div>



<div class="wp-block-image"><figure class="aligncenter is-resized"><img loading="lazy" src="https://cloudsquad.blob.core.windows.net/content/2019/10/image-2-1024x977.png" alt="" class="wp-image-1612" width="479" height="457" sizes="(max-width: 479px) 100vw, 479px" /><figcaption>Visão no Office 365</figcaption></figure></div>



<h2 id="conclusao">Conclusão</h2>



<p>Vimos neste tópico como fazer o licenciamento em massa de usuários usando uma única tabela em formato CSV. Ela traz facilidade e como pode ser aplicável para qualquer cenário, vemos apenas benefícios.</p>



<p>Por hoje é só! Nos vemos na próxima!</p>
<!--kg-card-end: html-->
