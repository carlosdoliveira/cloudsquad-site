---
title: "Implantando seu primeiro aplicativo na nuvem"
description: "Visão Geral Webapps, integrante do Azure App Service é uma plataforma de computação totalmente gerenciada que é otimizada para hospedagem de sites e aplicativos web. Esta oferta traz como principal benefício permitir..."
pubDate: 2017-12-14
updatedDate: 2017-12-14
slug: "implantando-seu-primeiro-aplicativo-na-nuvem"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2017/11/Azure-post.png"
tags:
  - "Azure"
  - "Azure Web Apps"
draft: false
---

<!--kg-card-begin: html--><h1>Visão Geral</h1>
Webapps, integrante do Azure App Service é uma plataforma de computação totalmente gerenciada que é otimizada para hospedagem de sites e aplicativos web. Esta oferta traz como principal benefício permitir que você se concentre na lógica do aplicativo enquanto o Azure cuida da Infraestrutura necessária para executar e dimensionar seus apps.

<!--more-->
<img class="aligncenter size-full wp-image-558" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2017/12/web-apps-1.png" alt="" width="70%" sizes="(max-width: 936px) 100vw, 936px" />
Um webapp consiste nos recursos de computação que o Azure fornece para hospedar um site ou aplicativo web. Dependendo da camada de preço a infraestrutura pode ser compartilhada ou dedicada.
<h2>Por que usar Azure web apps?</h2>
<ul>
 	<li><strong>Suporte para várias linguagens:</strong> O código pode estar em qualquer linguagem ou estrutura suportada pela plataforma, como ASP.NET, Node.js, Java, PHP ou Python. Você também pode executar scripts que usam Powershell ou outras linguagens de script em um aplicativo web.</li>
 	<li><strong>Otimização de DevOps:</strong> Configure a implantação e integração contínua com o Visual Studio Team Services, o GitHub ou BitBucket. Promova atualizações por meio de ambientes de preparo e teste. Execute testes A/B. Gerencie aplicativos no Serviço de Aplicativo usando o Azure PowerShell ou o Azure x-plat-CLI.</li>
 	<li><strong>Escala global com alta disponibilidade:</strong> Escale verticalmente ou horizontalmente de forma manual ou automática. Hospede os aplicativos em qualquer lugar na infraestrutura de datacenter global da Microsoft, e o SLA do Serviço de Aplicativo promete alta disponibilidade.</li>
 	<li><strong>Conexões com plataformas SaaS e dados locais:</strong> Escolha entre mais de 50 conectores para sistemas corporativos (como SAP, Siebel e Oracle), serviços de SaaS (como Salesforce e Office 365) e serviços de Internet (como Facebook e Twitter). Acesse dados locais usando Conexões Híbridas e Redes Virtuais do Azure.</li>
 	<li><strong>Segurança e conformidade:</strong> O Serviço de Aplicativo do Azure está em conformidade com ISO, SOC e PCI.</li>
 	<li><strong>Modelos de aplicativos:</strong> Com modelos personalizados é possível diminuir drasticamente o tempo de implantação de sua base de aplicação. Um site do wordpress por exemplo, pode ser feito em cinco minutos.</li>
 	<li><strong>Integração do visual Studio:</strong> Ferramentas dedicadas no Visual Studio simplificam o trabalho de criar, implantar, depurar e gerenciar.</li>
</ul>
<h2>Benefícios de trabalhar com Plataform as a Service (PaaS)</h2>
<ul>
 	<li><strong>Criação rápida de aplicativo:</strong> Comece do zero ou escolha um pacote de OSS (sistemas de suporte operacionais) do Azure Marketplace.</li>
 	<li><strong>Implantação contínua:</strong> Implante automaticamente o novo código de soluções de controle do código-fonte populares como TFS, GitHub e Bitbucket; além disso, sincronize conteúdo de serviços de armazenamento online como OneDrive e Dropbox.</li>
 	<li><strong>Teste em produção:</strong> Crie ambientes de pré-produção sem dificuldade e gerencie a parte do tráfego que chega a eles. Depure na nuvem quando necessário e reverta ao encontrar problemas.
Executando tarefas assíncronas e trabalhos em lotes: Execute código em um processo em segundo plano ou ative seu código com base em eventos (como massagens que chegam em uma fila do Armazenamento do Azure) e horários programados (CRON).</li>
 	<li><strong>Dimensionando o aplicativo:</strong> Use uma das muitas opções para dimensionar seu serviço horizontal e verticalmente de forma automática, com base no tráfego e na utilização de recursos. Configurar ambientes privados dedicados para seus aplicativos.</li>
 	<li><strong>Manter o aplicativo:</strong> Use muitos dos recursos de depuração e diagnóstico para se manter à frente de problemas e resolvê-los de forma eficiente em tempo real (com recursos como recuperação automática e depuração dinâmica) ou após o fato, analisando os logs e despejos de memória.</li>
</ul>
<h1>Implantando seu primeiro aplicativo web</h1>
<div class="info">Tempo de implantação: 10 minutos</div>
<strong>Requisitos:</strong>
<ul>
 	<li>Obtenha uma assinatura do <a href="https://azure.microsoft.com/pt-br/free/">Microsoft Azure</a>;</li>
 	<li>Utilize um browser suportado – Hoje o Microsoft suporta os principais navegadores: Internet explorer, Google Chrome, Mozilla Firefox e Safari, em suas últimas versões.</li>
 	<li>Entre na página do Microsoft Azure</li>
 	<li>Acesse a página do <strong><a href="https://portal.azure.com/">Microsoft Azure</a></strong> com suas credenciais;</li>
</ul>
<img class="aligncenter size-full wp-image-559" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2017/12/web-apps-2.png" alt="" width="100%" sizes="(max-width: 1364px) 100vw, 1364px" />
<h2>Criando seu aplicativo</h2>
<ol>
 	<li>Para iniciar o processo de criação do seu aplicativo vá para o botão <strong>Novo +</strong>, selecione <strong>Web + Celular</strong> e selecione <strong>Ver tudo</strong>.<img class="aligncenter size-full wp-image-554" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2017/12/web-apps-3.png" alt="" width="100%" sizes="(max-width: 1111px) 100vw, 1111px" /></li>
 	<li>Selecione um dos aplicativos na galeria ou clique apenas em “Aplicativo Web” se deseja criar um aplicativo do zero. Em seguida, clique em <strong>Criar</strong>.<img class="aligncenter size-full wp-image-555" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2017/12/web-apps-4.png" alt="" width="100%" sizes="(max-width: 684px) 100vw, 684px" /></li>
 	<li>Preencha as informações obrigatórias:
<ul>
 	<li><strong>Nome do aplicativo:</strong> Este nome é único e não poderá ser alterado. Você, no entanto, pode mapear um domínio personalizado, caso o plano do serviço de aplicativo permita.</li>
 	<li><strong>Assinatura:</strong> Por padrão a sua assinatura criada pela Advanced estará selecionada. Mantenha esta opção</li>
 	<li><strong>Grupo de Recursos:</strong> Crie um grupo de recursos ou utilize um existente para organizar todos os seus recursos do Azure</li>
 	<li><strong>SO:</strong> Selecione Windows</li>
 	<li><strong>Localização do Plano de Serviço:</strong> Esta opção define onde sua aplicação fica hospedada</li>
 	<li>Clique em <strong>Criar</strong></li>
</ul>
</li>
</ol>
<img class="aligncenter size-full wp-image-556" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2017/12/web-apps-5.png" alt="" width="40%" sizes="(max-width: 312px) 100vw, 312px" />
<p><div class="info"><strong>Dica</strong>: <p>Procure manter em um local que esteja mais próximo de quem irá usar sua aplicação.</p></div></p><br />
<ul>
 	<li>Você notará que sua aplicação estará no ar quando o azure mostrar esta tela para você:</li>
</ul>
<img class="aligncenter size-full wp-image-557" src="https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2017/12/web-apps-6.png" alt="" width="100%" sizes="(max-width: 1294px) 100vw, 1294px" />
<h1></h1>
<h1>Conclusão</h1>
Neste tópico você entendeu como criar sua primeira aplicação no Microsoft Azure de forma rápida e prática, por que usar o serviço de aplicativos do Azure e quais benefícios isso traz para sua organização.

Gostou? Gostaria de mais conteúdo deste tipo? Deixe suas dúvidas e comentários abaixo!<!--kg-card-end: html-->
