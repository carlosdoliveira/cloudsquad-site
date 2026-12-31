---
title: "Obter URLs e IPs do Office 365 usando Excel/Power BI"
description: "Recentemente tive uma solicitação bastante curiosa de um cliente. Obter todos os Ips e URLs que o Office 365 usa em uma planilha excel. Pode até parecer normal num primeiro momento, mas hoje muitos serviços de Proxy..."
pubDate: 2019-12-17
updatedDate: 2020-06-09
slug: "obter-urls-e-ips-do-office-365-usando-power-query"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2020/06/logo-office365.png"
tags:
  - "Office 365"
  - "Power BI"
draft: false
---

<!--kg-card-begin: html-->
<p>Recentemente tive uma solicitação bastante curiosa de um cliente. Obter todos os Ips e URLs que o Office 365 usa <strong>em uma planilha excel</strong>. </p>



<p>Pode até parecer normal num primeiro momento, mas hoje muitos serviços de Proxy já oferecem a solução integrada com o Proxy Pac do Office 365. </p>



<p>Para que o seu trabalho como administrador não seja tão manual apresento para vocês uma forma de obter as URLs e IPs do Office 365 através do Power Query. Este modelo que vou apresentar pode ser usado tanto no <strong>Power BI </strong>quanto no Excel. </p>



<h2>Requisitos</h2>



<p>Você precisa do Microsoft Excel ou Power BI para poder executar as operações que vou apresentar aqui. Estou usando o Excel do Office 365, mas funciona a partir do 2013. </p>



<h2>1º Passo &#8211; Conectar à fonte de dados</h2>



<p>Conforme a documentação oficial e possível ter acesso aos IPs e URLs em formato JSON. Essa consulta é feita através da URL: <a rel="noreferrer noopener" aria-label="https://endpoints.office.com/endpoints/worldwide?clientrequestid=b10c5ed1-bad1-445f-b386-b919946339a7 (abre numa nova aba)" href="https://endpoints.office.com/endpoints/worldwide?clientrequestid=b10c5ed1-bad1-445f-b386-b919946339a7" target="_blank">https://endpoints.office.com/endpoints/worldwide?clientrequestid=b10c5ed1-bad1-445f-b386-b919946339a7</a></p>



<h3>Conectando através do Excel</h3>



<p>Abra o Excel, e vá para <strong>Dados</strong> &gt; <strong>Obter dados</strong> &gt; <strong>Da Web</strong></p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="426" height="131" src="https://cloudsquad.blob.core.windows.net/content/2019/12/image-5df93d4737db3.png" alt="" class="wp-image-1660" sizes="(max-width: 426px) 100vw, 426px" /></figure></div>



<p>Na caixa de diálogo, cole a url  <a rel="noreferrer noopener" href="https://endpoints.office.com/endpoints/worldwide?clientrequestid=b10c5ed1-bad1-445f-b386-b919946339a7" target="_blank">https://endpoints.office.com/endpoints/worldwide?clientrequestid=b10c5ed1-bad1-445f-b386-b919946339a7</a> e depois clique em <strong>OK</strong></p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="700" height="220" src="https://cloudsquad.blob.core.windows.net/content/2019/12/image-5df93d830f26b.png" alt="" class="wp-image-1661" sizes="(max-width: 700px) 100vw, 700px" /></figure></div>



<h3>No Power BI</h3>



<p>Com o Power BI aberto vá para <strong>Obter Dados</strong> &gt; <strong>Web</strong></p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="246" height="540" src="https://cloudsquad.blob.core.windows.net/content/2019/12/image-5df93e0dd93cd.png" alt="" class="wp-image-1662" sizes="(max-width: 246px) 100vw, 246px" /></figure></div>



<p> Na caixa de diálogo, cole a url  <a rel="noreferrer noopener" href="https://endpoints.office.com/endpoints/worldwide?clientrequestid=b10c5ed1-bad1-445f-b386-b919946339a7" target="_blank">https://endpoints.office.com/endpoints/worldwide?clientrequestid=b10c5ed1-bad1-445f-b386-b919946339a7</a> e depois clique em <strong>OK</strong> </p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="701" height="221" src="https://cloudsquad.blob.core.windows.net/content/2019/12/image-5df93e7742a6a.png" alt="" class="wp-image-1663" sizes="(max-width: 701px) 100vw, 701px" /></figure></div>



<h2>2º Passo Modelagem de dados</h2>



<p>A partir desta etapa as configurações podem ser feitas tanto pelo Power BI como Pelo Excel. O resultado será o mesmo!</p>



<p>Primeiramente, converta a lista em uma tabela, conforme abaixo: </p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="449" height="376" src="https://cloudsquad.blob.core.windows.net/content/2019/12/image-5df93eda1b839.png" alt="" class="wp-image-1664" sizes="(max-width: 449px) 100vw, 449px" /></figure></div>



<p>Quando aparecer a caixa de diálogo a seguir, basta clicar em <strong>OK</strong></p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="700" height="262" src="https://cloudsquad.blob.core.windows.net/content/2019/12/image-5df93f116adc2.png" alt="" class="wp-image-1665" sizes="(max-width: 700px) 100vw, 700px" /></figure></div>



<p>Após a conversão aproveite a funcionalidade de expansão, para que os registros sejam carregados. <strong>Importante</strong>: Faça questão de clicar no link &#8220;Carregar Mais&#8221; e <strong>desmarcar</strong> o checkbox que utiliza o nome original da coluna como &#8220;prefixo&#8221;.</p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="522" height="378" src="https://cloudsquad.blob.core.windows.net/content/2019/12/image-5df93f89504ff.png" alt="" class="wp-image-1666" sizes="(max-width: 522px) 100vw, 522px" /></figure></div>



<p>Nossa tabela está quase pronta! Se Tudo deu certo, você deve encontrar uma visualização similar a esta:</p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="1024" height="429" src="https://cloudsquad.blob.core.windows.net/content/2019/12/image-5df93fc327c4e-1024x429.png" alt="" class="wp-image-1667" sizes="(max-width: 1024px) 100vw, 1024px" /></figure></div>



<p>Continuando, faltam três passos para finalizarmos nossa tabela:</p>



<ol><li>expandir a lista de URLs;</li><li>Expandir a lista de IPs;</li><li>Excluir algumas colunas desnecessárias</li></ol>



<p>Para expandir, tanto URLs, como IPs, clique no botão de expansão, ao lado do título da coluna e, em seguida selecione <strong>expandir para novas linhas</strong></p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="203" height="88" src="https://cloudsquad.blob.core.windows.net/content/2019/12/image-5df9404cd2f46.png" alt="" class="wp-image-1668"/></figure></div>



<p>Após expandir as URLs você irá notar que algumas informações ficarão duplicadas. <strong>Está tudo bem</strong>, porque para cada nova linha você terá uma informação exclusiva, que é a URL.</p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="905" height="289" src="https://cloudsquad.blob.core.windows.net/content/2019/12/image-5df940abd9f1c.png" alt="" class="wp-image-1669" sizes="(max-width: 905px) 100vw, 905px" /></figure></div>



<p>O mesmo vai acontecer com os IPs; uma série de linhas duplicadas irá aparecer,<strong> mas os IPs serão exclusivos</strong>.</p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="892" height="220" src="https://cloudsquad.blob.core.windows.net/content/2019/12/image-5df940eda5697.png" alt="" class="wp-image-1670" sizes="(max-width: 892px) 100vw, 892px" /></figure></div>



<p>Por fim, vamos excluir algumas linhas que já não fazem mais sentido, como o Id e Service Area (vamos usar apenas <strong>ServiceAreaDisplayName</strong>)</p>



<p>Selecione as colunas <strong>Id </strong>e <strong>serviceArea</strong>, clique com o botão direito em cima de qualquer uma delas e por fim selecione <strong>Remover Colunas</strong>.</p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="440" height="123" src="https://cloudsquad.blob.core.windows.net/content/2019/12/image-5df9425e95555.png" alt="" class="wp-image-1673" sizes="(max-width: 440px) 100vw, 440px" /></figure></div>



<p>Finalizamos nossa tabela! Falta carregar a tabela para o Excel e Power BI e cada um deles tem comportamento diferentes</p>



<h2>3º Passo &#8211; Carregar informações</h2>



<h3>Carregar informações no Excel</h3>



<p>Agora que nossa coluna está pronta vá para <strong>Fechar e Carregar</strong>. </p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="133" height="143" src="https://cloudsquad.blob.core.windows.net/content/2019/12/image-5df9415c23c28.png" alt="" class="wp-image-1671"/></figure></div>



<p>Feito isso uma nova planilha no excel será criada e os dados serão carregados.</p>



<figure class="wp-block-image size-large"><img loading="lazy" width="1024" height="419" src="https://cloudsquad.blob.core.windows.net/content/2019/12/image-5df94300a1f3c-1024x419.png" alt="" class="wp-image-1674" sizes="(max-width: 1024px) 100vw, 1024px" /></figure>



<h3>Carregar informações no Power BI</h3>



<p>Para carregar as informações no power BI, clique em <strong>Fechar e Aplicar</strong></p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="124" height="138" src="https://cloudsquad.blob.core.windows.net/content/2019/12/image-5df9434d8001f.png" alt="" class="wp-image-1675"/></figure></div>



<p>Feito, isso haverá uma conexão no modelo criado recentemente pelo Power BI e as informações estarão prontas para serem tratados no menu de <strong>Campos</strong>, à direita da aplicação.</p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="184" height="406" src="https://cloudsquad.blob.core.windows.net/content/2019/12/image-5df943a7b4b43.png" alt="" class="wp-image-1676" sizes="(max-width: 184px) 100vw, 184px" /></figure></div>



<h3>Bônus &#8211; Análise de dados com Power BI</h3>



<p>O bacana de importar a visualização do Power BI é que a manipulação de dados fica realmente mais fácil e você pode selecionar somente aquilo o que fizer sentido para sua organização.</p>



<p>O exemplo a seguir mostra um modelo que traz apenas as informações unica e exclusivamente requeridas para o funcionamento do Office 365.</p>



<div class="wp-block-image"><figure class="aligncenter size-large"><img loading="lazy" width="943" height="537" src="https://cloudsquad.blob.core.windows.net/content/2019/12/image-5df9446cac5fa.png" alt="" class="wp-image-1677" sizes="(max-width: 943px) 100vw, 943px" /></figure></div>



<h2>Conclusão</h2>



<p>Neste tópico você aprendeu de forma rápida e prática como obter acesso aos IPs e URLs do Office 365, de forma que seu time de segurança possa obter controle sobre quais URLs devem ser adicionadas no proxy, quando sua solução atual não dá suporte ao uso do Proxy PAC da Microsoft.</p>



<p>Vejo vocês em breve!</p>
<!--kg-card-end: html-->
