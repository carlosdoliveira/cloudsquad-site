---
title: "Como garantir alta disponibilidade no Azure usando Azure Traffic Manager"
description: "Você recebeu a missão de migrar suas aplicações para a nuvem e lá vem diversas tarefas que precisam ser feitas: Replicar camada de aplicação, realizar export/import do banco de dados, ou replicar de alguma outra..."
pubDate: 2020-01-08
updatedDate: 2020-08-30
slug: "como-garantir-alta-disponibilidade-no-azure"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/01/logo-traffic-manager.png"
tags:
  - "Azure"
draft: false
---

<!--kg-card-begin: html-->
<p>Você recebeu a missão de migrar suas aplicações para a nuvem e lá vem diversas tarefas que precisam ser feitas: Replicar camada de aplicação, realizar export/import do banco de dados, ou replicar de alguma outra forma para a nuvem, e o principal, atualizar o DNS. </p>



<p>O Azure Traffic Manager apoia neste tipo de solução por facilitar seu gerenciamento de DNS. Vamos entender este serviço pode te ajudar na sua estratégia de migração</p>



<h2><strong>Sobre o Azure Traffic Manager</strong></h2>



<p>O Azure Traffic Manager é um serviço de balanceamento de carga DNS e ajuda em uma série de funcionalidades, dentre elas: </p>



<ul><li> Aumenta disponibilidade de aplicação </li><li>Melhoria de desempenho de aplicação </li><li>Permite janelas de manutenção sem <em>downtime</em> </li><li>Combinar aplicações híbridas </li><li>Distribuir tráfego para implantações complexas </li></ul>



<h2>Métodos de Roteamento</h2>



<p>O traffic manager possui métodos de roteamento para atender aos mais variados requisitos. Dentre eles podemos elencar: </p>



<ul><li>Prioridade</li><li>Peso / Ponderado</li><li>Desempenho</li><li>Geográfico</li><li>Vários Valores</li><li>Sub-rede</li></ul>



<h3>Prioridade</h3>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="677" height="576" src="https://cloudsquad.blob.core.windows.net/content/2019/12/image-5e06966058059.png" alt="" class="wp-image-1733" sizes="(max-width: 677px) 100vw, 677px" /></figure></div>



<p>No roteamento de prioridade, temos a presença de um <em>endpoint </em>primário e a possibilidade de ter múltiplos <em>endpoints</em> de failover. Cada <em>endpoint </em>deve receber uma prioridade definida por um valor numérico de 1 a 1000, onde o &#8220;menor&#8221; valor tem a maior prioridade. </p>



<p>Quando o <em>endpoint </em>primário fica indisponível, o traffic manager direciona o tráfego para o primeiro <em>endpoint </em>de failover disponível.</p>



<p class="info"><strong>Importante</strong>:<br>o Traffic Manager não encaminha o tráfego, uma vez que o <em>endpoint </em>é selecionado. Ele apenas faz a resolução de nome e após o retorno do <em>endpoint</em> para o DNS reverso, a comunicação é estabelecida diretamente com o <em>endpoint</em>.</p>



<h3>Peso / Ponderado</h3>



<figure class="wp-block-image size-large"><img loading="lazy" width="677" height="576" src="https://cloudsquad.blob.core.windows.net/content/2019/12/image-5e0a261b32210.png" alt="" class="wp-image-1735" sizes="(max-width: 677px) 100vw, 677px" /></figure>



<p>No roteamento ponderado, nós temos como definir um <strong>peso</strong> para o <em>endpoint</em>,<em> </em>permitindo desta forma que você distribua gradualmente o tráfego entre os <em>endpoints</em>. Cada um deles deve receber um valor numérico de 1 a 1000, onde o <strong>maior valor </strong>tem a <strong>maior peso</strong>. </p>



<p class="warn"><strong>Aviso</strong>:<br>Este método de roteamento só traz benefícios reais quando sua carga de acesso é relativamente alta. Se o seu tráfego for baixo o perfil ponderado pode não distribuir precisamente o peso das consultas.</p>



<h3>Desempenho</h3>



<figure class="wp-block-image size-large"><img loading="lazy" width="697" height="536" src="https://cloudsquad.blob.core.windows.net/content/2019/12/image-5e0a262e4ebac.png" alt="" class="wp-image-1736" sizes="(max-width: 697px) 100vw, 697px" /></figure>



<p>Diferentemente dos outros métodos apresentados, o roteamento baseado em desempenho funciona com relação à <strong>latência</strong>, e não necessariamente segue alguma regra geográfica ou de priorização. </p>



<p>Neste caso, O <em>endpoint</em> que oferecer menor latência na consulta DNS será o <em>endpoint </em>selecionado para consumo. </p>



<h3>Geográfico</h3>



<figure class="wp-block-image size-large"><img loading="lazy" width="677" height="552" src="https://cloudsquad.blob.core.windows.net/content/2019/12/image-5e0a2662d204f.png" alt="" class="wp-image-1737" sizes="(max-width: 677px) 100vw, 677px" /></figure>



<p>O roteamento geográfico leva em consideração a localidade física do usuário final. Ou seja, sua aplicação estiver distribuída ao redor do planeta, o <em>Traffic Manager</em> irá rotear cada um dos usuários finais em suas geografias.</p>



<p>Aqui é importante frisar que a após a consulta de DNS, o cliente vai se comunicar <strong>diretamente com o <em>endpoint</em></strong>. , e não através do <em>Traffic Manager</em>. </p>



<h3>Vários valores</h3>



<p>Este método de roteamento leva em consideração vários <em>endpoints</em> sendo consultados de uma vez só.</p>



<p>Dentre os métodos apresentados, este é o que oferece maior disponibilidade e menor latência, já que todos os seus <em>endpoints </em>serão consultados ao mesmo tempo.</p>



<p>Por outro lado, já que cada haverá essa consulta massiva, você pode esperar um custo maior para manter este recurso. Isso sem contar o fato de que os únicos <em>endpoints</em> suportados são aqueles com IPv4 ou IPv6.</p>



<h3>Sub-rede</h3>



<p>O último método que apresentamos aqui é o método de roteamento de sub-rede. Nele, é possível definir, a partir de um intervalo de rede, para qual <em>endpoint</em> o usuário será direcionado. Este método é particularmente útil se você tiver interesse em rotear de forma direcionada dependendo de um ISP específico.</p>



<h2>Conclusão</h2>



<p>Se tiver interesse em conhecer mais sobre o Azure Traffic Manager e como ele pode ajudar você com a sua estratégia de migração não deixe de conferir: </p>



<ul><li><a rel="noreferrer noopener" aria-label="https://docs.microsoft.com/en-us/azure/traffic-manager/traffic-manager-overview (abre numa nova aba)" href="https://docs.microsoft.com/en-us/azure/traffic-manager/traffic-manager-overview" target="_blank">O que é o Azure Traffic Manager?</a></li><li><a href="https://docs.microsoft.com/en-us/azure/traffic-manager/traffic-manager-routing-methods" target="_blank" rel="noreferrer noopener" aria-label="Métodos de Roteamento (abre numa nova aba)">Métodos de Roteamento</a></li></ul>



<hr class="wp-block-separator"/>



<p class="has-very-dark-gray-color has-text-color has-background" style="background-color:#fff8f1">Gostou do conteúdo? Te convido a dar uma olhada <strong>na live </strong>que vai acontecer <strong>dia 23/01/2020</strong> às <strong>20:00</strong>. Lá você vai ver comigo esse conteúdo na prática e ter a chance de tirar dúvidas ao vivo comigo!<br><br><a rel="noreferrer noopener" aria-label="Veja mais informações aqui (opens in a new tab)" href="https://techcommunity.microsoft.com/t5/community-events-list/alta-disponibilidade-com-o-azure-traffic-manager/td-p/1094134" target="_blank">Veja mais informações aqui</a><br><br> Te espero lá! </p>
<!--kg-card-end: html-->
