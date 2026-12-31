---
title: "Azure Private Endpoints"
description: "Private Endpoint é uma solução Microsoft que adiciona uma interface de rede a um serviço publico, assim garantindo maior segurança e privacidade para suas conexão. Serviços publicos são todos aqueles serviços MS que..."
pubDate: 2022-04-25
updatedDate: 2022-05-08
slug: "azure-private-endpoints"
tags:
  - "Azure"
draft: false
---

<p>Private Endpoint é uma solução Microsoft que adiciona uma interface de rede a um serviço publico, assim garantindo maior segurança e privacidade para suas conexão.</p><p>Serviços publicos são todos aqueles serviços MS que possuem por caracteristica acesso e trafego direto pela internet, um bom exemplo de serviços publicos são os PAAS.</p><h2 id="como-ocorre-a-comunica-o-utilizando-um-private-endpoint">Como ocorre a comunicação utilizando um Private Endpoint?</h2><figure class="kg-card kg-image-card kg-width-full"><img src="/images/wordpress/2021/02/image.png" class="kg-image" alt loading="lazy"></figure><p>Na arquitetura atual nós temos um cenário comum em dezenas de empresas, uma storage account no Azure com comunicacão com algumas maquinas.<br><br>O private Endpoint nos ajuda neste caso vinculando um IP privado nesta storage account, assim nós seremos capazes de criar uma conexão com o ambiente.</p><h2 id="beneficios">Beneficios</h2><p>O principal objetivo do Private Endpoint é garantir uma conexão segura para seus serviços publico, de forma mais prática e rápida, é também um serviço de baixa complexidade, sendo um serviço simples de ser executado.</p><h2 id="limita-es">Limitações</h2><p>As regras de NSG não aplicadas ao Private Endpoints, caso haja essa necessidade recomendamos um firewall de borda.</p><p>Além disso outro fato interessantes é sua disponibilidade, o serviço não está presentes para todos os serviços, segue uma lista dos <a href="https://docs.microsoft.com/en-us/azure/private-link/private-endpoint-overview#private-link-resource">recursos disponiveis</a>.</p><p>Portanto o Private Endpoint é uma solução que agrega muita segurança, principalmente aos serviços PAAS, combinando muito bem com VPN S2S ou P2S.</p><p>Agora é hora de por a mão na massa pessoal, lembrando que temos um post bem bacana falando sobre <a href="https://cloudsquad.com.br/wp-admin/post.php?post=3256&amp;action=edit">Services Endpoints</a>, até o proximo galera!</p>
