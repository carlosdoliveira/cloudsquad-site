---
title: "Powershell da semana #1 - Checar usuários Cloud Only no Office 365"
description: "Seu cenário é relativamente simples: obter informações rápidas de usuários que foram criados diretamente no Office 365 ao invés de usuários do seu Active Directory local e sincronizados posteriormente. Então, como..."
pubDate: 2019-03-28
updatedDate: 2020-09-05
slug: "powershell-da-semana-checar-usuarios-cloud-only-no-office-365"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2016/01/logo-powershell.png"
tags:
  - "Office 365"
  - "Office 365 Powershell"
draft: false
---

<!--kg-card-begin: html-->
<p>Seu cenário é relativamente simples: obter informações rápidas de usuários que foram criados diretamente no Office 365 ao invés de usuários do seu Active Directory local e sincronizados posteriormente. Então, como fazer isso funcionar?</p>



<p>Neste post quero apresentar uma dica super rápida no Powershell de como trazer usuários que não estão sincronizados com o office 365.</p>



<p class="info"><strong>Dica</strong><br>Para executar os comandos a seguir é necessário ter o Módulo do Office 365 instalado em seu PowershellEu tenho um artigo explicando o passo a passo <strong><a aria-label="clicando aqui (abre numa nova aba)" rel="noreferrer noopener" href="http://40.114.89.154/o365/gerenciamento-do-office-365-via-powershell" target="_blank">clicando aqui</a></strong>.</p>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">Get-MsolUser -All | ? {$_.ImmutableId -eq $null}</pre>



<p>Aqui, a dica principal está no parametro <strong>ImmutableId</strong>. Ele é o atributo responsável por &#8220;identificar&#8221; um objeto sincronizado do AD Local para o Office 365, quando adicionamos a condição <strong>-ne $null</strong> estamos buscando justamente todos os usuários que <strong>não possuem</strong> este atributo populado.</p>



<p>Se você quiser trazer um relatório mais detalhado dos usuários (por exemplo departamento, licenças, etc) você pode incrementar o seu powershell com este código adicional:</p>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">Get-MsolUser -All | ? {$_.ImmutableId -eq $null} | select userPrincipalName,DisplayName,isLicensed | sort UserPrincipalName | Export-Csv -Path 'C:\Temp\export.csv' -NoTypeInformation</pre>



<p>Este outro modelo está fazendo simplesmente o seguinte: obtendo usuários, que existem apenas em nuvem, em seu <strong>UserPrincipalName</strong>, <strong>DisplayName </strong>e <strong>se já possui uma licença</strong>, então é feita uma <strong>classificação por UserPrincipalName </strong>e por fim os dados são exportados para C:\Temp\export.csv. Simples assim!</p>



<p>Por hoje é isso, vejo vocês na próxima!</p>
<!--kg-card-end: html-->
