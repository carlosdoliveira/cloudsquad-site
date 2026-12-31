---
title: "Criando VPN Site-to-Site (Route-based) com Mikrotik"
description: "Sobre este trabalho Primeiramente, devo informar que este trabalho não é de minha autoria, e por conta disso quero parabenizar o Daniel Pires [https://twitter.com/DapiElMago] e Daniel Mauser..."
pubDate: 2018-08-08
updatedDate: 2019-12-22
slug: "criando-vpn-site-to-site-route-based-com-mikrotik"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/05/logo-azure.png"
tags:
  - "Azure"
  - "Networking"
draft: false
---

<!--kg-card-begin: html-->
<h1>Sobre este trabalho</h1>



<p>Primeiramente, devo informar que este trabalho não é de minha autoria, e por conta disso quero parabenizar o <a href="https://twitter.com/DapiElMago" target="_blank" rel="noopener noreferrer">Daniel Pires</a> e <a href="https://twitter.com/DanMauser" target="_blank" rel="noopener noreferrer">Daniel Mauser</a> pelo excelente trabalho e todos os créditos são para eles. Este trabalho é uma tradução do artigo&nbsp;<a href="https://blogs.technet.microsoft.com/netgeeks/2017/07/11/creating-a-site-to-site-vpn-ipsec-ikev2-with-azure-and-mikrotik-routeros/" target="_blank" rel="noopener noreferrer">Creating a Site-to-Site VPN (IPSec IKEv2) with Azure and MikroTik (RouterOS)</a>.</p>



<h3>Introdução</h3>



<p>Neste artigo vamos mostrar para vocês como configurar uma conexão VPN Ipsec Site-to-Site entre um ambiente on-premises e o Azure usando um roteador MikroTik. Um outro post foi publicado alguns anos atrás sobre o mesmo assunto <a href="https://blogs.technet.microsoft.com/rharper/2012/11/14/creating-a-site-to-site-vpn-with-windows-azure-and-mikrotik-routeros/">Creating a site-to-site VPN with Windows Azure and MikroTik ( RouterOS )</a>. Porém temos alguns updates grandes neste artigo. </p>



<p>Primeiro, vamos configurar a VPN Site-to-Site usando o portal do Azure Resource Manager, enquanto o artigo original usa o portal clássico do Azure. Segundo, o VPN Gateway neste post é baseado em rota, que necessita a configuração do IKE versão 2, comparado com o Gateway baseado em política usado no post anterior e que é configurado usando IKE versão 1.</p>



<p class="info"> Se você não está familizarizado com as terminologias dos parâmetros de IPSec dê uma olhada na seguinte documentação: <a rel="noreferrer noopener" href="https://docs.microsoft.com/pt-br/azure/vpn-gateway/vpn-gateway-about-vpn-devices" target="_blank">About VPN devices and IPsec/IKE parameters for Site-to-Site VPN Gateway connections</a>. </p>



<h3>Scenario</h3>



<p>Abaixo nós temos um diagrama do cenário coberto neste passo-a-passo.</p>



<figure class="wp-block-image"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK1.png" alt=""/></figure>



<p>Informações relevantes no diagrama acima necessárias para configurar a VPN Site-to-Site</p>



<p>Relevant information on the diagram above necessary to configure the Site-to-Site VPN.</p>



<p><strong>Lado do Azure:<br></strong></p>



<ul><li>VNET Subnet: 10.4.0.0/16</li><li>IP Público do Azure VPN Gateway: 13.85.83.XX</li></ul>



<p><strong>Lado on-premises:<br></strong></p>



<ul><li>Subnet: 192.168.88.0/24</li><li>IP Público do On-Prem Gateway: 47.187.118.YY</li></ul>



<h3>Azure: Configurando a VPN IPSec Site-to-Site baseada em rota</h3>



<p>Nesta seção nós vamos através do passo a passo em como configurar a VPN Site-to-Site pelo portal do Azure. As etapas demonstradas aqui são as mesmas na documentação oficial: <a rel="noopener noreferrer" href="https://docs.microsoft.com/pt-br/azure/vpn-gateway/vpn-gateway-howto-site-to-site-resource-manager-portal" target="_blank">Criar uma conexão site-to-site no portal do Azure</a>. Então nós não vamos cobrir especificamente o passo a passo de como chegar nas telas, você pode usar a documentação oficial como referência. Além disso, se não estiver familiarizado com os passos aqui, você pode pular para a sessão de baixo: <a href="http://40.114.112.45/azure/criando-vpn-site-to-site-route-based-com-mikrotik/#criando-vpn-site-to-site-route-based-com-mikrotik"><strong>MikroTik (On-Premises) Configuring IPSec (IKEv2) Site-to-Site VPN</strong></a>.</p>



<h4>Preparando Rede Virtual e subnets</h4>



<p>1. Crie uma rede virtual</p>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK2.png" alt=""/></figure></div>



<p>2. Especifique um Servidor DNS (Este é um passo opcional e não é necessário para esta demonstração);</p>



<p>3. Crie uma Subnet de Gateway;</p>



<p>a. Select Gateway Subnet</p>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK3.png" alt=""/></figure></div>



<p>b. Adicione uma subnet de Gateway . Neste caso vou usar o final 255 da rede em 10.4.0.0/16 para criar 32 endereços de IPs alocados para dispositivos VPN. A subnet será 10.4.255.0/27</p>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK4.png" alt=""/></figure></div>



<h4>Criando o Gateway VPN</h4>



<p>4. Crie o <strong>Gateway de Rede Virtual</strong>. É importante destacar que vamos usar a VPN do tipo baseada em rota. Para fins de laboratório e testes você pode usar a SKU Básica, para produção é recomendado usar uma SKU Padrão. Mais informações sobre tamanhos de VPN Gateway podem ser consultados aqui:&nbsp;<a href="https://docs.microsoft.com/pt-br/azure/vpn-gateway/vpn-gateway-about-vpn-gateway-settings" target="_blank" rel="noopener noreferrer">Gateway SKUs</a></p>



<p>a. Criando o Gateway de Rede virutal chamado <strong>VNET1GW</strong></p>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK5.png" alt=""/></figure></div>



<p>b. Depois de criar o Gateway de rede virtual você pode ver que o status bem como o IP Público que iremos usar:</p>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK6.png" alt=""/></figure></div>



<p>5. Criar o Gateway de rede local requer que você especifique o IP Público de seu Dispositivo VPN (47.187.117.YY nesta demonstração) assim como a extensão de sua rede on-premises (192.168.88.0/24 nesta demonstração);</p>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK7.png" alt=""/></figure></div>



<p>6. Configure seu dispositivo VPN – Veja a seção: <a href="http://40.114.112.45/azure/criando-vpn-site-to-site-route-based-com-mikrotik/#criando-vpn-site-to-site-route-based-com-mikrotik"><strong>MikroTik (On-Premises) Configuring IPSec (IKEv2) Site-to-Site VPN</strong></a>.</p>



<p>7. Crie a conexão VPN</p>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK8.png" alt=""/></figure></div>



<p>8. Verifique a conexão VPN</p>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK9.png" alt=""/></figure></div>



<h3><a id="criando-vpn-site-to-site-route-based-com-mikrotik"></a>MikroTik (On-Premises) Configuring IPSec (IKEv2) Site-to-Site VPN</h3>



<p>O MikroTik RouterOS tem diversos modelos e há muitos modelos compatíveis que você pode usar para testar e aprender como configurar uma VPN Site-to-Site com o Azure.</p>



<p><em>AVISO LEGAL: Ainda que estejamos demonstrando o Mikrotik neste artigo, é importante mencionar que a Microsoft não dá suporte às configurações do dispositivo diretamente. Caso você tenha problemas, por favor, contate o fabricante do dispositivo para suporte adicional e instruções de configuração.</em></p>



<p class="warn">Um ponto importante a destacar é que o IKEv2 foi introduzido na release 6.38. Ademais, tenha certeza de que possui uma versão compatível com as configurações demonstradas. Neste artigo usamos a RouterBOARD 750 e versão de software: RouterOS 6.39.</p>



<h4>Ferramenta usada</h4>



<p>Neste tutorial o gerenciamento do <strong>Winbox</strong> foi usado para realizar as configurações do Mikrotik e aqui estão as etapas necessárias para configurar o Mikrotik corretamente:</p>



<p>1. Adicione uma política IPSec em <strong>Menu</strong> &gt; <strong>IP</strong> &gt; <strong>IPSec&nbsp;</strong>– na guia <strong>Policies</strong> clique no símbolo <strong>+ </strong>para adicionar uma nova política. na guia&nbsp;<strong>General</strong> adicione ambas subnets&nbsp;(Source: On-Premises e Destination: Azure) conforme mostrado:</p>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK10.png" alt=""/></figure></div>



<div>2. Na mesma janela, agora na aba <strong>Action</strong>&nbsp;– Marque o checkbox <strong>Tunnel</strong> e especifique Especifique o IP Público do Appliance On-Prem em <strong>SA Src. Address</strong> e em <strong>SA Dst Address</strong>&nbsp;adicione o IP Público do gateway VPN que pode ser encontrado depois que você cria o Gateway de Rede Virtual (Veja: <strong>Seção</strong> <strong>Azure S2S VPN – Etapa 4b)<br></strong></div>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK11.png" alt=""/></figure></div>



<div>3. Na aba&nbsp;<strong>Peers</strong>&nbsp;– Clique em <strong>+</strong>&nbsp;e adicione um novo Peer IPSec. Na terminlogia IPSec nós estamos trabalhando com a fase 1 do IKE (Modo Principal) nesta aba de configuração. Aqui nós precisamos do IP Público do Azure Gateway, então especifique a chave pré-compartilhada que pode ser especificada em&nbsp;<strong>Parte I – Etapa 7 (Crie a conexão VPN).</strong></div>



<p><strong>Nota:</strong>&nbsp;se o seu mikrotik não mostra IKEv2 assegure-se de que você tem a versão de release mais recente: Router OS 6.38 ou superior. Antes delas apenas o IKEv1 está disponível.</p>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK12.png" alt=""/></figure></div>



<div>4. Na mesma tela vá para a aba <strong>Avançado</strong> e faça os ajustes no Lifetime para 8h = 28.800 segundos, baseado na documentação oficial do Azure em&nbsp;<a href="https://docs.microsoft.com/pt-br/azure/vpn-gateway/vpn-gateway-about-vpn-devices">Parâmetros IPSec/IKE SA (Associações de Segurança) para IKE Fase 1 (Main Mode)</a></div>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK13.png" alt=""/></figure></div>



<div>5. Na aba&nbsp;<strong>Encryption</strong>&nbsp;, Você pode utilizar o padrão suportado pelo Azure ou fazer ajustes para um Hash e critpografia mais fortes (Veja detalhes aqui:&nbsp;<a href="https://docs.microsoft.com/pt-br/azure/vpn-gateway/vpn-gateway-about-vpn-devices">IPSec/IKE parameters</a>) . Para este artigo nós temos o seguinte selecionado:</div>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK14.png" alt=""/></figure></div>



<div>6. Agora vamos nos mover para o IKE Fase 2 (Quick Mode) que é representado no MikroTik pelo&nbsp;<strong>Proposals.&nbsp;</strong>Para este vc pode tanto criar um novo (clicando em +) ou mudar o padrão. Caso você crie um novo assegure-se de mudar na etapa 2 (IPSec Policy) e aba <strong>Action</strong> e selecionar a Proposal correta. Para este artigo nós iremos mudar a Proposal padrão&nbsp; de IPSec a qual nós selecionamos o seguinte, baseado na documentação oficial do Azure para a fase 2 do IKE em&nbsp;<a href="https://docs.microsoft.com/pt-br/azure/vpn-gateway/vpn-gateway-about-vpn-devices">IPSec/IKE parameters</a>:</div>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK15.png" alt=""/></figure></div>



<div>2. A última etapa é assegurar-se de que o túnel VPN será roteado corretamente entre on-premises e Azure. Para isso configuramos uma regra de NAT. Isso é feito indo em <strong>IP</strong> &gt; <strong>Firewall</strong> &gt; <strong>NAT</strong></div>



<p>a. Adicione a Chain como srcnat em ambas subnets (On-Premises e Azure)</p>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK16.png" alt=""/></figure></div>



<p>b. Na aba <strong>Action</strong>&nbsp;selecione&nbsp;<strong>accept</strong></p>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK17.png" alt=""/></figure></div>



<h3>Validando o túnel IPSec</h3>



<p><strong>Ping entre os dois computadores de cada lado</strong>. No lado direito o computador on-premises (192.168.88.17) corretamente pingando a VM do Azure (10.4.0.4) e do outro lado funciona bem também.</p>



<figure class="wp-block-image"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK18.png" alt=""/></figure>



<p>Em ambos lados, nós vemos que o TTL de 126 corresponde a dois saltos (ambos Gateway) são decrescidos. O TTL Padrão de Máquinas Windows é 128.</p>



<p><strong>Importante:</strong>&nbsp;Por padrão o ICMP é desabilitado. Tenha certeza de que você habilitou o ICMP rodando o seguinte comando de powershell</p>



<pre class="wp-block-code line-numbers"><code>Set-NetfirewallRule -Name FPS-ICMP4-ERQ-In -Enable True</code></pre>



<h4><strong>No lado do Azure<br></strong></h4>



<p>No portal do Azure, você pode validar o túnel criado conforme mostrado no item 8. Verificar a conexão VPN, acima. Isso também pode ser feito por powershell usando o comando:</p>



<pre class="wp-block-code line-numbers"><code>Get-AzureRmVirtualNetworkGatewayConnection -Name From-Azure-to-Mikrotik -ResourceGroupName S2SVPNDemo</code></pre>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK19.png" alt=""/></figure></div>



<h4><strong>No lado do MikroTik</strong></h4>



<p>Há múltiplas formas de validar a conexão VPN entre Azure o Mikrotik. Aqui estão algumas delas:</p>



<p>1. IPSec –&nbsp;aba&nbsp;<strong>Policies</strong>&nbsp;. Ela mostra se a fase IKE IPSec fase 2 está funcionando corretamente:</p>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK20.png" alt=""/></figure></div>



<p><br>2. Aba <strong>Remote Peers</strong>. Ela mostra se a fase 1 do IKE está funcionando corretamente.</p>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK21.png" alt=""/></figure></div>



<p><br>3. A Aba <strong>Installed SAs</strong>&nbsp;mostra as Associações de Segurança atuais:</p>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK22.png" alt=""/></figure></div>



<h3>IPSec Troubleshooting</h3>



<p>Se algo não estiver funcionando por alguma razão durante sua configuração, você pode realizar um troubleshoot para determinar o que está acontecendo. O MikroTik fornece uma boa interface para logging e troubleshooting do IPSec em caso de você necessitar maiores informações do que está acontecendo. </p>



<p>Os eventos podem ser visualizados no Menu Log, mas para assegurar que você pode obter os eventos IPSec expostos, você precisa fazer uma simples mudança em configurações de Logging (<strong>System > Logging</strong>) e adicionar o IPSec como um tópico:</p>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK23.png" alt=""/></figure></div>



<p>depois de você adicionar a nova regra de Logging você verá os seguintes logs detalhados de eventos do IPSec:</p>



<div class="wp-block-image"><figure class="aligncenter"><img src="https://msdnshared.blob.core.windows.net/media/2017/07/071217_0229_CreatingaIK24.png" alt=""/></figure></div>



<h3><strong>Conclusão<br></strong></h3>



<p>Neste artigo foi demonstrado como configurar uma VPN IPSec Site-to-Site usando IKEv2 (Baseado em rota) entre o Azure o MikroTik RouterBoard. Estas instruções podem também ajudar a configurar um dispositivo IPSec que seja compartível com as configurações do Azure VPN Gateway. Espero que voc~e tenha gostado da informação. Espero que você tenha gostado da informação compartilhada aqui e, por favor, ajude abaixo nos comentários se você tiver outras questões. Gostaria de fazer um agradecimento especial para o Engenheiro de Escalação do suporte ao Azure, Daniel Pires, que foi co-autor neste artigo. Obrigado!</p>



<p>Fonte:&nbsp;https://blogs.technet.microsoft.com/netgeeks/2017/07/11/creating-a-site-to-site-vpn-ipsec-ikev2-with-azure-and-mikrotik-routeros/</p>
<!--kg-card-end: html-->
