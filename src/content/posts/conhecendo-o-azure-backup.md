---
title: "Conhecendo o Azure Backup"
description: "Iniciando a série “Conhecendo o funcionamento do Azure Backup”, saiba como lidar com este cenário, muito comum em pequenas e médias empresas. A série será dividida em três cenários que podem ser utilizados..."
pubDate: 2016-12-02
updatedDate: 2018-06-20
slug: "conhecendo-o-azure-backup"
featureImage: "https://cloudsquad.blob.core.windows.net/ghost-content/images/wordpress/2018/05/logo-azure.png"
tags:
  - "Azure"
  - "Backup"
draft: false
---

<!--kg-card-begin: html--><p>Iniciando a série “Conhecendo o funcionamento do Azure Backup”, saiba como lidar com este cenário, muito comum em pequenas e médias empresas.</p>
<p><!--more--></p>
<p>A série será dividida em três cenários que podem ser utilizados separadamente ou em conjunto:</p>
<ul>
<li>Azure Backup Agent;</li>
<li>Azure Backup Server;</li>
<li>Azure Backup IaaS VM;</li>
</ul>
<p>Hoje falaremos sobre sobre o <strong>Azure Backup Agent</strong>!</p>
<p>O <strong>Azure Backup Agent</strong> é ideal para empresas que possuem estações Windows ou Windows Server, e desejam proteger exclusivamente arquivos e pastas indispensáveis para os seus negócios com um backup completamente seguro, mas sem possuírem soluções como Sharepoint Online.</p>
<p>Conheça o principal público-alvo do Azure Backup Agent, e veja se essa é a solução ideal para os seus negócios:</p>
<p><strong>Para quem esse serviço é recomendado?</strong></p>
<ul>
<li>Empresas com necessidades pequenas:
<ul>
<li>Precisam proteger um conjunto complexo de arquivos e pastas</li>
<li>Não possuem uma política de backup</li>
<li>Usam soluções duvidosas para proteger seus arquivos, como HD externo como solução de backup</li>
</ul>
</li>
</ul>
<p><strong>Como funciona o Microsoft Azure Backup?</strong></p>
<p><div style="width: 637px" class="wp-caption aligncenter"><img loading="lazy" class="" src="https://i2.wp.com/advancedtest.blob.core.windows.net/institucional/como_funciona_Microsoft_Azure_Backup_Agent.png?resize=859%2C504&amp;ssl=1" alt="ia imagem mostra Como funciona o Azure Backup" width="627" height="368" /><p class="wp-caption-text">Como funciona o Azure Backup</p></div></p>
<ol>
<li>Seu cofre de backup é criado</li>
</ol>
<p>Este cofre é um repositório seguro que armazena os dados do backup.</p>
<ol start="2">
<li>Fazendo um trabalho a quatro mãos com o cliente, é feita uma instalação, com o cliente, o Software no servidor que será protegido.</li>
</ol>
<div class="warning">
<p><strong>Lembre-se:</strong></p>
<p>Esse procedimento serve <strong>SOMENTE</strong> para Windows Client ou Windows Server.</p>
</div>
<ol start="3">
<li>Durante a configuração do software, fazemos o processo de registro do servidor</li>
<li>Criamos os trabalhos de backup</li>
</ol>
<p>Essa etapa inclui agendamentos, retenção dos dados, e outros procedimentos.</p>
<ol start="5">
<li>Finalmente, criamos o primeiro trabalho de backup completo</li>
</ol>
<p>Dependendo do volume de dados, ele pode levar um tempo até ser concluído. Mas após este primeiro backup, os outros serão muito mais rápidos, pois são apenas incrementais.</p>
<p><strong>É seguro? Como sei que meus dados estão protegidos?</strong></p>
<p>Os dados são <u>identificados</u>, <u>comprimidos</u> e <u>criptografados</u> <strong>ANTES</strong> de serem enviados para o cofre de backup e, desta forma, é possível obter total segurança na transação das informações.</p>
<p><div style="width: 656px" class="wp-caption aligncenter"><img loading="lazy" class="size-full" src="https://i2.wp.com/www.advancedinfo.com.br/wp-content/uploads/2016/11/Azure_Bakcup_Security.png" alt="a imagem mostra a Segurança do Azure Backup" width="646" height="373" /><p class="wp-caption-text">Segurança do Azure Backup</p></div></p>
<p>Por outro lado, nem mesmo a Microsoft têm acesso à sua chave! Ou seja: caso você perca sua chave, não será possível recuperar os dados.</p>
<p><div style="width: 663px" class="wp-caption aligncenter"><img loading="lazy" class="size-full" src="https://i2.wp.com/www.advancedinfo.com.br/wp-content/uploads/2016/11/Azure_Bakcup_SecurityII.png?w=653" alt="a imagem dá continuidade à Segurança do Azure Backup" width="653" height="374" /><p class="wp-caption-text">Segurança do Azure Backup</p></div></p>
<p><strong>E a cobrança? Como funciona?</strong></p>
<p>O Microsoft Azure cobra em duas camadas e os detalhes de preço <a href="https://azure.microsoft.com/pt-br/pricing/details/backup/">podem ser encontrados aqui</a> e <a href="https://azure.microsoft.com/pt-br/pricing/details/storage/blobs/">aqui</a>:</p>
<p><div style="width: 810px" class="wp-caption alignnone"><img loading="lazy" class="size-full" src="https://i0.wp.com/www.advancedinfo.com.br/wp-content/uploads/2016/11/Infografico01_post_advanced.jpg?w=800" width="800" height="280" /><p class="wp-caption-text">Como o backup é precificado</p></div></p>
<p>Neste exemplo, a Empresa <strong>Contoso</strong> possui uma série de arquivos e pastas que precisam ser protegidos, já que a última solução que utilizaram não foi eficiente em proteger a empresa de um ataque de <em>Ransomware</em>.</p>
<p>Ela possui 1TB de dados para ser protegido, e precisa de uma solução na qual possa reter essas informações pelos próximos 10 anos.<br />
O cálculo é feito desta forma:</p>
<ul>
<li>Duas instâncias de 500GB: R$66,40</li>
<li>Armazenamento: R$69,10</li>
<li><strong>Total: R$135,50/mês</strong></li>
</ul>
<p>Fácil, né?</p>
<p><strong>Porque o armazenamento está menor?</strong></p>
<p><strong> </strong>Na hora de fazer seu backup, os arquivos são comprimidos <strong>antes</strong> da migração para a nuvem.</p>
<p>Ou seja: ainda que você proteja 1TB, esse processo de conversão reduz entre 30 e 40% o tamanho dos seus arquivos no Azure. Dessa forma, dos seus 1TB enviados, o armazenamento é cobrado entre <strong>600GB-700GB</strong>!</p>
<!--kg-card-end: html-->
