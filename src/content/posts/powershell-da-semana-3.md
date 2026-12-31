---
title: "Powershell da semana #3 - Adicionar BookInPolicy a salas de reunião"
description: "O powershell da semana vai ajudar você administrador que precisa concluir o seguinte requisito: suas salas de reunião precisam ter aceite/recusa automáticos porém apenas determinados usuários Caso qualquer outro..."
pubDate: 2019-08-02
updatedDate: 2020-09-10
slug: "powershell-da-semana-3"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2016/01/logo-powershell.png"
tags:
  - "Office 365"
  - "Office 365 Powershell"
draft: false
---

<!--kg-card-begin: html-->
<p>O powershell da semana vai ajudar você administrador que precisa concluir o seguinte requisito: suas salas de reunião precisam ter aceite/recusa automáticos porém apenas determinados usuários </p>



<p>Caso qualquer outro usuário tente agendar reuiões naquela sala, ela automaticamente irá recusar a solicitação. </p>



<p>Um exemplo prático disso seria uma sala de treinamento que só pode receber solicitações de agendamento do time de RH. Qualquer pessoa que não esteja dentro da lista de RH receberá uma recusa automática da sala, enquanto que quem for membro terá o comportamento de agendamento automático e tratativa de conflitos de forma automatizada também. </p>



<p>Sem mais delongas, vamos ao Script.</p>



<p class="info"><strong>Importante</strong><br>Todos os códigos devem ser executados após conectar-se remotamente ao Exchange. Para entender melhor como conectar no Exchange Online, consulte a documentação a seguir:  <a rel="noreferrer noopener" aria-label=" (abre numa nova aba)" href="https://docs.microsoft.com/pt-br/powershell/exchange/exchange-online/connect-to-exchange-online-powershell/connect-to-exchange-online-powershell?view=exchange-ps" target="_blank">https://docs.microsoft.com/pt-br/powershell/exchange/exchange-online/connect-to-exchange-online-powershell/connect-to-exchange-online-powershell?view=exchange-ps</a> </p>



<h3>Carregar a função no powershell</h3>



<p>Apenas use Ctrl+C / Ctrl+V no Powershell e você irá permitir a execução do comando Add-CalendarBookInPolicy</p>



<h4>Função para adicionar membros no BookInPolicy</h4>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">function Add-CalendarBookInPolicy {
    Param(
        $RoomName
        , $User
    )
    $bookInPolicy = (Get-CalendarProcessing -Identity $RoomName).BookInPolicy
    $UserMbx = Get-mailbox $User
    $bookInPolicy += $UserMbx.LegacyExchangeDN
    Set-CalendarProcessing -Identity $RoomName -BookInPolicy $bookInPolicy -AllRequestInPolicy $false -AllBookInPolicy $false -AutomateProcessing AutoAccept
}</pre>



<h4>Função para remover membros do BookInPolicy</h4>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">function Remove-CalendarBookInPolicy {
    Param(
        $RoomName
        , $User
    )
    $roomMbx=Get-mailbox $RoomName
    $bookInPolicy = (Get-CalendarProcessing -Identity $roomMbx).BookInPolicy
    $UserIdentity = (Get-Mailbox $User).LegacyExchangeDN
    $bookInPolicy.Remove($UserIdentity)
    Set-CalendarProcessing -Identity $RoomName -BookInPolicy $bookInPolicy -AllRequestInPolicy $false -AllBookInPolicy $false -AutomateProcessing AutoAccept
}
</pre>



<h3>Executar o cmdlet individualmente</h3>



<p>A sintaxe do comando é super simples: </p>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group=""># Para adicionar um membro no BookInPolicy
Add-CalendarBookInPolicy -RoomName RoomMailbox -User UserMailbox</pre>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group=""># Para remover um membro do BookInPolicy
Remove-CalendarBookInPolicy -RoomName RoomMailbox -User UserMailbox</pre>



<p>Ou seja, em <strong>-RoomName</strong> vamos colocar a informação da sala de reunião e em <strong>-User</strong> vamos colocar a informação do User. </p>



<p>Se tiver dúvidas em quais parâmetros são aceitos para consultar uma mailbox recomendo ler <a rel="noreferrer noopener" aria-label="este artigo (abre numa nova aba)" href="https://docs.microsoft.com/en-us/powershell/module/exchange/mailboxes/get-mailbox?view=exchange-ps#parameters" target="_blank">este artigo</a> (busque por <strong>-Identity</strong>). Exemplo: </p>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">Add-CalendarBookInPolicy -RoomName "sala@dominio.com" -User usuario@dominio.com.br</pre>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">Remove-CalendarBookInPolicy -RoomName "sala@dominio.com.br" -user "usuario@dominio.com.br"</pre>



<p class="warn"><strong>Atenção</strong><br>Caso você receba um alerta dizendo que o usuário já existe na lista, fique tranquilo, o comando vai rodar para cada um dos usuários até o fim.</p>



<p class="info"><strong>Importante</strong><br>também é bom lembrar que não é obrigatório usar aspas na informação de RoomName ou User, desde que não exista espaços na identidade.</p>



<h3>Executar o cmdlet em massa</h3>



<p>Para executar em massa, basta criar um arquivo CSV com o formato a seguir: </p>



<p>EmailAddress<br>email1@dominio.com.br<br>email2@dominio.com.br<br>email3@dominio.com.br</p>



<p>Salve com o formato CSV (arquivo separado por vírgula) e armazene em um local fácil para execução</p>



<p>Depois de salvar o arquivo execute o comando a seguir:</p>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">$path = "C:\caminho_para_o_csv\Users.csv"
$users = Import-Csv -Path $path
$roomName = "RoomMailbox"
foreach ($user in $users){
    Write-Host "Adicionando" $user.EmailAddress "na lista de BookInPolicy"
    Add-CalendarBookInPolicy -RoomName $roomName -User $User.EmailAddress 
}
</pre>



<p>$<strong>Path</strong> é o caminho até o arquivo CSV (recomendo salvar como <em>users.csv</em> porque aí é só fazer ctrl+c, ctrl+v mesmo).</p>



<p><strong>$users</strong> importa o arquivo CSV no caminho especificado.</p>



<p><strong>$roomName</strong> deve contar a informação da RoomMailbox em aspas.</p>



<h3>Conclusão</h3>



<p>Neste comando facilitamos uma regra que, no Exchange Online, seria bem complexa de se atingir: permitir que apenas um grupo específico de usuários possa enviar solicitações de agendamento para uma sala de reunião e garantir que pessoas que não estão dentro deste grupo recebam uma recusa automática. Obrigado e até a próxima!</p>
<!--kg-card-end: html-->
