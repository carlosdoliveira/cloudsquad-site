---
title: "5 comandos Powershell que todo administrador de Microsoft 365 precisa saber"
description: "A vida de um administrador de Microsoft 365 não é fácil e disso todos nós sabemos. Porém, o que faz nossa vida ficar um pouco mais fácil de levar é saber que existem alguns comandos em Powershell que tornam nossa..."
pubDate: 2020-07-05
updatedDate: 2020-07-05
slug: "5-cmdlets-powershell-que-todo-administrador-de-microsoft-365-precisa-saber"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/06/logo-office365.png"
tags:
  - "Office 365"
  - "Office 365 Powershell"
draft: false
---

<!--kg-card-begin: html-->
<p>A vida de um administrador de Microsoft 365 não é fácil e disso todos nós sabemos. Porém, o que faz nossa vida ficar um pouco mais fácil de levar é saber que existem alguns comandos em Powershell que tornam nossa vida mais simples. Neste tópico, você vai conhecer quais são os 5 comandos Powershell que <strong>todos os administradores de Microsoft 365 </strong>precisam saber! </p>



<!--more-->



<h3>1 &#8211; Conectar ao Microsoft 365 usando <strong>Connect-MsolService</strong></h3>



<p>Começamos com o primeiro de todos: <code>Connect-MSolService</code>. É por meio deste comando que a magia começa porque é nele em que você efetivamente inicia sua sessão de powershell para Microsoft 365. Um recado importante para você que cuida da segurança da sua empresa: se você estiver usando autenticação multifator, fique tranquilo! O comando suporta a verificação em múltiplas etapas sem problemas!</p>



<p>Eu tenho um post completo falando sobre como se conectar no Microsoft 365 usando este comando. Você pode acessar <strong><a aria-label="undefined (opens in a new tab)" href="https://cloudsquad.com.br/o365/gerenciamento-do-office-365-via-powershell/" target="_blank" rel="noreferrer noopener">clicando aqui</a></strong>.</p>



<div class="wp-block-image"><figure class="aligncenter size-full"><img loading="lazy" width="1099" height="1032" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/07/2020-07-04-18-24-41_GCHes-1.gif" alt="" class="wp-image-2354"/></figure></div>



<h3>2 &#8211; Filtrar usuários usando <strong>Where</strong></h3>



<p>Pois é. Essa aqui muita gente não sabe, mas quando você quer resultados muito específicos na sua busca, você pode usar <code>where</code> durante o seu script Powershell para ter uma filtragem melhor. Por exemplo: </p>



<p><strong>Consultar somente usuários com licenças de Office 365 Enterprise E5:</strong></p>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">Get-MsolUser -All | Where {$_.Licenses.AccountSkuId -like "*ENTERPRISEPREMIUM"}
</pre>



<div class="wp-block-image"><figure class="aligncenter size-full"><img loading="lazy" width="1099" height="1032" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/07/2020-07-04-18-28-18_FgmvM-1.gif" alt="" class="wp-image-2356"/></figure></div>



<p><strong>Consultar todos os usuários com sobrenome começando em &#8220;Bo&#8221;:</strong></p>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">Get-MsolUser -All | Where {$_.LastName -Like "Bo*"}
</pre>



<div class="wp-block-image"><figure class="aligncenter size-full"><img loading="lazy" width="1099" height="1032" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/07/2020-07-04-18-31-04_9Mvv9-1.gif" alt="" class="wp-image-2359"/></figure></div>



<p>É muito útil quando você precisa achar valores específicos como<em> usuários com determinado sobrenome, departamento, domínio, </em>etc.</p>



<h3>3 &#8211; Mostrar somente alguns atributos usando <strong>Select</strong></h3>



<p>Entrando na mesma linha que o comando <strong>where</strong>, você pode usar <strong>select</strong> quando quer apenas que o comando retorne somente algumas informações e não todas.</p>



<p><strong>Visualizar nome completo e departamento somente dos usuários com licença Enterprise E5:</strong></p>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">Get-MsolUser -All | Where {$_.Licenses.AccountSkuId -like "*ENTERPRISEPREMIUM"} | Select DisplayName,Department</pre>



<div class="wp-block-image"><figure class="aligncenter size-full"><img loading="lazy" width="1099" height="1032" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/07/2020-07-04-18-35-23_jt8Xp-1.gif" alt="" class="wp-image-2361"/></figure></div>



<p><strong>Visualizar o nome e cargo de usuários que possuem uma licença (seja ela qual for):</strong></p>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">Get-Msoluser -All | Where {$_.isLicensed -eq $true} | Select DisplayName,Title</pre>



<div class="wp-block-image"><figure class="aligncenter size-full"><img loading="lazy" width="1099" height="1032" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/07/2020-07-04-18-44-01_8JSHd-1.gif" alt="" class="wp-image-2363"/></figure></div>



<h3>4 &#8211; Exportar um relatório de usuários</h3>



<p>Este é fantástico quando você precisa apresentar aquele relatório falando quais são os usuários licenciados, quais licenças possuem, etc, etc. neste caso você pode <strong>combinar</strong> o uso do que viu até agora com <strong>where</strong> e <strong>select</strong>, para finalmente usar um <strong>Export-csv</strong>. </p>



<p>Este cmdlet permite a você salvar as informações extraídas em um arquivo CSV (valores separados por vírgula) e, a partir dele, você pode gerar uma planilha com as informações que você colheu.</p>



<p>Exportar lista de usuários do Microsoft 365 que ainda não possuem uma licença:</p>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">Get-MsolUser -All | where {$_.isLicensed -eq $false} | Select UserPrincipalName,DisplayName| Export-Csv -Path C:\temp\UsuariosSemLicenca.csv -NoTypeInformation</pre>



<div class="wp-block-image"><figure class="aligncenter size-full"><img loading="lazy" width="1099" height="1032" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/07/2020-07-04-18-57-11_oGaH0.gif" alt="" class="wp-image-2365"/></figure></div>



<p>Neste script estou salvando no caminho C:\temp um arquivo chamado <strong>UsuariosSemLicenca.csv</strong> e, dentro deste arquivo vamos ter 3 colunas:</p>



<ul><li>UserPrincipalName: mostrando o usuário de logon;</li><li>DisplayName: mostrando o nome completo do usuário.</li></ul>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="765" height="317" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/07/EXCEL_QvP6JQyAwM.png" alt="" class="wp-image-2364" sizes="(max-width: 765px) 100vw, 765px" /></figure></div>



<h3>5 &#8211; Usar <strong>Foreach</strong> para tarefas repetitivas</h3>



<p>O maior mal que um administrador do Microsoft 365 pode passar é ter que ficar executando várias vezes a mesma atividade. Isso toma muito tempo e, pior, aumenta demais a margem de falha humana. Por conta disso, o Powershell é nosso maior aliado quando usamos o comando <strong>foreach</strong>. </p>



<p>Aproveitando a lista que criamos na etapa anterior eu vou executar uma ação em massa de licenciamento com os usuários. Veja como fica: </p>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">$users=Import-csv C:\Temp\UsuariosSemLicenca.csv
foreach ($user in $users) {
    Get-MsolUser -UserPrincipalName $user.UserPrincipalName | Set-MsolUser -UsageLocation BR
    Get-MsolUser -UserPrincipalName $user.UserPrincipalName | Set-MsolUserLicense -AddLicenses "M365x484652:Win10_VDA_E3"
}</pre>



<figure class="wp-block-image size-full"><img loading="lazy" width="1099" height="1032" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/07/2020-07-04-19-12-52_1tpUh.gif" alt="" class="wp-image-2368"/></figure>



<p>Vendo assim parece difícil né? Mas, fique tranquilo! Eu tenho um artigo esmiuçando o uso do foreach e você encontra mais <a aria-label="undefined (opens in a new tab)" href="https://cloudsquad.com.br/o365/gerenciar-listas-de-distribuicao/" target="_blank" rel="noreferrer noopener"><strong>informações aqui</strong></a>. O uso que dou é para Exchange Online, mas você pode muito bem aplicar para Office 365!</p>



<h2>Conclusão</h2>



<p>Saber estes 5 comandos powershell são primordiais para agilizar ao máximo a sua eficiência de administração no Microsoft 365. Você já usa este comando no seu dia-a-dia? Me deixe um comentário aqui embaixo! Como sempre, te vejo em breve na próxima atualização! </p>
<!--kg-card-end: html-->
