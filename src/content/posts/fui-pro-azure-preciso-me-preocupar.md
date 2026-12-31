---
title: "Fui pro Azure! Preciso me preocupar?"
description: "Um erro muito comum é achar que a partir do momento em que você vai para a nuvem, todos os seus problemas são resolvidos instantaneamente. Neste post vamos dar um passo para trás, e falar sobre um conceito bastante..."
pubDate: 2020-02-18
updatedDate: 2020-02-18
slug: "fui-pro-azure-preciso-me-preocupar"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/05/logo-azure.png"
tags:
  - "Azure"
draft: false
---

<!--kg-card-begin: html-->
<p>Um erro muito comum é achar que a partir do momento em que você vai para a nuvem, todos os seus problemas são resolvidos instantaneamente.</p>



<p>Neste post vamos dar um passo para trás, e falar sobre um conceito bastante discutido e que ainda gera dúvidas para quem está começando sua jornada para a nuvem</p>



<h2>Afinal, devo me preocupar com alguma coisa agora que estou no Azure?</h2>



<p>Sim! Ir para a nuvem não significa que você está 100% protegido e coberto contra qualquer tipo de falha. </p>



<p>Muito pelo contrário, seu trabalho como TI apenas começou e é sua responsabilidade garantir, dependendo da forma de contratação de cloud, a disponibilidade, recuperabilidade e confiabilidade de suas aplicações e dados.</p>



<p>O gráfico abaixo representa bem o <strong>Modelo de Responsabilidade Compartilhada</strong>. Grave esse nome, é muito importante saber sobre o que se trata:</p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img src="https://cloudsquad.blob.core.windows.net/content/2020/02/image.png" alt="" class="wp-image-1855"/></figure></div>



<p>Dentro do Modelo de Responsabilidade compartilhada temos 3 tipos de Responsabilidade: </p>



<ul><li><strong>Cliente</strong>  </li><li><strong>Fornecedor de nuvem</strong>  </li><li><strong>Ambos</strong></li></ul>



<p>Com base na imagem, a camada de Infraestrutura como Serviço (onde normalmente os profissionais iniciam sua jornada cloud) é a que exige maior responsabilidade por parte da Empresa, em comparação com o provedor de nuvem. </p>



<p>Sendo assim, Ainda que você tenha muita flexibilidade para fazer o que precisa ser feito, sua carga de reponsabilidade continua muito alta. Conforme você amadurecer sua aplicação (seja usando PaaS + IaaS ou PaaS puro), seu nível de responsabilidade diminui. </p>



<p>Consequentemente, sua preocupação passa a ser mais a parte de design da solução, e não necessariamente a execução das atividades em si. </p>



<p>Um exemplo muito claro disso é o <strong>Backup</strong>. Ir para a nuvem <strong>não significa que o seu backup está garantido</strong>, isso tanto da camada IaaS, como PaaS e SaaS. </p>



<p>Você tem, sim, uma resiliência contra falhas a nível de dados, mas isso não significa que você pode voltar o estado de um dado em qualquer ponto.</p>



<p>O que o provedor de nuvem vai garantir para você são os <strong>mecanismos</strong> para que você mesmo faça o backup dos seus dados, porém você e somente você será responsável por criar as políticas de backup, ingressar os recursos que devem entrar nessa política e, por fim, acionar as rotinas de backup. </p>



<h2>Há algo em que eu sempre serei responsável?</h2>



<p>Falando do universo de Microsoft Azure, sim. A Microsoft deixa bem claro que <em>para todos os tipos de implantação de nuvem, você tem seus dados e identidades. Você é responsável por proteger a segurança de seus dados e identidades, recursos locais e os componentes de nuvem que você controla (que varia por tipo de serviço). </em></p>



<p>Portanto, independentemente do tipo de implantação, as responsabilidades a seguir são sempre retidas por você:</p>



<ul><li>Dados</li><li>Pontos de Extremidade</li><li>Conta</li><li>Gerenciamento de acesso</li></ul>



<p>Quer mais informações sobre como funciona o Framework de responsabilidade compartilhada da Microsoft? </p>



<p>Tenho dois conteúdos para você:</p>



<ul><li><a rel="noreferrer noopener" aria-label="(PDF) Responsabilidade Compartilhada para Cloud Computing - Inglês (opens in a new tab)" href="https://csqd.tips/AzureSharedResponsibility" target="_blank">(PDF) Responsabilidade Compartilhada para Cloud Computing &#8211; Inglês</a></li><li><a href="https://csqd.tips/docs-responsabilidade-compartilhada" target="_blank" rel="noreferrer noopener" aria-label="(Docs) Responsabilidade Compartilhada na nuvem (opens in a new tab)">(Docs) Responsabilidade Compartilhada na nuvem</a></li></ul>



<h2>Conclusão</h2>



<p>Eu sei, este foi um conteúdo mais rápido, mas espero de verdade que vocês tenham gostado. Como sempre, deixem suas dúvidas e comentários aqui no post. </p>



<p>Nos vemos na próxima!</p>



<p><strong>Me ouça no Spotify ou no Apple Podcasts falando sobre este assunto!</strong> <br>Spotify: <a rel="noreferrer noopener" aria-label=" (opens in a new tab)" href="https://csqd.tips/PeNaNuvem" target="_blank">https://csqd.tips/PeNaNuvem</a>. <br>Apple Podcasts: <a rel="noreferrer noopener" aria-label="https://csqd.tips/ApplePodcast (opens in a new tab)" href="https://csqd.tips/ApplePodcast" target="_blank">https://csqd.tips/ApplePodcast</a></p>
<!--kg-card-end: html-->
