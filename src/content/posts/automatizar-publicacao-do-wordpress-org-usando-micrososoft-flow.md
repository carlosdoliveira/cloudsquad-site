---
title: "Automatizar publicação do Wordpress.org usando Micrososoft Flow"
description: "Fala pessoal, como vocês estão? Neste post quero falar um pouco sobre como automatizar algumas tarefas, usando como gatilho publicações de blog para quem tem páginas wordpress.org usando o Microsoft Flow.Como vocês..."
pubDate: 2018-06-08
updatedDate: 2018-06-08
slug: "automatizar-publicacao-do-wordpress-org-usando-micrososoft-flow"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/06/logo-flow.png"
tags:
  - "Power Automate"
  - "Office 365"
draft: false
---

<!--kg-card-begin: html-->Fala pessoal, como vocês estão?
Neste post quero falar um pouco sobre como automatizar algumas tarefas, usando como gatilho publicações de blog para quem tem páginas wordpress.org usando o Microsoft Flow.
<!--more-->
Como vocês sabem o Microsoft Flow é uma ferramenta voltada para criação de processos lógicos, integrando plataformas Microsoft e não-Microsoft em um único ambiente. O bacana da ferramenta é você ter a possibilidade de automatizar processos de negócios que muitas vezes são feitos manualmente, mas usando uma plataforma de nível empresarial.

Quando falamos de conectores do WordPress encontramos nosso primeiro problema. <strong>Não existe um conector nativo para Blogs WordPress.org ainda! </strong>Isso me deixou realmente intrigado e agora quero trazer para vocês um workaround que consegui desenhar que faz o seguinte processo:
<ul>
 	<li>Ao postar um conteúdo aqui no blog</li>
 	<li>O RSS Feed do wordpress é gerado</li>
 	<li>Um short link é gerado via BitLy</li>
 	<li>Uma postagem é feita na página do Facebook</li>
 	<li>Paralelamente eu posto um tweet sobre o post que fiz aqui no wordpress.</li>
</ul>
Como fica no Flow?

<img loading="lazy" class="aligncenter size-large wp-image-1095" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/06/wordpress-flow-1024x392.png" alt="" width="800" height="306" sizes="(max-width: 800px) 100vw, 800px" />

&nbsp;

Na plataforma, vocês podem ver, é bem simples e com isso temos justamente o efeito esperado: postamos pelo WordPress.org, o RSS Feed repassa as informações do link para o Bitly e então consigo automatizar o compartilhamento via Facebook e Twitter.

Lembrando este é um <strong>workaround </strong>que ajuda você com seu blog wordpress.org. Vamos esperar que a Microsoft ouça nosso chamado e <a href="https://powerusers.microsoft.com/t5/Flow-Ideas/Wordpress-based-websites-NOT-Wordpress-com/idi-p/26817" target="_blank" rel="noopener">adicione esta integração</a>. Por hoje é o que temos, pessoal!

Um abraço e nos vemos em breve!

<img loading="lazy" class="aligncenter size-large wp-image-1087" src="/wp-content/uploads/2018/06/vis%C3%A3o-geral-1024x445.png" alt="" width="800" height="348" />

<img loading="lazy" class="aligncenter size-full wp-image-1084" src="/wp-content/uploads/2018/06/vis%C3%A3o-geral.png" alt="" width="1196" height="520" />

<img loading="lazy" class="aligncenter size-large wp-image-1084" src="/wp-content/uploads/2018/06/vis%C3%A3o-geral-1024x445.png" alt="" width="800" height="348" /><!--kg-card-end: html-->
