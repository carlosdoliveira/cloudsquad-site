---
title: "Powershell da Semana #2 - Bloquear encaminhamento de e-mails"
description: "Continuando a série do Powershell da semana quero apresentar para vocês uma nova tarefa administrativa que pode surgir por questões de compliance. Este é o cenário: > Você tem uma organização e deve garantir através..."
pubDate: 2019-04-01
updatedDate: 2019-04-02
slug: "powershell-da-semana-2-bloquear-encaminhamento-de-e-mails"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2016/01/logo-powershell.png"
tags:
  - "Exchange Online"
  - "Office 365"
draft: false
---


<p>Continuando a série do Powershell da semana quero apresentar para vocês uma nova tarefa administrativa que pode surgir por questões de compliance. </p>



<p>Este é o cenário:</p>



<blockquote class="wp-block-quote"><p>Você tem uma organização e deve garantir através do Exchange Online que os usuários não tenham permissões de encaminhamento de mensagens. Previnindo que desta forma e-mails sejam resolvidos para outra conta. </p></blockquote>



<p>Aqui estão os passos para realizar este processo. </p>



<p>Entre com suas credenciais do Office 365</p>


<pre><code class="language-plaintext">$cred=Get-Credential</code></pre>


<p class="warn"><strong>Importante</strong><br>Após ingressar em sua sessão certifique-se de que você saiu dela por meio do comando <pre><code class="language-plaintext">Remove-PSSession $session</code></pre></p>



<p>Conecte na sessão do Exchange Online</p>


<pre><code class="language-plaintext">$session = New-PSSession -ConfigurationName Microsoft.Exchange -ConnectionUri "https://outlook.office365.com/powershell-liveid" -Credential $cred -AllowRedirection -Authentication Basic
Import-PSSession $session</code></pre>


<p>Agora basta seguir o script conforme as especificações abaixo. </p>


<pre><code class="language-plaintext">#Habilitando a customização do Exchange Online
Enable-OrganizationCustomization
#Criando uma nova regra a partir da atual "MyBaseOptions"
New-ManagementRole -Parent MyBaseOptions -Name DenyForwarding
#Removendo a capacidade do usuário encaminhar a mensagem para outro usuário:
Set-ManagementRoleEntry DenyForwarding\New-InboxRule -RemoveParameter -Parameters ForwardTo, RedirectTo, ForwardAsAttachmentTo
#Editando a regra criada para encaminhamento:
Set-ManagementRoleEntry DenyForwarding\Set-InboxRule -RemoveParameter -Parameters ForwardTo, RedirectTo, ForwardAsAttachmentTo
#Removendo a opção encaminhar do Outlook Web:
Set-ManagementRoleEntry DenyForwarding\Set-Mailbox -RemoveParameter -Parameters DeliverToMailboxAndForward,ForwardingAddress,ForwardingSmtpAddress
#Criando um nova política e adicionando as regras criadas na mesma.
New-RoleAssignmentPolicy -Name DenyForwardingRoleAssignmentPolicy -Roles DenyForwarding, MyContactInformation, MyRetentionPolicies, MyMailSubscriptions, MyTextMessaging, MyVoiceMail, MyDistributionGroupMembership, MyDistributionGroups, MyProfileInformation
#Atribuindo a política para todos os usuários
Get-Mailbox -ResultSize Unlimited | 
ForEach-Object {
        Set-Mailbox -Identity $_.Alias -RoleAssignmentPolicy DenyForwardingRoleAssignmentPolicy 
    }
#Atribuindo a política para um usuário específico
$Identity = "&lt;Inserir UPN do usuário&gt;"
Set-Mailbox –Identity $Identity -RoleAssignmentPolicy DenyForwardingRoleAssignmentPolicy</code></pre>


<p>Lembre-se de não utilizar a última parte em todos os comandos, escolha qual dos cenários se aplica melhor, seja aplicar para toda organização ou só parte dela. </p>



<p>Este comando faz com que as políticas parem de ser aplicadas para usuários novos, porém caso um usuário já faça uso desta funcionalidade, ela continuará funcionando normalmente.</p>



<p>Espero que o conteúdo possa ajudá-los. Nos vemos na próxima!</p>

