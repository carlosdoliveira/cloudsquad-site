---
title: "Desmistificando o Azure #1 - Máquinas Virtuais"
description: "Olá pessoal, hoje vamos falar um pouco sobre máquinas virtuais no Azure. O conceito é bem extenso porque vamos falar de um dos recursos mais utilizados na plataforma de nuvem da Microsoft e é difícil encontrar uma..."
pubDate: 2018-02-07
updatedDate: 2018-06-20
slug: "azure-1-maquinas-virtuais"
featureImage: "/images/wordpress/2018/05/logo-azure.png"
tags:
  - "Azure"
  - "Máquinas Virtuais"
draft: false
---

<!--kg-card-begin: html-->Olá pessoal, hoje vamos falar um pouco sobre máquinas virtuais no Azure. O conceito é bem extenso porque vamos falar de um dos recursos mais utilizados na plataforma de nuvem da Microsoft e é difícil encontrar uma nuvem que não disponha deste tipo de recurso. Ainda assim, não vamos nos aprofundar tanto, até porque, uma coisa confunde demais no momento de dimensionar o seu ambiente é saber <strong>qual o tamanho correto para uma máquina virtual?</strong>

<div style="width: 680px" class="wp-caption aligncenter"><img loading="lazy" class="" src="https://docs.microsoft.com/pt-br/azure/architecture/reference-architectures/virtual-machines-windows/images/single-vm-diagram.png" alt="Arquitetura de VM única no Microsoft Azure" width="670" height="422" /><p class="wp-caption-text">Arquitetura de VM única no Microsoft Azure</p></div>

Quando entramos na página do Azure, nos deparamos com uma sopa de letrinhas que parece não ter nenhum significado e neste tópico vou desmistificar qual o objetivo das séries de VMs criadas pela Microsoft, e como elas se adequam ao mundo real.
<h2>Comparativo rápido</h2>
Uma comparação rápida sobre as VMs pode ser obtida na seguinte relação. Estou apresentando todas as versões disponíveis, mas hoje vamos falar apenas das VMs de <strong>Propósito geral</strong>:

&nbsp;
<table>
<thead>
<tr>
<th><strong>Objetivo</strong></th>
<th><strong>Tamanhos</strong></th>
<th><strong>Descrição</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><a href="https://docs.microsoft.com/pt-br/azure/virtual-machines/windows/sizes-general"><strong>Propósito geral</strong></a></td>
<td>B, Dsv3, Dv3, DSv2, Dv2, DS, D, Av2, A0-7</td>
<td>Relação equilibrada de CPU/memória. <strong>Ideal para teste e desenvolvimento</strong>, <strong>bancos de dados pequenos </strong>a médios e <strong>servidores Web de tráfego baixo a médio</strong>.</td>
</tr>
<tr>
<td><a href="https://docs.microsoft.com/pt-br/azure/virtual-machines/windows/sizes-compute"><strong>Computação otimizada</strong></a></td>
<td>Fsv2, Fs, F</td>
<td>Alta relação de CPU/memória. Boa para <strong>servidores web de tráfego médio</strong>, dispositivos de rede, processos de lote e servidores de aplicativo.</td>
</tr>
<tr>
<td><a href="https://docs.microsoft.com/pt-br/azure/virtual-machines/virtual-machines-windows-sizes-memory"><strong>Memória otimizada</strong></a></td>
<td>Esv3, Ev3, M, GS, G, DSv2, DS, Dv2, D</td>
<td>Alta relação de memória/CPU. Ótima para <strong>servidores de banco de dados relacionais</strong>, caches médios a grandes e análises na memória.</td>
</tr>
<tr>
<td><a href="https://docs.microsoft.com/pt-br/azure/virtual-machines/virtual-machines-windows-sizes-storage"><strong>Armazenamento otimizado</strong></a></td>
<td>Ls</td>
<td>Alta taxa de transferência de disco e de E/S. Ideal para <strong>Big Data</strong>, <strong>SQL</strong> e bancos de dados <strong>NoSQL</strong>.</td>
</tr>
<tr>
<td><a href="https://docs.microsoft.com/pt-br/azure/virtual-machines/windows/sizes-gpu"><strong>GPU</strong></a></td>
<td>NV, NC, NCv2, ND</td>
<td>Máquinas virtuais especializadas, destinadas para renderização gráfica e edição de vídeo pesadas. Disponível com uma ou várias GPUs.</td>
</tr>
<tr>
<td><a href="https://docs.microsoft.com/pt-br/azure/virtual-machines/windows/sizes-hpc"><strong>Computação de alto desempenho</strong></a></td>
<td>H, A8-11</td>
<td>Nossas máquinas virtuais de CPU mais rápidas e potentes com adaptadores de rede de alta taxa de transferência (RDMA) opcionais.</td>
</tr>
<tr>
<td style="text-align: left;" colspan="3">(<strong>Fonte</strong>: Microsoft Corporation, 2017)</td>
</tr>
</tbody>
</table>
<h2>Propósito Geral</h2>
Todas as VMs do que tem como objetivo propósito geral fornecem uma boa relação de CPU (processamento) e memória equilibrada. Elas são ideais para ambientes de teste e desenvolvimento, instalação de pequenos bancos de dados ou servidores web de acesso baixo ou médio.
<h3>Série A</h3>
A série A e A_v2 podem ser implantadas com uma série de hardwares e processadores. O tamanho é bem limitado baseando-se no hardware para oferecer desempenho consistente para a instância em execução, independentemente do hardware em que é implantado.

Exemplos de implantação: <em>Active Directory, DNS Server, IIS usando 1 aplicação ou SQL Server Express.</em>

A <strong>Série A</strong> também apresenta duas camadas de serviço: básica e padrão. A camada básica tem algumas limitações como:
<ul>
 	<li>Desempenho de disco menor</li>
 	<li>Não há suporte para balanceamento de carga</li>
</ul>
Sendo assim, é interessante avaliar quando usar a série <strong>A Basic</strong> e <strong>A Standard</strong>.
<h3>Série D</h3>
As VMs da série D são desenhadas para executar aplicações que exigem maior capacidade de computação. Com processadores mais rápidos e discos baseados em SSD para armazenamento temporário, estas VMs são indicadas para um nível acima de desenvolvimento, e consegue suportar pequenas cargas para produção.
<h3>Série D_v2 e D_v3</h3>
Esta é uma continuação da Série D, com poder de processamento maior. A CPU da série Dv2 é aproximadamente 35% mais rápida que a série D. Ela tem como processador a última geração do processador Intel Xeon E5-2673 v3 (Haswell) de 2.4GHz e usando a tecnologia Intel Turbo Boost Technology 2.1 pode atingir até 3.1GHz. As configurações de VM são as mesmas que as da série D.
<h3>Série B</h3>
Esta série de VMs é nova no Azure e o seu principal diferencial é que estes servidores funcionam como um “plano de telefonia pré-pago”. Estas VMs são ideais para serviços que não precisam do desempenho total de processamento continuamente, como servidores web, pequenos bancos de dados ou ambientes de desenvolvimento e teste. As VMs desta série armazenam “créditos” quando o desempenho da máquina é menor que o desempenho de base. Quando a VM tiver acumulado crédito, poderá disparar para acima da linha de base, podendo usar até <strong>o dobro de processamento</strong> quando a aplicação exigir maior consumo de CPU.

Sendo assim, a série B é bastante recomendada quando há imprevisibilidade de desempenho e certos “picos” de processamento são necessários, no momento de maior demanda.
<div class="&quot;info">

<strong>Exemplo</strong>: <em>implantei uma VM usando o tamanho B1ms para meu aplicativo de banco de dados pequeno. Esse tamanho permite que o meu aplicativo use até <strong>20% de uma vCPU</strong> como minha linha de base, o que significa <strong>0,2 de crédito por minuto</strong> que posso usar ou acumular.</em>

<em>Meu aplicativo está ocupado no início e no final do dia de trabalho dos meus funcionários, de 7h às 9h e de 16h às 18h. Durante as outras 20 horas do dia, meu aplicativo está normalmente ocioso, usando apenas 10% da vCPU. No horário fora de pico, acumulo 0,2 de crédito por minuto, mas consumo 0,1 de crédito por minuto, ou seja, minha VM acumulará 0,1 x 60 = 6 créditos por hora. Ou seja, nas <strong>20 horas em que estou fora de pico, acumularei 120 créditos</strong>.</em>

<em>Durante o horário de pico, meu aplicativo aproveita 60% de utilização de vCPU, ainda acumulo 0,2 de crédito por minuto, mas consumo 0,6 de crédito por minuto, com um custo de 0,4 de crédito por minuto, ou 0,4 x 60 = 24 créditos por hora. </em><em>Tenho 4 horas por dia de pico, ou seja, meu uso em hora de pico é de 4 x 24 = 96 créditos.</em>

<em>Conclusão, <strong>se eu usar os 120 créditos acumulados fora de pico e subtrair os 96 créditos que usei para meu horário de pico, acumulo mais 24 créditos por dia para usar em outras atividades</strong>.</em>

</div>
fonte: <a href="https://docs.microsoft.com/pt-br/azure/virtual-machines/windows/b-series-burstable#q-how-are-credits-accumulated" target="_blank" rel="noopener">Como os créditos são acumulados?</a>
<h3>Série F</h3>
As VMs da série F são ótimas quando falamos de servidores web de tráfego médio ou mesmo servidores de aplicação porque elas possuem uma ótima relação entre memória e núcleos de processamento. Estas VMs comumente podem ser usadas para suas cargas de trabalho em produção e podem ser oferecidas em dois modelos &#8220;Fsv2&#8221; ou &#8220;F&#8221;.

A série Fsv2 é baseado no processador Intel® Xeon® Platinum 8168, com uma frequência de núcleo básico de 2,7 GHz e uma frequência máxima turbo de núcleo único de 3,7 GHz.

A série F é baseada no processador 2.4 GHz Intel Xeon® E5-2673 v3 (Haswell), que pode obter velocidades de relógio tão altas quanto 3.1 GHz com o Intel Turbo Boost Technology 2.0. Esse é o mesmo desempenho de CPU que o das VMs da série Dv2.
<h2>No próximo tópico</h2>
Iremos falar sobre os demais tipos de VMs no próximo tópico bem como exemplos de aplicação em cenários reais.

Nos vemos em breve!<!--kg-card-end: html-->
