---
title: "Converter Linked Mailbox em User Mailbox"
description: "Um dos principais problemas ao sincronizar usuários para o Office 365 é quando o usuário tem uma Linked Mailbox e isso pode te trazer um pouco de dor de cabeça já que o IdFix não consegue puxar este tipo de..."
pubDate: 2019-05-08
updatedDate: 2020-06-08
slug: "converter-linked-mailbox-em-user-mailbox"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2017/12/logo-exchange.png"
tags:
  - "Exchange Online"
  - "Office 365"
draft: false
---

<!--kg-card-begin: html-->
<p>Um dos principais problemas ao sincronizar usuários para o Office 365 é quando o usuário tem uma Linked Mailbox e isso pode te trazer um pouco de dor de cabeça já que o IdFix não consegue puxar este tipo de informação. </p>



<p>Nisso entramos numa outra situação em que você não consegue saber quais Mailboxes são do tipo LinkedMailbox e ainda assim precisa garantir que todas essas caixas sejam de um tipo suportado pelo office 365. </p>



<p>Neste post vou mostrar para vocês:</p>



<ol><li>Como encontrar linked mailboxes</li><li>Como converter em massa / individualmente</li></ol>



<hr class="wp-block-separator"/>



<h4>Requisitos</h4>



<p>Para que este processo funcione 100% você deve ter as seguintes permissões de acesso:</p>



<ul><li>Recipient Management ou Organization Management do Exchange Server</li><li>Powershell ao menos versão 3.0</li></ul>



<h4>Sobre Linked Mailbox</h4>



<p>O que são Linked Mailboxes? Mailboxes normais no Exchange Server são usuários dentro daquele servidor associados a uma floresta do AD. Uma Linked Mailbox permite você implantar o Exchange Server em uma floresta enquanto permite usuários em várias outras florestas confiáveis a se associarem a uma Mailbox naquele servidor Exchange.</p>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://docs.microsoft.com/pt-br/exchange/exchangeserver/media/66033cd3-9501-45f6-bfaa-823f7f25d687.png?view=exchserver-2019" alt="RelaÃ§Ã£o de confianÃ§a entre florestas com caixas de correio vinculadas, troca de caixa de correio vinculada, caixa de correio vinculada"/></figure></div>



<p>Ou seja, em poucas palavras <strong>Linked Mailboxes são caixas de correio associadas a usuários externos à sua floresta de AD</strong>.</p>



<p>E por que é tão importante converter estes usuários para UserMailbox? Porque não existe um UPN atribuido a estes usuários, já que eles existem apenas em outra floresta e, desta forma, são tratados de forma diferenciada pelo Azure AD Connect, sofrendo uma filtragem na sincronização.</p>



<h4>Obtendo informações de Linked Mailboxes</h4>



<p>Para puxar todas as Linked Mailboxes que você possui em seu ambiente Exchange você deve rodar o seguinte comando powershell: </p>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">Get-Mailbox -ResultSize Unlimited -RecipientTypeDetails LinkedMailbox | Select DisplayName,UserPrincipalName | Export-CSv -Path "C:\LinkedMailboxes.csv" -NoTypeInformation</pre>



<p>Este comando devolverá um arquivo do tipo CSV para você com todas as mailboxes. Guarde porque usaremos mais a seguir.</p>



<h4>Converter as Linked Mailboxes para User mailboxes</h4>



<p>Após obter sua lista de LinkedMailboxes você deve importar e então converter os usuários de acordo.</p>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">$mailboxes=Import-Csv -Path "C:\LinkedMailboxes.csv" 
foreach ($mailbox in $mailboxes) {
    $m=$mailbox.UserPrincipalName 
    New-ManagementRoleAssignment -Role “Mailbox Import Export” -User $m 
    Set-User -Identity $m -LinkedMasterAccount $null 
}</pre>



<p>Feito isso é só aguardar, suas Linked Mailboxes serão convertidas para UserMailbox.</p>



<p><strong>Para converter individualmente</strong>, use os comandos a seguir: </p>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">$m="usuario@dominio.com.br" New-ManagementRoleAssignment -Role “Mailbox Import Export” -User $m Set-User -Identity $m -LinkedMasterAccount $null</pre>



<h4>Como saber se isso funcionou</h4>



<p>Você pode usar o comando a seguir para obter informações da sua Mailbox</p>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">$mailboxes=Import-Csv -Path "C:\LinkedMailboxes.csv" 
foreach ($mailbox in $mailboxes) {
    $m=$mailbox.UserPrincipalName 
    Get-Mailbox $m | Format-Table UserPrincipalName,RecipientType* -AutoSize 
}</pre>



<h4>Conclusão</h4>



<p>Ao realizar esta atividade você estará cumprindo um dos Requisitos do Azure AD Connect para sincronização de usuários. Faça suas validações primeiro, antes de iniciar este processo para toda a sua floresta e você não terá muitos problemas.</p>



<p>Até a próxima! </p>
<!--kg-card-end: html-->
