---
title: "O que é o Azure Load Balancer e quando utilizar?"
description: "O Azure Load Balancer é responsavel pelo balanceamento de carga, e requisições de camada 4 (modelo OSI [https://pt.wikipedia.org/wiki/Modelo_OSI]), que transportam pacotes de um ponto ao outro. O balanceamento de..."
pubDate: 2020-11-03
updatedDate: 2020-11-02
slug: "o-que-e-o-azure-load-balancer-e-quando-utilizar"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/05/logo-azure.png"
tags:
  - "Azure"
  - "Networking"
draft: false
---

<!--kg-card-begin: html-->
<p>O Azure Load Balancer é responsavel pelo balanceamento de carga, e requisições de camada 4 (<a href="https://pt.wikipedia.org/wiki/Modelo_OSI">modelo OSI</a>), que transportam pacotes de um ponto ao outro.</p>



<p>O balanceamento de carga surge em necessidade de melhoria de performance e disponibilidade, como por exemplo um conjunto de maquinas que desempenham uma função web.</p>



<p>Exemplo ilustrado:</p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="443" height="413" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/10/gatewa.png" alt="" class="wp-image-3181" sizes="(max-width: 443px) 100vw, 443px" /></figure></div>



<p>Conforme oberservado a imagem acima, identificamos que o ALB irá realizar o transporte do trafego para suas maquinas virtuais e de acordo com o modelo OSI, trabalhando sempre na camada 4, utilizando os protocolos <a href="https://www.alura.com.br/artigos/quais-as-diferencas-entre-o-tcp-e-o-udp">TCP e UDP.</a></p>



<h4><strong>Quando Utilizar?</strong></h4>



<p>Neste exemplo, temos um ambiente onde as maquinas virtuais precisarão receber solicitações do mundo exterior. </p>



<p>Então uma forma simples de realizar uma comunicação com uma maquina virtual, que não em sua rede privada, é via internet expondo um IP público diretamente na VM para esta comunicação. </p>



<p>Mas, este meio está longe de ser o ideal e demonstra grande vulnerabilidade do ambiente. Então, para superar este desafio usamos o Azure Load Balancer. </p>



<h4><strong>Tradução do IP</strong></h4>



<p>Ainda que o ALB nos entregue um IP público ele também será responsável pela tradução deste IP para IP Privado. Assim, podemos ter um ambiente em que nossas maquinas virtuais tenham apenas IPs privados, aceitando requisições, neste exemplo, da porta 80.</p>



<h4>Melhoria de performance</h4>



<p>Dessa forma o load balancer além de realizar esta tradução, também realiza a distribuição de carga, entregando uma experiência mais estável ao seus clientes e usuários que estão se utilizando da sua aplicação, e menor interação de sua equipe de TI. </p>



<p>O Azure Load balancer irá lhe ajudar em dezenas de projetos ao longo dos seus estudos. Suas funcionalidades irão lhe entregar maior performance e evitarão danos ao seu negocio.</p>



<p>Novos posts sobre está ferramenta irão surgir, fiquem atentos.</p>



<p>Até mais!</p>
<!--kg-card-end: html-->
