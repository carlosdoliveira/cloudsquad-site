---
title: "Por que estender sua infraestrutura para o Microsoft Azure"
description: "Visão geral Uma das principais vantagens que a nuvem traz para os seus clientes é a possibilidade de expansão de infraestrutura. Isto significa que as suas cargas de trabalho serão executadas parte em sua..."
pubDate: 2017-06-07
updatedDate: 2018-06-20
slug: "por-que-estender-sua-infraestrutura-para-o-microsoft-azure"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/05/logo-azure.png"
tags:
  - "Azure"
  - "Máquinas Virtuais"
draft: false
---

<!--kg-card-begin: html--><h2>Visão geral</h2>
<p>Uma das principais vantagens que a nuvem traz para os seus clientes é a possibilidade de expansão de infraestrutura.</p>
<p>Isto significa que as suas cargas de trabalho serão executadas parte em sua infraestrutura interna e parte em uma infraestrutura na nuvem, o que possibilita uma alocação melhor dos recursos, além de um aproveitamento físico de espaço.</p>
<p>Com uma experiência de cobrança simplificada, onde se paga por hora, a nuvem aumenta as possibilidades de implementação, desde a criação de um ambiente de testes para poucos dias, até a migração completa de toda uma infraestrutura de aplicação.</p>
<p><!--more--></p>
<p>Quando falamos em expandir um ambiente local, já pensamos nas principais complicações:</p>
<ul>
<li>Tipo de VPN que será implantada;</li>
<li>Requisitos de Hardware;</li>
<li>Appliances compatíveis com a VPN;</li>
<li>Desempenho de conexão;</li>
</ul>
<p>A nuvem consegue nos ajudar escolher o melhor cenário, baseado em nossa necessidade.</p>
<p><img class="aligncenter wp-image-544 size-full" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2017/06/VirtualNetwork.png" alt="" width="100%" sizes="(max-width: 581px) 100vw, 581px" /></p>
<h3><strong>Tipos de VPN</strong></h3>
<p>O Azure permite-nos realizar três tipos de conexão:</p>
<ul>
<li>Site-to-site;</li>
<li>Point-to-site;</li>
<li>Rota expressa (falaremos mais desta função em outro post);</li>
</ul>
<h4><strong>Site-to-site</strong></h4>
<p><img class="aligncenter size-full wp-image-545" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2017/06/site-to-site-diagram.png" alt="" width="100%" sizes="(max-width: 750px) 100vw, 750px" /></p>
<p>Arquitetura clássica onde o ambiente on-premises é conectado ao ambiente cloud via VPN IPSec. Ou seja, a conexão entre os dois ambientes será realizada por um appliance (firewall de borda ou RRAS do Windows Server) e este será responsável por fechar o túnel com segurança com a nuvem.</p>
<h4><strong>Point-to-site</strong></h4>
<p><img class="aligncenter size-full wp-image-546" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2017/06/point-to-site-connection-diagram.png" alt="" width="100%" sizes="(max-width: 680px) 100vw, 680px" /></p>
<p>Este cenário se aplica quando falamos de usuários remotos que precisam de acesso a uma rede interna. Neste caso, cliente/servidor deve ter instalado uma aplicação de VPN, que será responsável por fechar o túnel com a nuvem.</p>
<h3><strong>Cenários aplicáveis</strong></h3>
<p>Vamos falar agora de algumas situações em que manter um ambiente conectado pode ser o ideal para sua infraestrutura:</p>
<ul>
<li>Active Directory</li>
<li>File Server</li>
</ul>
<h4><strong>Active Directory</strong></h4>
<p>Nesta arquitetura, temos um ambiente híbrido, o qual existe o serviço de ADDS servindo como autenticador para uma aplicação em três camadas. Ainda que o AD esteja em nuvem (ADDS Subnet &#8211; 10.0.4.0/27), no caso de indisponibilidade de internet do site físico, existe uma implantação local do ADDS na rede (On-premises Network 192.168.0.0/16), para garantir a integridade dos recursos.</p>
<p><img class="aligncenter size-full wp-image-547" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2017/06/extend-adds.png" alt="" width="100%" sizes="(max-width: 2424px) 100vw, 2424px" /></p>
<p>Ainda que se trate de uma aplicação web, neste exemplo, note que todo o processo de autenticação passa pelo ambiente Active Directory, identificado pela seta laranja. Desta forma, ainda que o ambiente local ficasse fora do ar, a autenticação pela aplicação web seria realizada pelo Active Directory na nuvem.</p>
<p>Este exemplo de alta disponibilidade reforça como a nuvem pode trazer segurança para os negócios, mesmo em situações não favoráveis.</p>
<h4><strong>File Server</strong></h4>
<p>Diferentemente do simples compartilhamento de pasta e permissionamento, a infraestrutura de File Server no Azure precisa de uma arquitetura mais robusta. Além disso, devemos considerar que não há um conceito de armazenamento de discos compartilhados para leitura e acesso usando os Discos de dados do Azure, por exemplo, não é possível montar o mesmo disco em mais de um servidor.</p>
<p>O que precisamos é de uma arquitetura de servidor de arquivos distribuídos, considerando que múltiplas máquinas virtuais têm o seu próprio disco acoplado, permitindo a <strong>sincronização</strong> de dados armazenados nestes discos. Desta forma, o sistema de arquivos distribuídos (Distributed File System &#8211; DFS) entra como ferramenta chave para o sucesso de implementação.</p>
<h5><strong>DFS</strong></h5>
<p>O DFS consiste basicamente em duas tecnologias:</p>
<ul>
<li><strong>DFS Namespaces</strong>: habilita você a agrupar pastas compartilhadas em diferentes servidores de arquivos num namespace em comum, para que os clients possam acessar os dados distribuídos usando um &#8220;nome em comum&#8221; e não necessariamente necessitem saber onde os dados estão.</li>
<li><strong>DFS Replication</strong>: permite manter o conteúdo de uma pasta em diferentes servidores em sincronia usando um mecanismo eficiente de replicação (Compressão Diferencial Remota).</li>
</ul>
<p>Combinando estas duas tecnologias, podemos então implementar uma arquitetura altamente disponível de compartilhamento de arquivos no Microsoft Azure.</p>
<p><img class="aligncenter size-full wp-image-548" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2017/06/DFS-WS.jpg" alt="" width="100%" sizes="(max-width: 802px) 100vw, 802px" /></p>
<h2><strong>Conclusão</strong></h2>
<p>Os cenários que mostramos nestes exemplos são apenas duas de diversas formas de expandir sua infraestrutura para a nuvem, o que a torna o melhor investimento para o crescimento de seu negócio. Recomendamos cenários como estes para implementação de nova infraestrutura ou extensão para um novo site físico, onde não há budget para arcar com os altos custos de infraestrutura. Estas soluções ajudam a mitigar consideravelmente estas limitações.</p>
<!--kg-card-end: html-->
