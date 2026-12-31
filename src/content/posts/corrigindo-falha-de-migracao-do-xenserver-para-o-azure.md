---
title: "Corrigindo falha de migração do XenServer para o Azure"
description: "Fala pessoal! Tudo bem? Vou fugir um pouco do assunto de M365 para passar uma experiência que tive em uma migração para o Microsoft Azure. Para você que está migrando da Citrix On-premises para o Azure, este artigo é..."
pubDate: 2020-08-20
updatedDate: 2020-08-30
slug: "corrigindo-falha-de-migracao-do-xenserver-para-o-azure"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/05/logo-azure.png"
tags:
  - "Azure"
  - "Máquinas Virtuais"
draft: false
---

<!--kg-card-begin: html-->
<p>Fala pessoal! Tudo bem? Vou fugir um pouco do assunto de M365 para passar uma experiência que tive em uma migração para o Microsoft Azure. Para você que está migrando da Citrix On-premises para o Azure, este artigo é para você!</p>



<!--more-->



<hr class="wp-block-separator"/>



<p>O cenário é resumidamente assim: em uma migração de XenServer para o Microsoft Azure e tive um problema muito peculiar, ao fazer o failover para a nuvem. Todas as VMs Windows, durante o failover, inicializavam esta tela: </p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="640" height="480" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/08/secutiry.bmp" alt="" class="wp-image-2648" sizes="(max-width: 640px) 100vw, 640px" /><figcaption>tela de oções de recuperação de sistema</figcaption></figure></div>



<p>Pelo fato de tudo aparecer a tela de recuperação de sistema, eu não tinha como interagir com a Máquina virtual. Após uma análise com o time Premier da Microsoft, este foi o <em>finding </em>que eles tiveram:</p>



<p></p>



<div class="wp-container-2 wp-block-group"><div class="wp-block-group__inner-container">
<p>Findings</p>



<p class="has-colibri-color-13-color has-text-color"><code>=======<br>1. Dump Info<br>Dump Name: memory2.dmp<br>Windows 7 Kernel Version 7601 (Service Pack 1) UP Free x64<br>Product: WinNt<br>Built by: 7601.24545.amd64fre.win7sp1_ldr_escrow.200102-1707<br>Kernel base = 0xfffff800`01666000 PsLoadedModuleList = 0xfffff800`0189fc90<br>System Uptime: 0 days 0:00:00.671<br>Bugcheck: 7E (FFFFFFFFC0000005, 220, FFFFF880009B0C68, FFFFF880009B04D0)<br>Kernel Complete Dump File: Full address space is available.<br>&nbsp;<br>2. Bugcheck<br>SYSTEM_THREAD_EXCEPTION_NOT_HANDLED (7e)<br>This is a very common bugcheck.&nbsp; Usually the exception address pinpoints<br>the driver/function that caused the problem.&nbsp; Always note this address<br>as well as the link date of the driver/image that contains this address.<br>Arguments:<br>Arg1: ffffffffc0000005, The exception code that was not handled<br>Arg2: 0000000000000220, The address that the exception occurred at<br>Arg3: fffff880009b0c68, Exception Record Address<br>Arg4: fffff880009b04d0, Context Record Address<br>&nbsp;<br>3. Call Stack<br># Child-SP&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; RetAddr&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Call Site<br>00 fffff880`009afca8 fffff800`01a091a4 nt!KeBugCheckEx<br>01 fffff880`009afcb0 fffff800`019c29ec nt!PspUnhandledExceptionInSystemThread+0x24<br>02 fffff880`009afcf0 fffff800`016e8248 nt!PspSystemThreadStartup$filt$0+0xe<br>03 fffff880`009afd20 fffff800`017011fd nt!__C_specific_handler+0x8c<br>04 fffff880`009afd90 fffff800`016c1125 nt!RtlpExecuteHandlerForException+0xd<br>05 fffff880`009afdc0 fffff800`017e0eee nt!RtlDispatchException+0x415<br>06 fffff880`009b04a0 fffff800`017083c2 nt!KiDispatchException+0x17e<br>07 fffff880`009b0b30 fffff800`017060a8 nt!KiExceptionDispatch+0xc2<br>08 fffff880`009b0d10 00000000`00000220 nt!KiPageFault+0x428<br>09 fffff880`009b0ea0 fffff880`011db028 0x220<br>0a fffff880`009b0ea8 fffffa83`02095910 xen+0x1028<br>0b fffff880`009b0eb0 fffff880`009b0f50 0xfffffa83`02095910<br>0c fffff880`009b0eb8 fffff880`011e6239 0xfffff880`009b0f50<br>0d fffff880`009b0ec0 fffff880`011de202 xen!HypercallPopulate+0xd9<br>0e fffff880`009b0ef0 fffff880`011dc420 xen!XenVersion+0x22<br>0f fffff880`009b0f20 fffff880`01001bd8 xen!XenTouch+0x50<br>10 fffff880`009b0f80 fffff800`01bedc48 xenfilt+0x1bd8<br>11 fffff880`009b1140 fffff800`01bedd9e nt!IopInitializeBuiltinDriver+0x368<br>12 fffff880`009b1210 fffff800`01bedfa2 nt!PnpInitializeBootStartDriver+0xbe<br>13 fffff880`009b1290 fffff800`01b4c229 nt!PnpLoadBootFilterDriver+0x142<br>14 fffff880`009b1300 fffff800`019cfd61 nt!PipCallDriverAddDeviceQueryRoutine+0x269<br>15 fffff880`009b1400 fffff800`0193543a nt!RtlpCallQueryRegistryRoutine+0x9ae65<br>16 fffff880`009b1480 fffff800`01a84c96 nt!RtlQueryRegistryValues+0x17e<br>17 fffff880`009b1550 fffff800`01a84f6f nt!PipCallDriverAddDevice+0x5d6<br>18 fffff880`009b1700 fffff800`01bec95e nt!PiProcessAddBootDevices+0x4f<br>19 fffff880`009b1730 fffff800`01ac7ed1 nt!PipAddDevicesToBootDriverWorker+0x1e<br>1a fffff880`009b1760 fffff800`01bdf0c3 nt!PipApplyFunctionToServiceInstances+0x1e1<br>1b fffff880`009b17e0 fffff800`01bee7bc nt!PipAddDevicesToBootDriver+0x33<br>1c fffff880`009b1830 fffff800`01bef20f nt!IopInitializeBootDrivers+0x4cc<br>1d fffff880`009b1900 fffff800`01bf2463 nt!IoInitSystem+0x80f<br>1e fffff880`009b1a00 fffff800`01b555b9 nt!Phase1InitializationDiscard+0x1293<br>1f fffff880`009b1bd0 fffff800`019a52e8 nt!Phase1Initialization+0x9<br>20 fffff880`009b1c00 fffff800`016ffec6 nt!PspSystemThreadStartup+0x194<br>21 fffff880`009b1c40 00000000`00000000 nt!KxStartSystemThread+0x16<br>&nbsp;<br>4. Process<br>Found KCB = fffff8a0000c9a70 :: \REGISTRY\MACHINE\SYSTEM\CONTROLSET001\SERVICES\XENFILT<br>&nbsp;<br>Hive &nbsp; &nbsp; &nbsp; &nbsp; fffff8a000024010<br>KeyNode &nbsp; &nbsp; &nbsp;fffff800012777fc<br>&nbsp;<br>[SubKeyAddr] &nbsp; &nbsp; &nbsp; &nbsp; [SubKeyName]<br>fffff80001278a74 &nbsp; &nbsp; Parameters<br>&nbsp;<br>[SubKeyAddr] &nbsp; &nbsp; &nbsp; &nbsp; [VolatileSubKeyName]<br>fffff8a000041da4 &nbsp; &nbsp; Enum<br>&nbsp;<br>&nbsp;Use '!reg keyinfo fffff8a000024010 &lt;SubKeyAddr&gt;' to dump the subkey details<br>&nbsp;<br>[ValueType] &nbsp; &nbsp; &nbsp; &nbsp; [ValueName] &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; [ValueData]<br>REG_DWORD &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; Type &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;1<br>REG_DWORD &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; Start &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 0<br>REG_DWORD &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; ErrorControl &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;1<br>REG_DWORD &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; Tag &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 8<br>REG_EXPAND_SZ &nbsp; &nbsp; &nbsp; ImagePath &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;<strong>system32\drivers\xenfilt.sys</strong><br>REG_SZ &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;DisplayName &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; XenServer Generic Bus Filter<br>REG_SZ &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;Group &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; Boot Bus Extender<br>&nbsp;<br><strong>Next action</strong><br>==========<br>According to our analysis, the issue is due to system loads the&nbsp;xenfilt.sys&nbsp;driver as a system driver during boot up process, which is not necessary for both Azure VM and hyper-v VM.</code></p>



<p>Ou seja, o que causou o problema em questão foi o driver de inicialização presente no XenServer Tools. Durante as conversas com o time Microsoft, eles informaram que realmente o Azure Site Recovery <a href="https://docs.microsoft.com/en-us/azure/site-recovery/vmware-physical-azure-support-matrix" target="_blank" rel="noreferrer noopener">não possui suporte para lidar com ambientes baseados em <strong>Xen</strong></a>. Desta forma, é possível que erros como este sejam frequentes nas migrações.</p>



<p>O driver em questão foi o <strong>xenfilt.sys</strong> e a Microsoft solicitou a remoção. A seguir, eu apresento como fiz para remover o driver. Devo informar que este processo somente foi testado em Windows Server 2008 R2 SP1. </p>



<p>Infelizmente, não há garantia de que seja o mesmo para outras versões do Windows Server. Novos artigos serão postados em caso de haver um processo diferenciado.</p>
</div></div>



<h2>Leia este aviso!</h2>



<p class="has-colibri-color-5-color has-text-color has-background" style="background-color:#ff8409"><strong>Aviso</strong>: <strong>NÃO REALIZE ESTE PROCESSO</strong> se você <strong>NÃO POSSUIR </strong>uma solução de backup existente no seu ambiente. Este guia tem por objetivo apresentar o que funcionou para o ambiente onde apliquei estas alterações. A partir das próximas estapas, <strong>siga por sua conta em risco</strong>.</p>



<p>Agora que você entende os riscos, acesse a VM que você pretende migrar e siga as etapas a seguir:</p>



<ol type="1"><li>Vá ao Menu Iniciar &gt; Digitar “msconfig” e pressionar <strong>enter</strong>;</li></ol>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="401" height="445" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/08/xenserver1.png" alt="" class="wp-image-2663" sizes="(max-width: 401px) 100vw, 401px" /></figure></div>



<ul><li>Então, na aba <strong>Services</strong> &gt; marcar o checkbox <strong>Hide all Windows Services</strong> e desmarcar TODOS os serviços do XenServer, pode ser que apareça mais de um, faça questão de desmarcar também. Finalizada esta atividade, clicar em <strong>Apply</strong> seguido de <strong>OK</strong>.</li></ul>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="565" height="326" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/08/xenserver2.png" alt="" class="wp-image-2664" sizes="(max-width: 565px) 100vw, 565px" /></figure></div>



<ul><li>Ao receber o pop-up de aviso do Windows para reinicialização do sistema clique em <strong>Restart</strong>;</li></ul>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="346" height="116" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/08/xenserver3.png" alt="" class="wp-image-2665" sizes="(max-width: 346px) 100vw, 346px" /></figure></div>



<p>* Se por qualquer motivo você for impedido de reinicializar o servidor <strong>force a reinicialização mesmo assim. NÃO prossiga</strong> para a próxima etapa enquanto esta não tiver sido concluída com êxito. Caso tenha ocorrido qualquer problema com o servidor, restaure o Snapshot e comece novamente as etapas.</p>



<ul><li>Entre novamente no <strong>Menu Iniciar</strong> &gt; <strong>Painel de Controle</strong></li><li>Troque a visualização do Menu para “Ícones Grandes” ou “Ícones pequenos”, à sua escolha;</li></ul>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="1024" height="509" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/08/xenserver4-1024x509.png" alt="" class="wp-image-2666" sizes="(max-width: 1024px) 100vw, 1024px" /></figure></div>



<ul><li>Clique em <strong>Programs and Features</strong> e <strong>desinstale</strong> os aplicativos da Citrix, iniciando pelo Agent, em seguida PV, e depois cada um dos drivers individualmente (se houver). Caso nenhuma das ferramentas XenServer tools esteja instalada, vá para a próxima etapa;</li><li>Em<code> <strong>C:\Windows\System32\drivers\</strong></code>, mova todos os arquivos xen*.sys para uma pasta de backup, conforme abaixo:</li></ul>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="1024" height="574" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/08/xenserver5-1024x574.png" alt="" class="wp-image-2667" sizes="(max-width: 1024px) 100vw, 1024px" /></figure></div>



<ul><li>Clique no <strong>Menu Iniciar</strong>, digite <strong>regedit</strong> e pressione <strong>enter</strong>;</li></ul>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="394" height="441" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/08/xenserver6.png" alt="" class="wp-image-2668" sizes="(max-width: 394px) 100vw, 394px" /></figure></div>



<ul><li><strong>Exporte</strong> a chave <strong>HKEY_LOCAL_MACHINE\SYSTEM\ControlSet001\services\xenfilt\ </strong>para uma pasta de backup e REMOVA;</li></ul>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="1010" height="455" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/08/xenserver7.png" alt="" class="wp-image-2669" sizes="(max-width: 1010px) 100vw, 1010px" /></figure></div>



<ol type="1"><li><strong>Exporte</strong> a chave <strong>HKEY_LOCAL_MACHINE\SYSTEM\ControlSet002\services\xenfilt\ </strong>para uma pasta de backup e REMOVA;</li></ol>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="1009" height="455" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/08/xenserver8.png" alt="" class="wp-image-2670" sizes="(max-width: 1009px) 100vw, 1009px" /></figure></div>



<ol type="1"><li>Procure por mais ocorrências da chave <strong>xenfilt</strong> e remova.</li><li>Ainda no Regedit, procure por estas classes&nbsp; HKLM\SYSTEM\CurrentControlSet\Control\Class{4d36e96a e HKLM\SYSTEM\CurrentControlSet\Control\Class{4d36e97d e LIMPE o valor “XENFILT” do registro <strong>UpperFilters</strong>. Deixe vazio se for necessário;</li></ol>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="1011" height="455" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/08/xenserver9.png" alt="" class="wp-image-2671" sizes="(max-width: 1011px) 100vw, 1011px" /></figure></div>



<ol type="1"><li>Reinicie a VM.</li></ol>



<h2>Conclusão</h2>



<p>Aqui você pode ver como corrigir estre problema de driver que impediu a inicialização bem sucedida do Windows após uma tentativa de migração para o Azure. Se este guia ajudou você, <strong>compartilhe para que mais pessoas tenham acesso a este conteúdo</strong>!</p>



<p>Com isso termino este artigo. Muito obrigado por ter lido até aqui e até a próxima!</p>
<!--kg-card-end: html-->
