---
title: "Copiar VM gerenciada entre assinaturas"
description: "Quando nos envolvemos em projetos de migração os cenários são os mais variados possíveis. Um deles envolve a movimentação de recursos entre assinaturas. A Microsoft aborda com bastante clareza este tópico e assim..."
pubDate: 2018-07-31
updatedDate: 2018-08-17
slug: "copiar-vm-gerenciada-entre-assinaturas"
featureImage: "/images/wordpress/2018/05/logo-azure.png"
tags:
  - "Azure"
  - "Máquinas Virtuais"
draft: false
---

<!--kg-card-begin: html-->Quando nos envolvemos em projetos de migração os cenários são os mais variados possíveis. Um deles envolve a movimentação de <strong>recursos entre assinaturas</strong>. A Microsoft aborda com bastante clareza este tópico e assim como ela é bem clara no que pode ser movido, ainda mais claro é <strong>o que não pode ser movido</strong>.

Neste post quero deixar uma correção do documento oficial mostrando um workaround voltado para VMs que usam <strong>disco gerenciado</strong>. Onde nós vamos migrar uma VM com disco gerenciado entre assinaturas.

<!--more-->

O script é bem claro. Basta trocar os parâmetros que vou deixar nesta lista e você não terá problemas em executar passo a passo.
<ul>
 	<li><strong>$sourceSubscriptionId</strong>: Id da assinatura de origem</li>
 	<li><strong>$targetSubscriptionId</strong>: Id da assinatura de destino</li>
 	<li><strong>$managedDiskName</strong>: Nome do disco gerenciado que será copiado</li>
 	<li><strong>$vmName</strong>: Nome da Máquina virtual de origem</li>
 	<li><strong>$sourceResourceGroupName</strong>: Nome do Grupo de recursos de Origem</li>
 	<li><strong>$targetResouceGroupName</strong>: Nome do grupo de recursos de Destino</li>
 	<li><strong>$location</strong>: local onde a nova VM será provisionada</li>
 	<li><strong>$virtualNetworkName</strong>: nome da Rede Virtual de destino</li>
 	<li><strong>$virtualMachineName</strong>: nome da <strong>nova Máquina Virtual</strong></li>
 	<li><strong>$virtualMachineSize</strong>: tamanho da nova Máquina virtual</li>
</ul>
<pre class="show-lang:1 lang:ps decode:true line-numbers " title="Migrar uma VM com disco Gerenciado">&lt;#
# Script: Migrar uma VM com disco Gerenciado
# Versão: 1.0.0
# Autor: Carlos Oliveira
# Créditos: Microsoft Docs por direcionar o método de implantação
#
#&gt;
#Forneça o Id da assinatura onde o disco atualmente reside
$sourceSubscriptionId='&lt;sourceSubscriptionId&gt;'

#Forneça o nome do grupo de recursos onde o disco está atualmente alocal
$sourceResourceGroupName='&lt;sourceResourceGroupName&gt;'

#Forneça o nome do disco gerenciado
$managedDiskName='&lt;managedDiskName&gt;'

#Forneça o nome da VM que precisará ser desligada
$vmName ='&lt;vmName&gt;'

#Selecionar assinatura de origem
Select-AzureRmSubscription -SubscriptionId $sourceSubscriptionId

#Forçar desligamento da VM que deve ser migrada
Stop-AzureRmVm -Name $vmName -ResourceGroupName $resourceGroupName -Force -Debug

#Obter a origem do disco gerenciado
$managedDisk= Get-AzureRMDisk -ResourceGroupName $sourceResourceGroupName -DiskName $managedDiskName

#Informar assinatura de destino
$targetSubscriptionId='&lt;targetSubscriptionId&gt;'

#Informar nome do grupo de recursos de destino
$targetResourceGroupName='&lt;targetResourceGroupName&gt;'

#Selecionar assinatura de destino para iniciar a cópia
Select-AzureRmSubscription -SubscriptionId $targetSubscriptionId

#Preparar operação de cópia
$diskConfig = New-AzureRmDiskConfig -SourceResourceId $managedDisk.Id -Location $managedDisk.Location -CreateOption Copy 

#Criar um novo disco gerenciado usando o disco da assinatura de origem como fonte
New-AzureRmDisk -Disk $diskConfig -DiskName $managedDiskName -ResourceGroupName $targetResourceGroupName -Debug

#adaptar subscriptionId para uma nova variável
$subscriptionId = $targetSubscriptionId

#adaptar nome do grupo de recursos para migração
$resourceGroupName = $targetResourceGroupName

#Adaptar variável do nome do disco gerenciado
$diskName = $managedDiskName

#Informar o local onde a VM será provisionada (informar o mesmo local de origem do disco)
$location = '&lt;location&gt;'

#Informar o nome da rede (esta rede deve residir no mesmo local de origem do disco)
$virtualNetworkName = '&lt;virtualNetworkName&gt;'

#Informar nome para a Máquina Virtual
$virtualMachineName = '&lt;virtualMachineName&gt;'

&lt;#Informar o nome da máquina virtual
#Para obter todos os tamanhos disponíveis para implantação usar o cmdlet: 
Get-AzureRmVMSize -Location $location
#&gt;
$virtualMachineSize = '&lt;Size&gt;'

#Selecionar assinatura de destino
Select-AzureRmSubscription -SubscriptionId $SubscriptionId

#Obter informações do novo disco gerenciado baseado em seu nome e grupo de recurso
$disk =  Get-AzureRmDisk -ResourceGroupName $resourceGroupName -DiskName $diskName

#Iniciar configuração da VM
$VirtualMachine = New-AzureRmVMConfig -VMName $virtualMachineName -VMSize $virtualMachineSize

#vincular o Id da Máquina Virtual ao disco de OS que será provisionado (Mudar Windows para Linux caso seja outro SO)
$VirtualMachine = Set-AzureRmVMOSDisk -VM $VirtualMachine -ManagedDiskId $disk.Id -CreateOption Attach -Windows

#Criar IP público para  VM
$publicIp = New-AzureRmPublicIpAddress -Name ($VirtualMachineName.ToLower()+'_ip') -ResourceGroupName $resourceGroupName -Location $location -AllocationMethod Dynamic -Debug

#Obter informações da VNET de destino
$vnet = Get-AzureRmVirtualNetwork -Name $virtualNetworkName -ResourceGroupName $resourceGroupName

#Criar uma NIC na primeira subnet que estiver na VNET
$nic = New-AzureRmNetworkInterface -Name ($VirtualMachineName.ToLower()+'_nic') -ResourceGroupName $resourceGroupName -Location $location -SubnetId $vnet.Subnets[0].Id -PublicIpAddressId $publicIp.Id

$VirtualMachine = Add-AzureRmVMNetworkInterface -VM $VirtualMachine -Id $nic.Id

#Criar a VM com o disco gerenciado
New-AzureRmVM -VM $VirtualMachine -ResourceGroupName $resourceGroupName -Location $location -Debug</pre>
Por hoje é isso pessoal, espero que vocês tenham aproveitado e não deixem de comentar se tiverem alguma sugestão.

Um abraço!<!--kg-card-end: html-->
