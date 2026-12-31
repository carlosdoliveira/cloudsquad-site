---
title: "Powershell da semana #4 - Gerenciar Resource Delegates"
description: "Pessoal, continuando a série de scripts da semana, este é o cenário que atendi recentemente em um projeto: > Você deve adicionar / remover Resource delegates, porém nada pode afetar o acesso ao calenário, ou seja,..."
pubDate: 2019-08-07
updatedDate: 2020-05-27
slug: "powershell-da-semana-4-gerenciar-resource-delegates"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2016/01/logo-powershell.png"
tags:
  - "Exchange Online"
  - "Office 365"
draft: false
---

<!--kg-card-begin: html-->
<p>Pessoal, continuando a série de scripts da semana, este é o cenário que atendi recentemente em um projeto: </p>



<blockquote class="wp-block-quote"><p>Você deve adicionar / remover Resource delegates, porém nada pode afetar o acesso ao calenário, ou seja, regras que já existem (processamento automático, BookInPolicy, etc não podem  ser afetados).</p><cite>  </cite></blockquote>



<p>Infelizmente A Microsoft ainda não permite este tipo de manobra via interface gráfica sem que haja alteração de mais atributos da sala de reunião. </p>



<p>Sendo assim, quero compartilhar a função que desenvolver para tratar esta necessidade.</p>



<p class="info"><strong>Importante</strong><br>Todos os códigos devem ser executados após conectar-se remotamente ao Exchange. Para entender melhor como conectar no Exchange Online, consulte a documentação a seguir:  <a rel="noreferrer noopener" aria-label=" (abre numa nova aba)" href="https://docs.microsoft.com/pt-br/powershell/exchange/exchange-online/connect-to-exchange-online-powershell/connect-to-exchange-online-powershell?view=exchange-ps" target="_blank">https://docs.microsoft.com/pt-br/powershell/exchange/exchange-online/connect-to-exchange-online-powershell/connect-to-exchange-online-powershell?view=exchange-ps</a> </p>



<h3>Carregar função no powershell</h3>



<p>Depois de conectar ao exchange online, copie e cole os seguintes comandos, conforme suas funcionalidades:</p>



<h4>Adicionar Resource Delegate</h4>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">function Add-CalendarResourceDelegate {
        &lt;#
    .SYNOPSIS
        This command adds Resource Delegates to Room Mailboxes without changing it's default behavior.
    .DESCRIPTION
        This command adds Resource Delegates to Room Mailboxes without changing it's default behavior.

        PS C:\WINDOWS\system32> Add-CalendarResourceDelegate -RoomName &lt;RoomMailbox> -Delegate &lt;DelegateMailbox>
    .EXAMPLE
        PS C:\WINDOWS\system32> Add-CalendarResourceDelegate -RoomName room.alias -Delegate user.alias
        
        After running the command the user is added as resource delegate to the room mailbox.
    .EXAMPLE
        PS C:\WINDOWS\system32> add-CalendarResourceDelegate -RoomName room@domain.com -Delegate user.alias

        You can also mix how you want to inform the room mailbox and delegate information.
    .NOTES
        Version:    1.0
        Author:     Carlos Oliveira
        Contact:    carlos.oliveira@cloudsquad.com.br 
    #>
    [cmdletbinding()]
    Param(
        $RoomName
        , $Delegate
    )
    begin{}
    process {
        Write-Debug "Geting ResourceDelegate list"
        $resourceDelegates = (Get-CalendarProcessing -Identity $RoomName).ResourceDelegates
        Write-Debug "Curent ResourceDelegate list $resourceDelegates"
        Write-Debug "Find Identity"
        $DelegateIdentity = (Get-Mailbox $Delegate).Identity
        Write-Debug " :: $DelegateIdentity"
        Write-Debug "Simulate adding operation"
        $resourceDelegates.Add($DelegateIdentity)
        Write-Debug "Expected ResourceDelegate list $resourceDelegates"
        Write-Debug "Apply configs"
        Set-CalendarProcessing -Identity $RoomName -ResourceDelegates $resourceDelegates
        Write-Debug "Applied ResourceDelegate list $resourceDelegates"
    }
    end {}
}
</pre>



<h4>Remover Resource Delegate</h4>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">function Remove-CalendarResourceDelegate {
    &lt;#
    .SYNOPSIS
        This command removes Resource Delegates to Room Mailboxes without changing it's default behavior.
    .DESCRIPTION
        This command removes Resource Delegates to Room Mailboxes without changing it's default behavior.

        PS C:\WINDOWS\system32> Remove-CalendarResourceDelegate -RoomName &lt;RoomMailbox> -Delegate &lt;DelegateMailbox>
    .EXAMPLE
        PS C:\WINDOWS\system32> Remove-CalendarResourceDelegate -RoomName room.alias -Delegate user.alias
        
        After running the command the user is removed as resource delegate to the room mailbox.
    .EXAMPLE
        PS C:\WINDOWS\system32> Remove-CalendarResourceDelegate -RoomName room@domain.com -Delegate user.alias

        You can also mix how you want to inform the room mailbox and delegate information.
    .NOTES
        Version:    1.0
        Author:     Carlos Oliveira
        Contact:    carlos.oliveira@cloudsquad.com.br
    #>
    [cmdletbinding()]
    Param(
        $RoomName
        , $Delegate
    )
    begin{}
    process {
        Write-Debug "Geting ResourceDelegate list"
        $resourceDelegates = (Get-CalendarProcessing -Identity $RoomName).ResourceDelegates
        Write-Debug "Curent ResourceDelegate list $resourceDelegates"
        Write-Debug "Finding Identity"
        $DelegateIdentity = (Get-Mailbox $Delegate).Identity
        Write-Debug " :: $DelegateIdentity"
        Write-Debug "Simulating remove operation"
        $resourceDelegates.Add($DelegateIdentity) | Out-Null
        Write-Debug "Expected ResourceDelegate list $resourceDelegates"
        Write-Debug "Applying settings"
        Set-CalendarProcessing -Identity $RoomName -ResourceDelegates $resourceDelegates
        Write-Debug "Applied ResourceDelegate list $resourceDelegates"
        Write-Warning -Message "'$DelegateIdentity' removed successfully" 
    }
    end {}
}
</pre>



<p>Para estas funções em caso de dúvidas vocês podem usar o comando</p>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">Get-Help Add-CalendarResourceDelegate -Full</pre>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">Get-Help Remove-CalendarResourceDelegate -Full</pre>



<p>Lá você terá informações sobre a sintaxe, casos de uso, etc.</p>



<p>Por fim, caso tenha interesse em rodar o comando em massa, você deve fazer o seguite</p>



<p>Para executar em massa, basta criar um arquivo CSV com o formato a seguir:  </p>



<p>EmailAddress<br>email1@dominio.com.br<br>email2@dominio.com.br<br>email3@dominio.com.br </p>



<p>Salve com o formato CSV (arquivo separado por vírgula) e armazene em um local fácil para execução</p>



<p>Depois de salvar o arquivo execute o comando a seguir:</p>



<h4>Adicionar Resource Delegate em massa</h4>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">$path = "C:\caminho_para_o_csv\Users.csv"
$users = Import-Csv -Path $path
$roomName = "RoomMailbox"
foreach ($user in $users){
    Add-CalendarResourceDelegate -RoomName $roomName -User $User.EmailAddress 
}
</pre>



<h4>Remove Resource Delegate em massa</h4>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">$path = "C:\caminho_para_o_csv\Users.csv"
$users = Import-Csv -Path $path
$roomName = "RoomMailbox"
foreach ($user in $users){
    Remove-CalendarResourceDelegate -RoomName $roomName -User $User.EmailAddress 
}
</pre>



<p>Em ambas situações:</p>



<p>$<strong>Path</strong> é o caminho até o arquivo CSV (recomendo salvar como <em>users.csv</em> porque aí é só fazer ctrl+c, ctrl+v mesmo).</p>



<p><strong>$users</strong> importa o arquivo CSV no caminho especificado.</p>



<p><strong>$roomName</strong> deve contar a informação da RoomMailbox em aspas.</p>



<h3>Conclusão</h3>



<p>Atingimos mais um objetivo manipulando os Resource Delegates de uma sala de reunião e prevenindo que outras features de agendamento fossem afetadas, como acontece via interface gráfica. </p>



<p>Vejo vocês na próxima dica. Até a próxima!</p>
<!--kg-card-end: html-->
