---
title: "Como transformar completamente a experiência de pesquisa da sua aplicação com o Azure Cognitive Search"
description: "O que é o Azure Cognitive Search? O Azure Cognitive Search é um serviço de pesquisa na nuvem que fornece recursos avançados de busca para aplicações e sites. Com o Azure Cognitive Search, os desenvolvedores podem..."
pubDate: 2023-10-31
updatedDate: 2023-10-31
slug: "azure-cognitive-search-transforme-a-experiencia-de-pesquisa-do-seu-app"
featureImage: "https://images.unsplash.com/photo-1554696468-19f8c7a71ad5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTc3M3wwfDF8c2VhcmNofDE0fHxzZWFyY2h8ZW58MHx8fHwxNjk4Njg3MzM5fDA&ixlib=rb-4.0.3&q=80&w=2000"
tags:
  - "Azure"
  - "AI"
draft: false
---

<p></p><h2 id="o-que-%C3%A9-o-azure-cognitive-search">O que é o Azure Cognitive Search?</h2><p>O Azure Cognitive Search é um serviço de pesquisa na nuvem que fornece recursos avançados de busca para aplicações e sites. Com o Azure Cognitive Search, os desenvolvedores podem criar soluções de busca avançadas que permitem aos usuários localizar rapidamente informações em grandes conjuntos de dados, como catálogos de produtos, bibliotecas de documentos, registros médicos e muito mais.</p><h3 id="como-funciona-a-sua-arquitetura">Como funciona a sua arquitetura?</h3><p>A arquitetura do Azure Cognitive Search é baseada em três componentes principais: índices, fontes de dados e pesquisas. O índice é a estrutura que armazena informações sobre os dados que serão pesquisados. As fontes de dados fornecem os dados para o índice e podem incluir fontes de dados externas, como bancos de dados, bem como fontes de dados internas, como arquivos de documentos. As pesquisas realizam a pesquisa real no índice e retornam resultados para o usuário.</p><h3 id="quais-recursos-o-servi%C3%A7o-me-oferece">Quais recursos o serviço me oferece?</h3><p>O Azure Cognitive Search também inclui uma variedade de recursos para aprimorar a experiência de pesquisa. Por exemplo, a pesquisa pode ser configurada para fornecer sugestões de pesquisa, correção ortográfica, realce de resultados e muito mais. Além disso, a plataforma é altamente personalizável, permitindo que os desenvolvedores personalizem a aparência e o comportamento da pesquisa para atender às necessidades específicas de sua aplicação.</p><h3 id="existem-benef%C3%ADcios-em-usar-o-azure-cognitive-search">Existem benefícios em usar o Azure Cognitive Search?</h3><p>Os benefícios do uso do Azure Cognitive Search são muitos. Em primeiro lugar, a plataforma é altamente escalável e pode lidar facilmente com grandes conjuntos de dados. Além disso, a plataforma é altamente segura e inclui recursos de segurança robustos, como autenticação e autorização de usuário, para proteger os dados. Finalmente, o Azure Cognitive Search é altamente flexível e pode ser integrado a uma ampla variedade de aplicações e sites, incluindo aplicativos móveis, aplicações web, SharePoint e muito mais.</p><p>No geral, o Azure Cognitive Search é uma plataforma poderosa e versátil que pode ajudar a melhorar significativamente a experiência de pesquisa em seus aplicativos e sites. Com a capacidade de lidar com grandes conjuntos de dados, a segurança avançada e recursos personalizáveis, o Azure Cognitive Search é uma excelente escolha para desenvolvedores que desejam fornecer uma solução de pesquisa avançada para seus usuários.</p><h2 id="criando-na-pr%C3%A1tica-um-%C3%ADndice-de-pesquisa-do-azure-cognitive-search">Criando, na prática, um índice de pesquisa do Azure Cognitive Search</h2><p>Agora que já entendemos como o Azure Cognitive Search funciona, é hora de colocar as mãos na massa e criar nosso próprio índice de pesquisa! Neste passo a passo, vou guiá-los desde a importação dos dados até a criação do índice e a configuração de campos e filtros, tudo isso utilizando as ferramentas do Azure, para praticarmos a boa e velha teoria. Vamos lá?</p><h3 id="1-crie-um-servi%C3%A7o-do-azure-cognitive-search">1. Crie um serviço do Azure Cognitive Search</h3><p>O primeiro passo é criar um serviço do Azure Cognitive Search no portal do Azure. Para isso, basta seguir os passos abaixo na ordem em que estão dispostos:</p><ul><li>Acesse o portal do Azure e faça login na sua conta;</li><li>Clique em "Criar um recurso";</li><li>Na barra de pesquisa, digite "Azure Cognitive Search";</li><li>Selecione a opção "Azure Cognitive Search";</li><li>Clique em "Criar";</li><li>Preencha as informações solicitadas, como nome do serviço, assinatura, grupo de recursos, localização, versão, entre outras.</li></ul><p>Veja abaixo uma demonstração de como executar estes passos no portal do Azure:</p><figure class="kg-card kg-video-card kg-width-wide kg-card-hascaption" data-kg-thumbnail="/images/2023/02/media-thumbnail-ember74.jpg" data-kg-custom-thumbnail="">
            <div class="kg-video-container">
                <video src="/content/media/2023/02/criacao-cognitive-search.mp4" poster="https://img.spacergif.org/v1/1920x1080/0a/spacer.png" width="1920" height="1080" playsinline="" preload="metadata" style="background: transparent url('/images/2023/02/media-thumbnail-ember74.jpg') 50% 50% / cover no-repeat;"></video>
                <div class="kg-video-overlay">
                    <button class="kg-video-large-play-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <path d="M23.14 10.608 2.253.164A1.559 1.559 0 0 0 0 1.557v20.887a1.558 1.558 0 0 0 2.253 1.392L23.14 13.393a1.557 1.557 0 0 0 0-2.785Z"></path>
                        </svg>
                    </button>
                </div>
                <div class="kg-video-player-container">
                    <div class="kg-video-player">
                        <button class="kg-video-play-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <path d="M23.14 10.608 2.253.164A1.559 1.559 0 0 0 0 1.557v20.887a1.558 1.558 0 0 0 2.253 1.392L23.14 13.393a1.557 1.557 0 0 0 0-2.785Z"></path>
                            </svg>
                        </button>
                        <button class="kg-video-pause-icon kg-video-hide">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <rect x="3" y="1" width="7" height="22" rx="1.5" ry="1.5"></rect>
                                <rect x="14" y="1" width="7" height="22" rx="1.5" ry="1.5"></rect>
                            </svg>
                        </button>
                        <span class="kg-video-current-time">0:00</span>
                        <div class="kg-video-time">
                            /<span class="kg-video-duration">1:04</span>
                        </div>
                        <input type="range" class="kg-video-seek-slider" max="100" value="0">
                        <button class="kg-video-playback-rate">1×</button>
                        <button class="kg-video-unmute-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <path d="M15.189 2.021a9.728 9.728 0 0 0-7.924 4.85.249.249 0 0 1-.221.133H5.25a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3h1.794a.249.249 0 0 1 .221.133 9.73 9.73 0 0 0 7.924 4.85h.06a1 1 0 0 0 1-1V3.02a1 1 0 0 0-1.06-.998Z"></path>
                            </svg>
                        </button>
                        <button class="kg-video-mute-icon kg-video-hide">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <path d="M16.177 4.3a.248.248 0 0 0 .073-.176v-1.1a1 1 0 0 0-1.061-1 9.728 9.728 0 0 0-7.924 4.85.249.249 0 0 1-.221.133H5.25a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3h.114a.251.251 0 0 0 .177-.073ZM23.707 1.706A1 1 0 0 0 22.293.292l-22 22a1 1 0 0 0 0 1.414l.009.009a1 1 0 0 0 1.405-.009l6.63-6.631A.251.251 0 0 1 8.515 17a.245.245 0 0 1 .177.075 10.081 10.081 0 0 0 6.5 2.92 1 1 0 0 0 1.061-1V9.266a.247.247 0 0 1 .073-.176Z"></path>
                            </svg>
                        </button>
                        <input type="range" class="kg-video-volume-slider" max="100" value="100">
                    </div>
                </div>
            </div>
            <figcaption><p><span style="white-space: pre-wrap;">Criação do Azure Cognitive Search</span></p></figcaption>
        </figure><h3 id="2-importe-os-dados">2. Importe os dados</h3><p>Para criar um índice de pesquisa, é preciso importar os dados que serão pesquisados. O Azure Cognitive Search permite a importação de dados de diversas fontes, como arquivos CSV, SQL Server, Cosmos DB, entre outros. Para importar os dados, siga os passos abaixo:</p><ul><li>Clique no serviço do Azure Cognitive Search criado anteriormente;</li><li>Na barra de navegação do serviço, clique em "Importar dados";</li><li>Escolha a fonte de dados que deseja importar;</li><li>Siga os passos específicos para a fonte escolhida e importe os dados.</li></ul><p>Veja abaixo uma demonstração de como executar estes passos no portal do Azure:</p><figure class="kg-card kg-video-card kg-width-wide kg-card-hascaption" data-kg-thumbnail="/images/2023/02/media-thumbnail-ember122.jpg" data-kg-custom-thumbnail="">
            <div class="kg-video-container">
                <video src="/content/media/2023/02/importacao-dados.mp4" poster="https://img.spacergif.org/v1/1920x1080/0a/spacer.png" width="1920" height="1080" playsinline="" preload="metadata" style="background: transparent url('/images/2023/02/media-thumbnail-ember122.jpg') 50% 50% / cover no-repeat;"></video>
                <div class="kg-video-overlay">
                    <button class="kg-video-large-play-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <path d="M23.14 10.608 2.253.164A1.559 1.559 0 0 0 0 1.557v20.887a1.558 1.558 0 0 0 2.253 1.392L23.14 13.393a1.557 1.557 0 0 0 0-2.785Z"></path>
                        </svg>
                    </button>
                </div>
                <div class="kg-video-player-container">
                    <div class="kg-video-player">
                        <button class="kg-video-play-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <path d="M23.14 10.608 2.253.164A1.559 1.559 0 0 0 0 1.557v20.887a1.558 1.558 0 0 0 2.253 1.392L23.14 13.393a1.557 1.557 0 0 0 0-2.785Z"></path>
                            </svg>
                        </button>
                        <button class="kg-video-pause-icon kg-video-hide">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <rect x="3" y="1" width="7" height="22" rx="1.5" ry="1.5"></rect>
                                <rect x="14" y="1" width="7" height="22" rx="1.5" ry="1.5"></rect>
                            </svg>
                        </button>
                        <span class="kg-video-current-time">0:00</span>
                        <div class="kg-video-time">
                            /<span class="kg-video-duration">0:59</span>
                        </div>
                        <input type="range" class="kg-video-seek-slider" max="100" value="0">
                        <button class="kg-video-playback-rate">1×</button>
                        <button class="kg-video-unmute-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <path d="M15.189 2.021a9.728 9.728 0 0 0-7.924 4.85.249.249 0 0 1-.221.133H5.25a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3h1.794a.249.249 0 0 1 .221.133 9.73 9.73 0 0 0 7.924 4.85h.06a1 1 0 0 0 1-1V3.02a1 1 0 0 0-1.06-.998Z"></path>
                            </svg>
                        </button>
                        <button class="kg-video-mute-icon kg-video-hide">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <path d="M16.177 4.3a.248.248 0 0 0 .073-.176v-1.1a1 1 0 0 0-1.061-1 9.728 9.728 0 0 0-7.924 4.85.249.249 0 0 1-.221.133H5.25a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3h.114a.251.251 0 0 0 .177-.073ZM23.707 1.706A1 1 0 0 0 22.293.292l-22 22a1 1 0 0 0 0 1.414l.009.009a1 1 0 0 0 1.405-.009l6.63-6.631A.251.251 0 0 1 8.515 17a.245.245 0 0 1 .177.075 10.081 10.081 0 0 0 6.5 2.92 1 1 0 0 0 1.061-1V9.266a.247.247 0 0 1 .073-.176Z"></path>
                            </svg>
                        </button>
                        <input type="range" class="kg-video-volume-slider" max="100" value="100">
                    </div>
                </div>
            </div>
            <figcaption><p><span style="white-space: pre-wrap;">Importação dos dados a partir de um Azure SQL Database</span></p></figcaption>
        </figure><p>No vídeo acima eu importei os dados de uma tabela chamada "TB.AERODROMO" que pertence a um banco de dados de exemplo chamado "BD_ANAC", hospedado através do Azure SQL Database. Entretanto, você também pode importar os dados partindo de diversas outras fontes de dados como mostrado no menu que apareceu no vídeo. Para isso, basta seguir os passos do fluxo de importação de acordo com cada diferente tipo de fonte de dados e, caso você tenha alguma dúvida em algum procedimento específico de alguma fonte de dados, basta buscar informações nas documentações oficiais da Microsoft sobre a importação.</p><h3 id="3-crie-um-%C3%ADndice">3. Crie um índice</h3><p>Após importar os dados, é preciso criar um índice de pesquisa. O índice define os campos e a estrutura dos dados que serão pesquisados. Para criar um índice, siga os passos abaixo:</p><ul><li>Na barra de navegação do serviço, clique em "Índices";</li><li>Clique em "Novo índice";</li><li>Preencha as informações solicitadas, como nome do índice, campos, tipos de dados, entre outros.</li></ul><p>No passo a passo anterior, durante o vídeo, o índice já foi criado e chama-se "azuresql-index".</p><h3 id="4-configure-campos-e-filtros">4. Configure campos e filtros</h3><p>Após criar o índice, é possível configurar os campos e filtros para refinar a pesquisa. Para configurar campos e filtros, siga os passos abaixo:</p><ul><li>Na página de detalhes do índice criado, clique em "Campos";</li><li>Selecione os campos que deseja configurar e clique em "Editar";</li><li>Configure as opções de busca e filtros para cada campo.</li></ul><p>Pronto! Agora você criou um índice de pesquisa usando o Azure Cognitive Search. É possível realizar testes de pesquisa e ajustar as configurações para obter resultados cada vez mais precisos e relevantes para seus usuários.</p>
