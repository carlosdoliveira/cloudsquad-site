---
title: "Automatizar inicialização e desligamento de VMs do Azure"
description: "Uma das coisas que mais pode tornar uma infraestrutura financeiramente inviável na nuvem é manter Máquinas Virtuais ligadas sem necessidadeSuponhamos que você tenha um servidor de arquivos na nuvem, mas o acesso só..."
pubDate: 2018-05-10
updatedDate: 2020-08-30
slug: "automatizar-inicializacao-e-desligamento-de-vms-do-azure"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/05/logo-azure.png"
tags:
  - "Automation"
  - "Azure"
  - "Máquinas Virtuais"
draft: false
---

<!--kg-card-begin: html-->&nbsp;

Uma das coisas que mais pode tornar uma infraestrutura financeiramente inviável na nuvem é manter Máquinas Virtuais ligadas sem necessidade

<!--more-->

<strong>Suponhamos que você tenha um servidor de arquivos na nuvem, mas o acesso só acontece durante entre 8:00 e 18:00.</strong>

<strong>A partir das 18:01 até 7:59 do dia seguinte, você está pagando por uma carga de trabalho ociosa, sem necessidade.</strong>

Assim, vou mostrar para vocês, de forma simples, como reduzir este tipo de custo para sua infraestrutura na nuvem.
<h3>Crie uma conta de automação</h3>
O que é uma conta de automação? Como o próprio nome diz é um recurso que possibilita a criação de automações para a sua assinatura. Ou seja, nada mais de fazer tarefas repetidas manualmente, deixe que o próprio <a href="https://azure.microsoft.com/en-us/services/automation/" target="_blank" rel="noopener noreferrer">Azure Automation</a> faça isso para você. O mais interessante é que os 500 primeiros minutos são&nbsp;<strong>gratuitos</strong>, portanto podemos criar esta automação sem haver qualquer impacto nos custos de sua atual infra na nuvem!

As contas de automação permitem a criação de&nbsp;<strong>runbook&nbsp;</strong>(acostume-se com este termo), que nada mais são que livros de receita, que armazenarão toda a nossa automação. Você pode criar todo o tipo de runbook que faça os mais diversos tipos de tarefa. Você pode ler mais sobre eles na <a href="https://docs.microsoft.com/en-us/azure/automation/" target="_blank" rel="noopener noreferrer">documentação oficial sobre Azure Automation</a>.

Vamos iniciar agora a criação da nossa automação!
<h3>1º Passo: Crie sua conta de automação</h3>
<ol>
 	<li>Clique em + Novo Serviço</li>
 	<li>Digite&nbsp;<strong>Automation</strong> e clique em&nbsp;<strong>Automação</strong>;</li>
 	<li>Na área de descrição, clique em&nbsp;<strong>Criar</strong>.</li>
</ol>
<img loading="lazy" class="aligncenter wp-image-868 size-full" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/05/automation-01.gif" alt="" width="800" height="389">

No formulário de criação preencha desta forma:
<ul>
 	<li><strong>Nome:&nbsp;</strong>AutomartionAcc</li>
 	<li><strong>Assinatura</strong>: Selecione a assinatura que você quer usar</li>
 	<li><strong>Grupo de Recursos</strong>: Neste caso estou criando um novo e chamando de &#8220;automation-rg&#8221;</li>
 	<li><strong>Localização</strong>: Escolha &#8220;Sul do Brasil&#8221;</li>
</ul>
<img loading="lazy" class="aligncenter wp-image-871 size-full" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/05/automation-02.gif" alt="" width="800" height="389">
<h3>2º Passo: Crie e publique um runbook</h3>
Clique em <strong>Editar</strong>; você será direcionado para a página de confecção do script. Lá, será bem simples. Nós vamos colocar o script que vou deixar abaixo, que fará toda a automação da inicialização da sua VM.
<pre class="line-numbers" data-line="18" data-start="1"><code class="language-powershell">Param(
 [string]$VmName,
 [string]$ResourceGroupName,
 [ValidateSet("Iniciar", "Desligar")]
 [string]$VmAction
)
# Autenticar na conta de automação
$Conn = Get-AutomationConnection -Name AzureRunAsConnection
Add-AzureRMAccount -ServicePrincipal -Tenant $Conn.TenantID `
-ApplicationID $Conn.ApplicationID -CertificateThumbprint $Conn.CertificateThumbprint
# Iniciar VM
IF ($VmAction -eq "Iniciar") {
    Start-AzureRmVM -Name $VmName -ResourceGroupName $ResourceGroupName
}
# Desligar VM
IF ($VmAction -eq "Desligar") {
    Stop-AzureRmVM -Name $VmName -ResourceGroupName $ResourceGroupName -Force
}</code></pre>
<strong>Salve</strong> as alterações e clique em&nbsp;<strong>Publicar</strong>.

<img loading="lazy" class="aligncenter size-full wp-image-875" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/05/automation-03.gif" alt="" width="800" height="389">
<h3>3º Passo: Crie um agendamento recorrente</h3>
Agora que nosso script foi publicado iniciaremos o processo de agendamento recorrente dele
<ul>
 	<li>Clique em <strong>Agendar</strong>;</li>
 	<li>Selecione <strong>Vincule um agendamento ao seu runbook</strong>;</li>
 	<li>Siga os passos para criar uma agenda que seja&nbsp;<strong>recorrente</strong>, a cada <strong>1 dia</strong>;</li>
 	<li>Clique em&nbsp;<strong>OK</strong> e vá para&nbsp;<strong>Configurar parâmetros e executar configurações</strong>;
<ul>
 	<li>Em <strong>VMName</strong>, digite o nome da VM que você deseja iniciar automaticamente;</li>
 	<li>Em <strong>ResourceGroupName</strong> coloque o nome do grupo de recurso em que sua VM está alocada;</li>
 	<li>Em <strong>VMAction</strong> use &#8220;Iniciar&#8221; ou &#8220;Desligar&#8221; (sem áspas);</li>
 	<li>Clique em&nbsp;<strong>OK;</strong></li>
</ul>
</li>
 	<li>Agora finalize e clique em&nbsp;<strong>OK</strong> novamente;</li>
</ul>
<img loading="lazy" class="aligncenter size-full wp-image-882" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/05/automation-04.gif" alt="" width="800" height="389">

Para conferir seus agendamentos, em sua conta de automação, clique em&nbsp;<strong>Agendas</strong> e você poderá ver todos os agendamentos criados.

<img loading="lazy" class="aligncenter size-full wp-image-884" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/05/agendas.png" alt="" width="1140" height="273" sizes="(max-width: 1140px) 100vw, 1140px" />
<div class="info"><b>Dica:</b>
Neste post estou mostrando o processo apenas para ligar automaticamente. Você pode trocar para &#8220;Desligar&#8221;, se quiser utilizar o desligamento agendado.</div>
&nbsp;
<h2>Conclusão</h2>
Pessoal, neste post vocês aprenderam a criar de forma realmente simples uma automação de como inicializar ou desligar VMs no Azure. Dentre as vantagens trazidas em criar estas automações podemos falar sobre a grande redução de custos que isto pode trazer no fim do mês, já que as VMs são cobradas apenas quando ligadas.

Muito obrigado e nos vemos em breve!<!--kg-card-end: html-->
