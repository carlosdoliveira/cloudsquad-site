---
title: "Tipos de Caixa de correio no Exchange Online"
description: "Uma das maiores dores de cabeça que um administrador de Exchange pode ter é o gerenciamento de caixas de correio no Exchange Online. Isso acontece porque se você está trabalhando com versões antigas de Exchange, ou..."
pubDate: 2019-10-30
updatedDate: 2019-10-30
slug: "tipos-de-caixa-de-correio"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2017/12/logo-exchange.png"
tags:
  - "Exchange Online"
  - "Office 365"
  - "Office 365 Powershell"
draft: false
---

<!--kg-card-begin: html-->
<p>Uma das maiores dores de cabeça que um administrador de Exchange pode ter é o gerenciamento de caixas de correio no Exchange Online. Isso acontece porque se você está trabalhando com versões antigas de Exchange, ou se você quer ter informações através do Active Directory.</p>



<p>Trago para vocês então uma das mais completas relações sobre o tipo de caixa de correio e seu respectivo valor. </p>



<figure><iframe loading="lazy" width="582" height="646" frameborder="0" scrolling="no" src="https://onedrive.live.com/embed?resid=7EB835A002D70077%21193049&amp;authkey=%21AG1aJKD8l0_XNIE&amp;em=2&amp;Item=Table1&amp;wdHideGridlines=True&amp;wdInConfigurator=True"></iframe></figure>



<h3>Casos de uso</h3>



<p>O principal uso deste tipo de informação é realizar consultas específicas via powershell sem utilizar o comando <code>Where-Object</code>. Isso torna sua consulta <strong>Muito mais rápida</strong> em comparação com o uso do do <code>Where-Object</code>. veja no exemplo abaixo:</p>



<p class="info"><strong>Importante</strong><br>Todos os códigos devem ser executados após conectar-se remotamente ao Exchange. Para entender melhor como conectar no Exchange Online, consulte a documentação a seguir:  <a rel="noreferrer noopener" aria-label=" (abre numa nova aba)" href="https://docs.microsoft.com/pt-br/powershell/exchange/exchange-online/connect-to-exchange-online-powershell/connect-to-exchange-online-powershell?view=exchange-ps" target="_blank">https://docs.microsoft.com/pt-br/powershell/exchange/exchange-online/connect-to-exchange-online-powershell/connect-to-exchange-online-powershell?view=exchange-ps</a> </p>



<p><strong>Usando <code>Where-Object</code></strong></p>



<pre class="wp-block-code"><code>PS C:\WINDOWS\system32> Measure-Command -Expression {Get-Mailbox -ResultSize 100 | Where-Object {$_.RecipientTypeDetails -eq 1}}
WARNING: There are more results available than are currently displayed. To view them, increase the value for the ResultSize parameter.


Days              : 0
Hours             : 0
Minutes           : 0
Seconds           : 3
Milliseconds      : 148
Ticks             : 31482268
TotalDays         : 3.64378101851852E-05
TotalHours        : 0.000874507444444444
TotalMinutes      : 0.0524704466666667
TotalSeconds      : 3.1482268
TotalMilliseconds : 3148.2268</code></pre>



<p><strong>Sem usar </strong><code><strong>Where Object</strong></code></p>



<pre class="wp-block-code"><code>PS C:\WINDOWS\system32> Measure-Command -Expression {Get-Mailbox -ResultSize 100 -RecipientTypeDetails 1}
WARNING: There are more results available than are currently displayed. To view them, increase the value for the ResultSize parameter.


Days              : 0
Hours             : 0
Minutes           : 0
Seconds           : 1
Milliseconds      : 646
Ticks             : 16460848
TotalDays         : 1.90519074074074E-05
TotalHours        : 0.000457245777777778
TotalMinutes      : 0.0274347466666667
TotalSeconds      : 1.6460848
TotalMilliseconds : 1646.0848</code></pre>



<p>Como podem ver temos uma diferência sensível entre 3 minutos, usando o cmdlet <code>Where-Object</code>, contra pouco mais de 1 minuto usando apenas o parâmetro <code>-RecipientTypeDetails</code> do cmdlet <code>Get-Mailbox</code>. Este comparativo pegou os 100 primeiros resultados e já nos trouxe essa diferença, conforme aumentamos o número de objetos a serem trazidos.</p>



<h3>Conclusão</h3>



<p>Hoje o tópico foi mais objetivo e a intenção é de realmente trazer algo intuitivo e rápido para o uso no dia-a-dia. Nos vemos na próxima!</p>
<!--kg-card-end: html-->
