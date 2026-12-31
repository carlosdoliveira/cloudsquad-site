---
title: "Como fazer Backup de uma VM do Azure"
description: "Os backups do Azure podem ser criados por meio do portal do Azure. Esse método fornece uma interface de usuário baseada em navegador para criar e configurar os backups do Azure e todos os recursos relacionados. Você..."
pubDate: 2017-11-07
updatedDate: 2018-06-25
slug: "como-fazer-backup-de-uma-vm-do-azure"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/05/logo-azure.png"
tags:
  - "Azure"
  - "Backup"
draft: false
---

<!--kg-card-begin: html--><p>Os backups do Azure podem ser criados por meio do portal do Azure. Esse método fornece uma interface de usuário baseada em navegador para criar e configurar os backups do Azure e todos os recursos relacionados. Você pode proteger seus dados fazendo backups em intervalos regulares. O Backup do Azure cria pontos de recuperação que são armazenados em cofres de recuperação com redundância geográfica. Este artigo fornece detalhes sobre como fazer backup de uma máquina virtual (VM) com o portal do Azure.</p>
<p>Este início rápido habilita o backup em uma VM do Azure existente. Se você precisar criar uma máquina virtual, poderá <a href="https://docs.microsoft.com/pt-br/azure/virtual-machines/windows/quick-create-portal" data-linktype="relative-path">criar uma máquina virtual com o portal do Azure</a>.</p>
<p><!--more--></p>
<h2 id="log-in-to-azure">Fazer logon no Azure</h2>
<p>Faça logon no Portal do Azure em <a href="http://portal.azure.com/" data-linktype="external">http://portal.azure.com</a>.</p>
<h2 id="select-a-vm-to-back-up">Selecionar uma máquina virtual para fazer backup</h2>
<p>Crie um backup diário agendado simples em um Cofre de Serviços de Recuperação.</p>
<ol>
<li>No menu à esquerda, selecione <strong>Máquinas virtuais</strong>.</li>
<li>Na lista, escolha uma máquina virtual para fazer backup. Se você tiver usado os comandos de início rápido da VM de exemplo, a VM se chamará <em>myVM</em> no grupo de recursos <em>myResourceGroup</em>.</li>
<li>Na seção <strong>Configurações</strong>, escolha <strong>Backup</strong>. A janela <strong>Habilitar backup</strong> será aberta.</li>
</ol>
<h2 id="enable-backup-on-a-vm">Habilitar o backup em uma máquina virtual</h2>
<p>Um cofre dos Serviços de Recuperação é um contêiner lógico que armazena os dados de backup para cada recurso protegido, como VMs do Azure. Quando o trabalho de backup para um recurso protegido é executado, ele cria um ponto de recuperação no cofre dos Serviços de Recuperação. Você pode usar um desses pontos de recuperação para restaurar dados para um determinado ponto no tempo.</p>
<ol>
<li>Selecione <strong>Criar novo</strong> e forneça um nome para o novo cofre, tais como <strong>myRecoveryServicesVault</strong>.</li>
<li>Se ainda não tiver selecionado, escolha <strong>Usar existente</strong> e então selecione o grupo de recursos da VM no menu suspenso.<img src="https://docs.microsoft.com/pt-br/azure/backup/media/quick-backup-vm-portal/enable-backup.png" alt="Habilitar o backup de VM no portal do Azure" data-linktype="relative-path" />Por padrão, o cofre é definido para o armazenamento com redundância geográfica. Para proteger ainda mais seus dados, esse nível de redundância de armazenamento garante que os dados de backup sejam replicados para uma região secundária do Azure a centenas de milhas de distância da região primária.Criar e usar políticas para definir quando um trabalho de backup é executado e por quanto tempo os pontos de recuperação serão armazenados. A política de proteção padrão executa um trabalho de backup a cada dia e retém pontos de recuperação por 30 dias. Você pode usar esses valores de política padrão para proteger rapidamente sua VM.</li>
<li>Para aceitar os valores de política de backup padrão, selecione <strong>Habilitar Backup</strong>.</li>
</ol>
<h2 id="start-a-backup-job">Iniciar um trabalho de backup</h2>
<p>Você pode iniciar um backup agora em vez de aguardar a política padrão executar o trabalho no horário agendado. O primeiro trabalho de backup cria um ponto de recuperação completa. Cada trabalho de backup depois que o backup inicial cria pontos de recuperação incremental. Os pontos de recuperação incrementais são eficientes em termos de armazenamento e de tempo, já que eles transferem somente as alterações feitas desde o último backup.</p>
<ol>
<li>Na janela <strong>Backup</strong> para sua VM, selecione <strong>Fazer backup agora</strong>.<img src="https://docs.microsoft.com/pt-br/azure/backup/media/quick-backup-vm-portal/backup-now.png" alt="Executar backup imediato de VM no portal do Azure" data-linktype="relative-path" /></li>
<li>Para aceitar a política de retenção de backup de 30 dias, deixe a data <strong>Reter Backup até</strong> padrão. Para iniciar o trabalho, selecione <strong>Backup</strong>.</li>
</ol>
<h2 id="monitor-the-backup-job">Monitorar o trabalho de backup</h2>
<p>Na janela <strong>Backup</strong> para sua VM, o status do backup e o número de pontos de restauração concluídos são mostrados. Quando o trabalho de backup da VM for concluído, as informações sobre a <strong>Hora do último backup</strong>, o <strong>Ponto de restauração mais recente</strong> e o <strong>Ponto de restauração mais antigo</strong> serão mostradas no lado direito da janela <strong>Visão geral</strong>.</p>
<h2 id="clean-up-deployment">Limpar implantação</h2>
<p>Quando não for mais necessária, você poderá desabilitar a proteção na máquina virtual, remover os pontos de restauração e o cofre dos Serviços de Recuperação, então excluir o grupo de recursos e recursos associados de VM</p>
<p>Se você pretende examinar um tutorial de Backup que explique como restaurar dados para sua VM, ignore as etapas desta seção e vá para <a href="https://docs.microsoft.com/pt-br/azure/backup/quick-backup-vm-portal#next-steps" data-linktype="self-bookmark">Próximas etapas</a>.</p>
<ol>
<li>Selecione a opção <strong>Backup</strong> para sua VM.</li>
<li>Selecione <strong>&#8230;Mais</strong> para mostrar opções adicionais, então escolha <strong>Parar backup</strong>.<img src="https://docs.microsoft.com/pt-br/azure/backup/media/quick-backup-vm-portal/stop-backup.png" alt="Interromper um backup de VM do portal do Azure" data-linktype="relative-path" /></li>
<li>Selecione <strong>Excluir Dados de Backup</strong> no menu suspenso.</li>
<li>Na caixa de diálogo <strong>Digite o nome do item de Backup</strong>, insira seu nome VM, como <em>myVM</em>. Selecionar <strong>Parar Backup</strong>Depois que o backup VM tiver sido interrompido e os pontos de recuperação removidos, você pode excluir o grupo de recursos. Se você tiver uma VM existente, poderá deixar o grupo de recursos e a VM em vigor.</li>
<li>No menu à esquerda, selecione <strong>Grupos de recursos</strong>.</li>
<li>Na lista, escolha o grupo de recursos. Se você tiver usado os comandos de início rápido de VM de exemplo, o grupo de recursos é denominado <em>myResourceGroup</em>.</li>
<li>Selecione <strong>Excluir grupo de recursos</strong>. Para confirmar, insira o nome do grupo de recursos, selecione <strong>Excluir</strong>.<img src="https://docs.microsoft.com/pt-br/azure/backup/media/quick-backup-vm-portal/delete-resource-group.png" alt="Excluir o grupo de recursos do portal do Azure" data-linktype="relative-path" /></li>
</ol>
<h2 id="next-steps">Próximas etapas</h2>
<p>Neste início rápido, você criou um cofre dos Serviços de Recuperação, habilitou a proteção em uma máquina virtual e criou o ponto de recuperação inicial. Para saber mais sobre os Serviços de Recuperação e o Backup do Azure, prossiga para os tutoriais.</p>
<p>Fonte: https://docs.microsoft.com/pt-br/azure/backup/quick-backup-vm-portal</p>
<!--kg-card-end: html-->
