---
title: "Gerenciamento do Office 365 via Powershell"
description: "Muitos administradores têm receio de usar a ferramenta, no entanto o Powershell acaba sendo um mal necessário para toda e qualquer tarefa administrativa que demande resultados em massa. No entanto, temos um excelente..."
pubDate: 2016-01-25
updatedDate: 2020-06-08
slug: "gerenciamento-do-office-365-via-powershell"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2016/01/logo-powershell.png"
tags:
  - "Office 365"
  - "Office 365 Powershell"
draft: false
---

<!--kg-card-begin: html-->
<p>Muitos administradores têm receio de usar a ferramenta, no entanto o Powershell acaba sendo um mal necessário para toda e qualquer tarefa administrativa que demande resultados em massa.</p>



<p>No entanto, temos um excelente artigo no TechNet que mostra que o gerenciamento não é tão complicado assim. Portanto, deixarei alguns códigos como um &#8220;livro de receitas&#8221; para o gerenciamento do Powershell.</p>



<ol><li>Pré-requisitos</li><li>Como se conectar</li><li>Gerenciamento em massa</li></ol>



<!--more-->



<h3>Pré-requisitos</h3>



<p>O primeiro passo, e mais importante é assegurar-se que você tenha duas coisas:</p>



<ol><li><a href="http://go.microsoft.com/fwlink/p/?linkid=286152" target="_blank" rel="noopener noreferrer">Microsoft Online Services Sign-in Assistant for IT Professionals RTW</a>;</li><li><a href="https://www.microsoft.com/en-us/download/details.aspx?id=54616" target="_blank" rel="noopener noreferrer">Windows Management Framework (WMF) 5.1</a>;</li></ol>



<div class="info"><strong>Importante</strong>:<br>Sem estes dois itens instalado na sua máquina, <strong>nenhum dos cmdlets apresentados aqui funcionarão</strong>.</div>



<h3>Como se conectar</h3>



<p>Concluída a parte da instalação, começaremos a utilizar os cmdlets para acessar o portal do Office 365 e iniciar as configurações iniciais.</p>



<p>Utilizaremos apenas três cmdlets. Deixarei os três citados abaixo e explicarei detalhadamente o que cada um significa.</p>



<pre class="EnlighterJSRAW" data-enlighter-language="powershell" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">#######################################################################################
# Instalando e configurando o módulo de gerenciamento do Azure Active Directory
# 
# Autor:                    Carlos Oliveira
# Versão:                   2.0
# Data de modificação:      11/05/2018
# Modificado por último:    cdaniel.oliveira@Outlook.com
# 
#######################################################################################
#
#Instalar o serviço de conexão do Office 365
Install-Module MSOnline
#Terminada a instalação, armazene sua credencial do Office 365
$Credential=Get-Credential
#Connecte-se ao serviço do Office 365
Connect-MsolService -Credential $Credential</pre>



<p>Ao utilizar o comando <span class="lang:ps decode:true  crayon-inline">$Credential=Get-Credential</span>&nbsp;, aparecerá um pop-up muito parecido com este:Agora às explicações:</p>



<div class="wp-block-image"><figure class="aligncenter"><img loading="lazy" width="322" height="262" src="https://cloudsquad.blob.core.windows.net/content/2017/12/1.png" alt="" class="wp-image-630" sizes="(max-width: 322px) 100vw, 322px" /></figure></div>



<p>Neste pop-up vamos inserir nossa conta de <strong>administrador do Office 365</strong>. O grande ponto é que não haverá qualquer validação durante esta etapa, porque estamos apenas inserindo as credenciais nesta variável <span style="color: #ff0000;">$Credential</span>.</p>



<h4>Como saber se esta etapa deu Certo?</h4>



<p>Para saber se esta etapa deu certo, basta utilizar o Cmdlet <code class="language-powershell">Get-MsolUser</code>. Ele é responsável por carregar todos os usuários ativos no seu Tenant de Office 365.</p>



<div class="wp-block-image"><figure class="aligncenter"><img loading="lazy" width="858" height="630" src="https://cloudsquad.blob.core.windows.net/content/2017/12/2-final.png" alt="" class="wp-image-627" sizes="(max-width: 858px) 100vw, 858px" /></figure></div>



<h3><strong>Gerenciamento em massa</strong></h3>



<p>A partir deste momento você está conectado ao tenant e já pode realizar funções como:</p>



<ul><li>Adicionar ou remover usuários em massa;</li><li>Atribuir licenças para múltiplos usuários;</li><li>Realizar ajustes de locais de usuários (quando estes possuem identidade exclusiva na nuvem).</li></ul>



<h4>Adicionar ou remover usuários em massa</h4>



<p>O recurso para adição e remoção de usuários em massa consiste na criação e importação de um arquivo .csv (Comma-Separated Values). A criação do arquivo pode ser facilmente realizada por meio do Microsoft Excel.</p>



<p>Aqui segue um exemplo de um arquivo que poderá ser importado usando powershell.</p>



<div class="wp-block-image"><figure class="aligncenter"><img loading="lazy" width="669" height="153" src="https://cloudsquad.blob.core.windows.net/content/2017/12/31.png" alt="" class="wp-image-629" sizes="(max-width: 669px) 100vw, 669px" /></figure></div>



<p>Neste exemplo serão importadas algumas informações, no entanto, o que é importante saber: Apenas o DisplayName e o UserPrincipalName são informações obrigatórias para a importação. O resto pode ser adicionado no Office 365 normalmente.</p>



<p>Outro ponto: defini a senha para <strong>Mudar@123&nbsp;</strong>pois, de acordo com as políticas de segurança da empresa, é necessário que as senhas sigam o nível mínimo de complexibilidade, mesmo quando a identidade é apenas na nuvem.</p>



<p>Para importar os usuários utilizarei o seguinte script:</p>



<pre class="EnlighterJSRAW" data-enlighter-language="generic" data-enlighter-theme="" data-enlighter-highlight="" data-enlighter-linenumbers="" data-enlighter-lineoffset="" data-enlighter-title="" data-enlighter-group="">Import-Csv -Path &lt;InputCSVFile> | 
foreach { 
    New-MsolUser -DisplayName $_.DisplayName -FirstName $_.FirstName -LastName $_.LastName -UserPrincipalName $_.UserPrincipalName -UsageLocation $_.UsageLocation [-Password $_.Password] 
} | 
Export-Csv -Path &lt;OutputCSVFile></pre>



<p><strong>&lt;InputCSVFile&gt;</strong> se refere ao local onde seu arquivo .csv foi salvo, e a partir desta referência, faremos a criação e configuração dos novos usuários.</p>



<p><strong>&lt;OutputCSVFile&gt;&nbsp;</strong>é o local onde iremos armazenar nosso relatório de importação. A importação sendo feita com sucesso ou não, o relatório será gerado, portanto é interessante fazê-lo a título de documentação de processos.</p>



<p>Após realizar o processo, podemos utilizar&nbsp;o cmdlet&nbsp;<code class="language-powershell">Get-MsolUser -UnlicensedUsersOnly</code>para validar a criação dos usuários:</p>



<div class="wp-block-image"><figure class="aligncenter"><img loading="lazy" width="518" height="126" src="https://cloudsquad.blob.core.windows.net/content/2017/12/4.png" alt="" class="wp-image-628" sizes="(max-width: 518px) 100vw, 518px" /></figure></div>



<div class="warning"><strong>Observação</strong>:<br>Note que eu usei o parâmetro&nbsp;<code class="language-powershell">-UnlicensedUsersOnly</code> e isso significa que eu não vou puxar&nbsp;<strong>todos os usuários ativos</strong>, e sim,&nbsp;<strong>todos os usuários ativos que não possuem licenças</strong>.</div>



<div class="info"><strong>Dica</strong>:<br>Caso você tenha interesse em conhecer mais comandos , recomendo fortemente acessar o artigo&nbsp;<a href="https://technet.microsoft.com/pt-br/library/dn568031.aspx" target="_blank" rel="noopener noreferrer">Gerenciar o Office 365 com o Office 365 PowerShell</a>&nbsp;(abrir este link abre uma nova aba).</div>



<h3>Conclusão</h3>



<p>Neste tópico você aprendeu a conectar no seu painel do Office 365 bem como alguns comandos simples para Criar novos usuários em massa, analisar usuários licenciados e não licenciados, além de atribuir licenças em massa a estes usuários criados.</p>



<p>Não deixe de comentar sobre outras dicas relacionadas ao gerenciamento do Office 365 por Powershell, além de dar o feedback a respeito deste tópico.</p>
<!--kg-card-end: html-->
