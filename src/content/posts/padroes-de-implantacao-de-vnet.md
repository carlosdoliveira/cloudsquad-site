---
title: "Padrões de Implantação de VNET"
description: "Visão geral No Azure, é de conhecimento geral a possibilidade de criar redes virtuais. No entanto uma coisa que sempre deixa dúvidas é: como garantir a melhor topologia de rede? Pensando nisso, é importante entender..."
pubDate: 2020-01-03
updatedDate: 2020-01-17
slug: "padroes-de-implantacao-de-vnet"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/05/logo-azure.png"
tags:
  - "Azure"
  - "Networking"
draft: false
---

<!--kg-card-begin: html-->
<h2>Visão geral</h2>



<p>No Azure, é de conhecimento geral a possibilidade de criar redes virtuais. No entanto uma coisa que sempre deixa dúvidas é: como garantir a melhor topologia de rede?</p>



<p>Pensando nisso, é importante entender o porquê de planejar a sua topologia de rede quando for trabalhar nas suas implantações. </p>



<p>Somente com planejamento, e entendimento correto sobre a arquitetura do Azure, podemos ter em mente como montar uma topologia que seja viável começando pequeno e que permita escalabilidade.</p>



<h2>Padrões de Implantação</h2>



<p>Hoje os principais padrão de implantação utilizados no
Microsoft Azure são:</p>



<ul><li>Hub-spoke;</li><li>Daisy Chain;</li><li>FullMesh;</li></ul>



<h3>Topologia Hub-Spoke</h3>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="523" height="428" src="https://cloudsquad.blob.core.windows.net/content/2019/12/Hub-Spoke-topology.png" alt="" class="wp-image-1727" sizes="(max-width: 523px) 100vw, 523px" /></figure></div>



<p>A Topologia Hub-spoke é caracterizada por conter uma rede dedicada para serviços compartilhados (hub) e redes isoladas para <em>workloads</em>. O Tráfego entre <em>on-premises</em> e Hub pode ser estabelecido usando ExpressRoute ou VPN Gateway. </p>



<p>Você irá ter bastante proveito deste tipo de topologia se quiser
trabalhar com o isolamento de múltiplas <em>workloads</em> trabalhando na nuvem.
Comunicação bi-direcional não é obrigatória, mas normalmente é implementada. Quando
você quer centralizar recursos compartilhados, como servidores DNS, NTP, AD DS,
ADFS, esta topologia também pode ser muito útil.</p>



<p>Você pode ter muitos benefícios nessa implementação por
estes aspectos</p>



<ul><li><strong>Redução de custos</strong> centralizando <em>workloads</em>
compartilhadas;</li><li><strong>Superar
limites de assinaturas</strong> realizandos o <em>peering</em> de VNETs;</li><li><strong>Separação
de atividades</strong>: entre TI Central (InfraOps e SecOps) e as <em>workloads</em> (DevOps).</li></ul>



<p>O Centro de Arquitetura Do Azure traz uma documentação
bastante rica sobre como fazer a implementação de uma arquitetura hub spoke,
bem como referências em PowerShell.</p>



<p>Fonte: <a href="https://docs.microsoft.com/en-us/azure/architecture/reference-architectures/hybrid-networking/hub-spoke">https://docs.microsoft.com/en-us/azure/architecture/reference-architectures/hybrid-networking/hub-spoke</a>
<br></p>



<h3>Topologia <em>Daisy-Chain</em></h3>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="773" height="198" src="https://cloudsquad.blob.core.windows.net/content/2019/12/Daisy-chain-topology.png" alt="" class="wp-image-1728" sizes="(max-width: 773px) 100vw, 773px" /></figure></div>



<p>A topologia Daisy-chain trabalha com o conceito de rede transitória.
Diferente da topologia Hub-spoke, é possível estabelecer comunicação entre
outras redes, porém a rota sempre irá passar por uma rede central. Pense desta
forma, você tem 3 redes virtuais: vnet1, vnet2 e vnet3 e a vnet 2 é sua vnet
central. Se a vnet1 quiser conversar com a vnet3, o pacote precisará primeiramente
passar pela vnet2. O mesmo precisa acontecer quando a vnet3 quiser se comunicar
com a vnet1.</p>



<p>O principal benefício nessa frente é poder se aproveitar do
fato de já existir uma rota estabelecida entre 2 redes para comunicações entre
outras redes.</p>



<p>Por outro lado, se sua rede transitória estiver fora do ar,
você perderá conectividade entre todas as outras redes </p>



<h3>Topologia <em>FullMesh</em></h3>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="523" height="428" src="https://cloudsquad.blob.core.windows.net/content/2019/12/Fullmesh-topology.png" alt="" class="wp-image-1729" sizes="(max-width: 523px) 100vw, 523px" /></figure></div>



<p>Por fim temos a topologia de FullMesh, sendo uma das mais
conhecidas e utilizadas nos dias de hoje. Nesta topologia, todas as suas redes
virtuais se comunicam em todas as direções e isso garante bastante resiliência em
termos de conectividade. Tratando-se nas práticas de implementação no Azure,
esta topologia pode trazer alguns desafios, porque você deve: </p>



<ul><li>Ou criar uma única rede virtual e tratar várias ranges
de subnet e “tratar” estas subnets como redes separadas. O desafio aqui é
tratar filtragem / isolamento de <em>workloads</em> mais críticas.</li><li>Ou criar várias redes virtuais e conectar
utilizando VNET Peering ou VPN Gateway. Em ambas situações custos com tráfego
são esperados, e na segunda opção tem um custo adicional com o Gateway VPN. </li></ul>



<h2>Dicas de design e implantação</h2>



<p>Dentre as topologias que mostrei, a mais utilizada como
padrão de implantação na nuvem é a topologia Hub-spoke. A Microsoft tem uma
arquitetura e modelo de implementação muito bem documentado e o principal
apresentado é a possibilidade de isolar<em> workloads</em> de recursos
compartilhados. </p>



<p>Por trazer vantagens no isolamento lógico dos recursos temos
nesta topologia um modelo que é <strong>simples de implementar</strong> e ao mesmo tempo <strong>escalável</strong>.
Desta forma, aqui vão algumas dicas para quando for implementar sua arquitetura
Hub-Spoke:</p>



<ul><li>Definir serviços compartilhados e serviços
especializados;</li><li>Atenção às limitações do recurso por assinatura
(500 peerings por assinatura);</li><li>Se tiver interesse em trabalhar com uma DMZ (pública
ou privada), implemente um <strong>NVA</strong>;</li></ul>



<h2>Conclusão</h2>



<p>Aqui fechamos o tópico sobre padrões de implementação de Redes no Azure. O assunto as vezes pode gerar muitas dúvidas, mas como passei, é <strong>muito importante</strong> ter a visão de arquiteto em mente, porque suas implantações precisam ser escaláveis e permissíveis de repetição.</p>



<p>Referências:</p>



<ul><li><a rel="noreferrer noopener" aria-label="Topologia Hub-Spoke (abre numa nova aba)" href="https://docs.microsoft.com/en-us/azure/architecture/reference-architectures/hybrid-networking/hub-spoke" target="_blank">Topologia Hub-Spoke</a></li><li><a rel="noreferrer noopener" aria-label=" Topologia Hub-Spoke com Serviços compartilhados (abre numa nova aba)" href="https://docs.microsoft.com/en-us/azure/architecture/reference-architectures/hybrid-networking/shared-services" target="_blank">Topologia Hub-Spoke com Serviços compartilhados</a></li><li><a rel="noreferrer noopener" aria-label="Hub&amp;Spoke, Daisy-Chain and Full-Mesh VNET topologies in Azure ARM (V2) (abre numa nova aba)" href="https://blogs.msdn.microsoft.com/igorpag/2016/02/11/hubspoke-daisy-chain-and-full-mesh-vnet-topologies-in-azure-arm-v2/" target="_blank">Hub&amp;Spoke, Daisy-Chain and Full-Mesh VNET topologies in Azure ARM (V2)</a></li><li><a href="https://azure.microsoft.com/en-us/resources/mesh-and-hub-spoke-networks-on-azure/en-us/" target="_blank" rel="noreferrer noopener" aria-label="Mesh and hub-and-spoke networks on Azure (abre numa nova aba)">Mesh and hub-and-spoke networks on Azure</a></li></ul>



<hr class="wp-block-separator"/>



<p>Quer mais informações? Acompanhe o primeiro episódio do Pé na nuvem onde eu falo sobre Padrões de VNET!</p>



<figure class="wp-block-embed-spotify wp-block-embed is-type-rich is-provider-spotify wp-embed-aspect-21-9 wp-has-aspect-ratio"><div class="wp-block-embed__wrapper">
<iframe loading="lazy" title="Spotify Embed: Pé Na Nuvem #1 - Padrão de Redes Virtuais" style="border-radius: 12px" width="100%" height="152" frameborder="0" allowfullscreen allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" src="https://open.spotify.com/embed/episode/1dgPi2kUkKnjKPluASgLCH?si=30LHo3b6SwqDpfWefoQ8KQ&#038;utm_source=oembed"></iframe>
</div></figure>
<!--kg-card-end: html-->
