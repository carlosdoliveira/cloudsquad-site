---
title: "Gerenciar listas de distribuição"
description: "Fala pessoal tudo bem? Neste artigo quero te trazer alguns materiais e dicas que uso para gerenciar listas de distribuição usando PowerShell. Muita gente, só de ouvir falar no termo “PowerShell”, já fica bastante..."
pubDate: 2020-06-08
updatedDate: 2022-01-27
slug: "gerenciar-listas-de-distribuicao"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2017/12/logo-exchange.png"
tags:
  - "Exchange Online"
  - "Office 365"
  - "Office 365 Powershell"
draft: false
---

<!--kg-card-begin: html-->
<p>Fala pessoal tudo bem? Neste artigo quero te trazer alguns materiais e dicas que uso para gerenciar listas de distribuição usando <strong>PowerShell</strong>.</p>



<p>Muita gente, só de ouvir falar no termo “PowerShell”, já fica bastante receosa porque pensa que é algo muito difícil e o que eu quero mostrar para vocês é que não é bem assim.</p>



<p>O PowerShell veio para nos ajudar a ser muito mais produtivos por automatizar tarefas que exijam, principalmente, muita repetição. Neste artigo vamos explorar especificamente esta fantástica funcionalidade.</p>



<p>Este artigo é separado nas seguintes etapas:</p>



<ul><li><a href="#preparando-seu-ambiente">Preparando seu Ambiente</a></li><li><a href="#Criar-Listas-de-Distribuição">Criar Listas de Distribuição</a></li><li><a href="#Adicionando-múltiplos-usuários-a-uma-única-lista-de-distribuição">Adicionando múltiplos usuários a uma única lista de distribuição</a></li><li><a href="#Adicionando-múltiplos-usuários-a-múltiplas-listas-de-distribuição">Adicionando múltiplos usuários a múltiplas listas de distribuição</a></li><li><a href="#considerações-finais">Considerações Finais</a></li></ul>



<h2 id="Preparando-seu-ambiente">Preparando seu ambiente</h2>



<p>Se você for um parceiro crie um ambiente de demonstração na página a seguir: <a href="https://cdx.transform.microsoft.com/">https://cdx.transform.microsoft.com/</a>. Tão importante quanto a execução dos scripts, você precisa preparar seu ambiente para realizar as ações que estou para mostrar neste artigo. </p>



<p>Para que você não tenha problemas para implementação, tenha em mente os seguintes requisitos.:</p>



<ul><li>Acesso como administrador no Powershell;</li><li>Versão 5.1 do Powershell (para confirmar use o cmdlet <code>$PSVersionTable.PSVersion.ToString())</code>;</li><li>Módulo do Powershell para o Exchange Online (<strong><a href="https://docs.microsoft.com/en-us/powershell/exchange/exchange-online/exchange-online-powershell-v2/exchange-online-powershell-v2?view=exchange-ps" target="_blank" rel="noreferrer noopener">veja aqui como preparar este módulo</a></strong>);</li><li>(Opcional) Módulo v1 do Office 365 (<strong><a href="https://cloudsquad.com.br/o365/gerenciamento-do-office-365-via-powershell/" target="_blank" rel="noreferrer noopener">veja aqui como preparar este módulo</a></strong>).</li></ul>



<p>Caso você enfrente <strong>qualquer problema</strong> na execução dos comandos tenha certeza de que você está cumprindo os requisitos que estou apresentando e que não há qualquer restrição de internet onde você está no momento.</p>



<p>Além disso, veja se não teve qualquer erro de digitação e quando estiver confortável com os conceitos, siga adiante. Por fim, se tiver qualquer outra dúvida <strong>use a área de comentários</strong>, estou ativamente observando o engajamento do blog e quero que você termine este artigo com o máximo de clareza possível sobre este assunto.</p>



<p>Sem mais delongas, vamos começar!</p>



<h2 id="Criar-listas-de-distribuição">Criar listas de distribuição</h2>



<p>Iniciando com o básico neste primeiro Script nós vamos apenas criar uma lista de distribuição:</p>



<script src="https://gist.github.com/carlosdoliveira/b88814ccfc3ba187b186a4c4b9d82d38.js"></script>



<p>Até agora, sem novidades. Como faríamos se fossemos criar um conjunto de listas de distribuição? Digamos, quero adicionar as seguintes listas:</p>



<figure class="wp-block-table is-style-stripes"><table><tbody><tr><td><strong>Nome</strong><strong></strong></td><td><strong>Email</strong></td></tr><tr><td>Financeiro</td><td>financeiro@M365x484652.OnMicrosoft.com</td></tr><tr><td>RH</td><td>rh@M365x484652.OnMicrosoft.com</td></tr><tr><td>Diretoria</td><td>diretoria@M365x484652.OnMicrosoft.com</td></tr><tr><td>Gerência</td><td>gerencia@M365x484652.OnMicrosoft.com</td></tr><tr><td>Comercial</td><td>comercial@M365x484652.OnMicrosoft.com</td></tr><tr><td>Infraestrutura</td><td>infraestrutura@M365x484652.OnMicrosoft.com</td></tr><tr><td>Suporte</td><td>suporte@M365x484652.OnMicrosoft.com</td></tr><tr><td>Redes</td><td>redes@M365x484652.OnMicrosoft.com</td></tr><tr><td>TI</td><td>ti@M365x484652.OnMicrosoft.com</td></tr></tbody></table></figure>



<p>Neste caso o código vai tomar o seguinte formato e você vai perceber que ele vai se repetir <strong>inúmeras vezes</strong>.</p>



<script src="https://gist.github.com/carlosdoliveira/f0b7eaae35831ba0106f197eba95be4f.js"></script>



<p>Vamos às explicações:</p>



<p><code>$listas</code> (no plural) é a variável que vai armazenar <strong>todos os usuários</strong> que estavam na lista. Se tiver com dúvidas sobre como montar seu arquivo CSV dê uma olhada <strong><a href="https://cloudsquad.com.br/o365/referencia-de-planos-do-office-365-para-powershell/" target="_blank" rel="noreferrer noopener">neste link</a></strong>.</p>



<p><code>$lista</code> (no singular) é a variável que vai armazenar apenas um único usuário dentro da lista para realizar a repetição.</p>



<p>Sobre o <code>foreach</code>, podemos simplificar o uso dele desta forma:</p>



<pre class="EnlighterJSRAW" data-enlighter-language="generic" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">Paracada ($item na $coleção)
{
Realize-Ações -Item $item
}</pre>



<p>Ou seja, para cada <code>$item</code> dentro de uma <code>$coleção</code>, uma ação deve ser realizada para o <code>$item</code>. Desta forma, o foreach vai ler linha a linha da minha <code>$coleção</code> e, para cada <code>$item</code> localizado, ele irá aplicar a(s) ação(ões) que estiver entre chaves <code>{}</code>.</p>



<p>Para fechar este ponto, temos uma coisa: você reparou que junto com <code>$lista</code> temos um <code>.Nome</code> um <code>.Email</code>? Os <strong>cabeçalhos</strong> da nossa lista são compreendidos pelo powershell como <strong>atributos</strong> e você <strong>precisa</strong> dar a referência de qual dessas informações você quer usar durante o script. Portanto, para o <strong>nome </strong>da lista de distribuição eu uso <code>$lista.Nome</code> e para o <strong>PrimarySmtpAddress</strong> eu uso o <code>$lista.Email</code>.</p>



<p>Agora vamos ver se essa criação funcionou? Vou aproveitar a mesma execução anterior de repetição mas vou mudar apenas o código dentro das chaves <code>{}</code> para o que você vê abaixo:</p>



<script src="https://gist.github.com/carlosdoliveira/86e0a45038060b37faf2589e1a260b23.js"></script>



<p>O resultado esperado é algo mais ou menos assim:</p>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">PS C:\> foreach ($lista in $listas)
>> {
>>     Get-DistributionGroup -Identity $lista.Nome
>> }                                                                                                                                                                                            
Name       DisplayName GroupType PrimarySmtpAddress
----       ----------- --------- ------------------
Financeiro Financeiro  Universal financeiro@M365x484652.OnMicrosoft.com
RH         RH          Universal rh@M365x484652.OnMicrosoft.com
Diretoria  Diretoria   Universal diretoria@M365x484652.OnMicrosoft.com
Gerência   Gerência    Universal gerencia@M365x484652.OnMicrosoft.com
Comercial  Comercial   Universal comercial@M365x484652.OnMicrosoft.com
Infraes... Infraest... Universal infraestrutura@M365x484652.OnMicros...
Suporte    Suporte     Universal suporte@M365x484652.OnMicrosoft.com
Redes      Redes       Universal redes@M365x484652.OnMicrosoft.com
TI         TI          Universal ti@M365x484652.OnMicrosoft.com</pre>



<p class="info"><strong>Importente:</strong><br>Se você teve dificuldade em qualquer uma das atividades volte e tente novamente, a partir de agora a coisa vai ficar mais séria.</p>



<h2 id="Adicionando-múltiplos-usuários-à-uma-única-lista-de-distribuição">Adicionando múltiplos usuários à uma única lista de distribuição</h2>



<p>Agora que nossos grupos estão criados é hora de adicionar alguns membros, certo?</p>



<p>Para fazer esta ação eu montei uma lista com os seguintes usuários:</p>



<figure class="wp-block-table is-style-stripes"><table><tbody><tr><td><strong>Email</strong><strong></strong></td></tr><tr><td>DebraB@M365x484652.OnMicrosoft.com</td></tr><tr><td>MeganB@M365x484652.OnMicrosoft.com</td></tr><tr><td>BrianJ@M365x484652.OnMicrosoft.com</td></tr><tr><td>GradyA@M365x484652.OnMicrosoft.com</td></tr><tr><td>GerhartM@M365x484652.OnMicrosoft.com</td></tr><tr><td>AllanD@M365x484652.OnMicrosoft.com</td></tr><tr><td>MiriamG@M365x484652.OnMicrosoft.com</td></tr><tr><td>BiancaP@M365x484652.OnMicrosoft.com</td></tr><tr><td>LeeG@M365x484652.OnMicrosoft.com</td></tr></tbody></table></figure>



<p>Salvei esta lista no bloco de notas como “users.csv” porque vou usar daqui a pouco.</p>



<p>Vamos inicialmente adicionar os usuários à lista <strong>Contabilidade</strong>, que criamos inicialmente para você pegar o ritmo da repetição.</p>



<p>Vou usar o cmdlet <code>Add-DistributionGroupMember</code> para adicionar e vou usar o nosso conhecido foreach.</p>



<script src="https://gist.github.com/carlosdoliveira/3bfc1f8de2a875daae081fcdb26dc00e.js"></script>



<p>Vamos às explicações:</p>



<p><code>$group </code>é uma variável que vai apenas armazenar o e-mail da lista de distribuição.</p>



<p><code>$users </code>(no plural) é a variável que vai armazenar <strong>todos os usuários</strong> que estavam na lista. Se tiver com dúvidas sobre como montar seu arquivo CSV dê uma olhada <strong><a href="https://cloudsquad.com.br/o365/referencia-de-planos-do-office-365-para-powershell/">neste link</a></strong>.</p>



<p><code>$user </code>(no singular) é a variável que vai armazenar apenas um único usuário dentro da lista para realizar a repetição.</p>



<p>Para finalizar, você deve ter reparado que a variável <code>$user</code> está, mais uma vez, chamando o atributo <code>$user.Email</code>, certo? Pois é, veja que a primeira linha da minha lista é exatamente o mesmo <strong>Email</strong> e, portanto, o comando <code>Import-Csv</code> entende que <strong>Email</strong> é o cabeçalho da lista.</p>



<p>Depois de executar o comando, normalmente você não tem nenhum output se o usuário foi adicionado com sucesso. Se o mesmo aconteceu com você, já pode comemorar porque possivelmente o comando foi executado corretamente!</p>



<p>A título de curiosidade, vou conferir os usuários adicionados na lista <strong>Contabilidade</strong>, e isso é o que eu espero receber:</p>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">PS C:\WINDOWS\system32> Get-DistributionGroupMember -Identity Contabilidade

Name                     RecipientType
----                     -------------
MeganB                   UserMailbox
DebraB                   UserMailbox
LeeG                     UserMailbox
AllanD                   UserMailbox
GerhartM                 User
BiancaP                  User
GradyA                   UserMailbox
MiriamG                  UserMailbox
Brian Johnson (TAILSPIN) UserMailbox</pre>



<p>Terminamos esta fase com todos os usuários devidamente adicionados à lista de distribuição. Novamente, se houve alguma dúvida, volte alguns passos antes de continuar.</p>



<h2 id="Adicionar-múltiplos-usuários-a-múltiplas-listas-de-distribuição">Adicionar múltiplos usuários a múltiplas listas de distribuição</h2>



<p>Agora, vamos lá&#8230; E quando você tem várias listas de distribuição e para cada uma delas você tem um conjunto de membros que precisam ser adicionados em cada um dos grupos, como fica?</p>



<p>Primeiro vamos pensar em como vamos montar uma tabela que possa cumprir os seguintes requisitos:</p>



<ul><li>Precisa ter o nome da Lista em que os usuários serão adicionados;</li><li>Precisa ter uma lista de membros que vão ser adicionados para cada uma das listas.</li></ul>



<p>Não tem uma resposta certa aqui, mas esta forma foi a que imaginei e que pode resolver ambos problemas de maneira rápida e fácil: &nbsp;</p>



<p>Primeira forma é colocar 1 única linha para cada departamento e ter uma divisão de cada um dos membros em uma segunda coluna.</p>



<figure class="wp-block-table alignwide is-style-stripes"><table class="has-fixed-layout"><tbody><tr><td><strong>Lista</strong></td><td><strong>Membros</strong></td></tr><tr><td>Financeiro</td><td>DebraB@M365x484652.OnMicrosoft.com;MeganB@M365x484652.OnMicrosoft.com;BrianJ@M365x484652.OnMicrosoft.com;GradyA@M365x484652.OnMicrosoft.com;GerhartM@M365x484652.OnMicrosoft.com;</td></tr><tr><td>RH</td><td>AllanD@M365x484652.OnMicrosoft.com;MiriamG@M365x484652.OnMicrosoft.com;BiancaP@M365x484652.OnMicrosoft.com;LeeG@M365x484652.OnMicrosoft.com;Rainier@M365x484652.OnMicrosoft.com;</td></tr><tr><td>Diretoria</td><td>LynneR@M365x484652.OnMicrosoft.com;PradeepG@M365x484652.OnMicrosoft.com;LidiaH@M365x484652.OnMicrosoft.com;Baker@M365x484652.OnMicrosoft.com;JoniS@M365x484652.OnMicrosoft.com</td></tr><tr><td>Gerência</td><td>PattiF@M365x484652.OnMicrosoft.com;IsaiahL@M365x484652.OnMicrosoft.com;NestorW@M365x484652.OnMicrosoft.com;AdeleV@M365x484652.OnMicrosoft.com;</td></tr><tr><td>Comercial</td><td>CameronW@M365x484652.OnMicrosoft.com;DiegoS@M365x484652.OnMicrosoft.com;AutomateB@M365x484652.OnMicrosoft.com;RaulR@M365x484652.OnMicrosoft.com</td></tr><tr><td>Infraestrutura</td><td>Hood@M365x484652.OnMicrosoft.com;JohannaL@M365x484652.OnMicrosoft.com;ChristieC@M365x484652.OnMicrosoft.com;AlexW@M365x484652.OnMicrosoft.com;IrvinS@M365x484652.OnMicrosoft.com;</td></tr><tr><td>Suporte</td><td>AllanD@M365x484652.OnMicrosoft.com;MiriamG@M365x484652.OnMicrosoft.com;BiancaP@M365x484652.OnMicrosoft.com;LeeG@M365x484652.OnMicrosoft.com;Rainier@M365x484652.OnMicrosoft.com;</td></tr><tr><td>Redes</td><td>IrvinS@M365x484652.OnMicrosoft.com;Adams@M365x484652.OnMicrosoft.com;DeliaD@M365x484652.OnMicrosoft.com;Stevens@M365x484652.OnMicrosoft.com;Crystal@M365x484652.OnMicrosoft.com;</td></tr><tr><td>TI</td><td>LynneR@M365x484652.OnMicrosoft.com;PradeepG@M365x484652.OnMicrosoft.com;LidiaH@M365x484652.OnMicrosoft.com;Baker@M365x484652.OnMicrosoft.com;JoniS@M365x484652.OnMicrosoft.com;PattiF@M365x484652.OnMicrosoft.com;IsaiahL@M365x484652.OnMicrosoft.com;NestorW@M365x484652.OnMicrosoft.com;AdeleV@M365x484652.OnMicrosoft.com;</td></tr></tbody></table></figure>



<p>Entretanto, como nós vamos conseguir preparar um powershell que possa atender a tantas coisas ao mesmo tempo?</p>



<p>Nosso powershell precisa olhar linha a linha, saber que para cada <strong>grupo</strong> cada um dos usuários, <strong>separados por “;”</strong>, deverá ser adicionado individualmente. </p>



<p>Parece desafiador, mas é perfeitamente possível de fazer.</p>



<script src="https://gist.github.com/carlosdoliveira/49c6fcb26cd5332dea647aca0be54f26.js"></script>



<p>Aqui temos alguns elementos novos que quero mostrar para vocês. Contudo, não vou entrar na parte das variáveis e do <code>foreach</code>, porque como já os mencionei acima, não quero ser repetitivo.</p>



<h3 id="vamos-aos-detalhes-sobre-estes-novos-elementos">Vamos aos detalhes sobre estes novos elementos</h3>



<p>Iniciamos com a forma em como estamos manipulando o script, porque tudo acontece enquanto a variável <code>$objects </code>está sendo consultada.</p>



<p>Repare também que, se você apenas executar a variável <code>$objects</code>, o PowerShell vai retornar uma tabela para você com as colunas Listas e Membros.</p>



<p>Sendo assim, vou aplicar uma repetição usando <code>Foreach-Object</code>. Lá, eu apenas criei as variáveis Listas e Membros para os respectivos atributos. </p>



<p>Em seguida, você pode ver uma função <code>if ($membros){}</code> e o objetivo dele é justamente identificar se existem membros para cada uma das listas apresentadas.<br>Vamos supor que tivéssemos uma lista a mais e não tivesse nenhum membro lá; neste caso, o <code>if</code> geraria um valor <code>false</code> para mim e não iria executar a operação em seguida, que é o nosso <code>foreach</code>.</p>



<p>Importante falar sobre a variável <code>$Membros</code>. Se vocês repararem eu coloco que o atributo <code>$_.Membros</code> deve ser separado por “<code>;</code>”. Desta forma, uma <strong>sub-lista</strong> é criada e, cada vez que aparecer “<code>;</code>” uma nova linha é adicionada. Neste caso, meus usuários armazenados em <code>$Membros</code>, e separados por “<code>;</code>”, se tornam uma sub-lista mais ou menos assim:</p>



<figure class="wp-block-table"><table><tbody><tr><td>DebraB@M365x484652.OnMicrosoft.com</td></tr><tr><td>MeganB@M365x484652.OnMicrosoft.com</td></tr><tr><td>BrianJ@M365x484652.OnMicrosoft.com</td></tr><tr><td>GradyA@M365x484652.OnMicrosoft.com</td></tr><tr><td>GerhartM@M365x484652.OnMicrosoft.com</td></tr></tbody></table></figure>



<p>E é esta sublista que será processada pelo comando <code>Add-DistributionGroupMember</code>. Individualmente o cmdlet vai identificar os usuários, se são válidos, e em caso positivo adicioná-lo na Lista de Distribuição.</p>



<p>Finalmente, quando eu executar o <code>Foreach</code>, cada membro será adicionado individualmente para as listas de distribuição conforme suas designações. </p>



<p>Para finalizar o assunto, quero aproveitar para falar também sobre fazer um “teste” antes de sair executando o comando. </p>



<p>Para evitar erros, é importante testar exaustivamente seu código até que você tenha certeza de que, o comando executado, vai realizar somente o que você está solicitando. Desta forma, quero ressaltar a importância do <code>-WhatIf</code> no Powershell.</p>



<h2 id="considerações-finais">Considerações finais</h2>



<p>O objetivo deste tópico foi trazer uma visão de como tornar sua vida muito mais fácil com o Powershell e, não posso deixar de incluir a importância de realizar testes, antes de efetivamente executar os comandos. Como exemplo, vamos usar o último script que mostrei aqui e como poderíamos fazer um “teste”, antes de efetivamente executar o comando:</p>



<script src="https://gist.github.com/carlosdoliveira/0ee971b09be39ca3db3a08664c7a8fc6.js"></script>



<p>Viu a diferença? O script está quase igual ao que coloquei antes, porém aqui temos a presença do <code>-WhatIf</code> e este switch é <strong>essencial</strong> para os testes, porque aqui temos o faz-de-conta e qualquer erro, que possivelmente pudesse ocorrer no script, seria apresentado aqui na tela. No nosso caso, pudemos ver que tudo foi bem sucedido, o que nos dá bandeira verde para seguirmos com a execução real do script, como vocês podem ver abaixo:</p>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">PS C:\> $Objects | ForEach-Object {
>>     $Lista= $_.Lista
>>     $Membros = $_.Membros -split ";"
>>     IF ($Membros) {
>>         ForEach ($Membro in $Membros) {
>>             Add-DistributionGroupMember -Identity $Lista -Member $Membro -WhatIf
>>         }
>>     }
>> }                                                                                                                                                                                            What if: Adicionando membro do grupo de distribuição "DebraB@M365x484652.OnMicrosoft.com" ao grupo de distribuição "Financeiro".
What if: Adicionando membro do grupo de distribuição "MeganB@M365x484652.OnMicrosoft.com" ao grupo de distribuição "Financeiro".
What if: Adicionando membro do grupo de distribuição "BrianJ@M365x484652.OnMicrosoft.com" ao grupo de distribuição "Financeiro".
What if: Adicionando membro do grupo de distribuição "GradyA@M365x484652.OnMicrosoft.com" ao grupo de distribuição "Financeiro".
What if: Adicionando membro do grupo de distribuição "GerhartM@M365x484652.OnMicrosoft.com" ao grupo de distribuição "Financeiro".
What if: Adicionando membro do grupo de distribuição "AllanD@M365x484652.OnMicrosoft.com" ao grupo de distribuição "RH".
What if: Adicionando membro do grupo de distribuição "MiriamG@M365x484652.OnMicrosoft.com" ao grupo de distribuição "RH".
What if: Adicionando membro do grupo de distribuição "BiancaP@M365x484652.OnMicrosoft.com" ao grupo de distribuição "RH".
What if: Adicionando membro do grupo de distribuição "LeeG@M365x484652.OnMicrosoft.com" ao grupo de distribuição "RH".
What if: Adicionando membro do grupo de distribuição "Rainier@M365x484652.OnMicrosoft.com" ao grupo de distribuição "RH".
What if: Adicionando membro do grupo de distribuição "LynneR@M365x484652.OnMicrosoft.com" ao grupo de distribuição "Diretoria".
What if: Adicionando membro do grupo de distribuição "PradeepG@M365x484652.OnMicrosoft.com" ao grupo de distribuição "Diretoria".
What if: Adicionando membro do grupo de distribuição "LidiaH@M365x484652.OnMicrosoft.com" ao grupo de distribuição "Diretoria".
What if: Adicionando membro do grupo de distribuição "Baker@M365x484652.OnMicrosoft.com" ao grupo de distribuição "Diretoria".
What if: Adicionando membro do grupo de distribuição "JoniS@M365x484652.OnMicrosoft.com" ao grupo de distribuição "Diretoria".
What if: Adicionando membro do grupo de distribuição "PattiF@M365x484652.OnMicrosoft.com" ao grupo de distribuição "Gerência".
What if: Adicionando membro do grupo de distribuição "IsaiahL@M365x484652.OnMicrosoft.com" ao grupo de distribuição "Gerência".
What if: Adicionando membro do grupo de distribuição "NestorW@M365x484652.OnMicrosoft.com" ao grupo de distribuição "Gerência".
What if: Adicionando membro do grupo de distribuição "AdeleV@M365x484652.OnMicrosoft.com" ao grupo de distribuição "Gerência".
What if: Adicionando membro do grupo de distribuição "CameronW@M365x484652.OnMicrosoft.com" ao grupo de distribuição "Comercial".
What if: Adicionando membro do grupo de distribuição "DiegoS@M365x484652.OnMicrosoft.com" ao grupo de distribuição "Comercial".
What if: Adicionando membro do grupo de distribuição "AutomateB@M365x484652.OnMicrosoft.com" ao grupo de distribuição "Comercial".
What if: Adicionando membro do grupo de distribuição "RaulR@M365x484652.OnMicrosoft.com" ao grupo de distribuição "Comercial".
What if: Adicionando membro do grupo de distribuição "Hood@M365x484652.OnMicrosoft.com" ao grupo de distribuição "Infraestrutura".
What if: Adicionando membro do grupo de distribuição "JohannaL@M365x484652.OnMicrosoft.com" ao grupo de distribuição "Infraestrutura".
What if: Adicionando membro do grupo de distribuição "ChristieC@M365x484652.OnMicrosoft.com" ao grupo de distribuição "Infraestrutura".</pre>



<p>Com isso, eu concluo meu tópico sobre gerenciamento de listas de distribuição. O que você gostaria que eu explorasse mais sobre listas de distribuição? Me deixe seus comentários!</p>



<p>Obrigado por ter lido até aqui e nos vemos em breve!</p>
<!--kg-card-end: html-->
