---
title: "Terraform versus OpenTofu"
description: "Desde o momento em que a Hashicorp anunciou a mudança de licenciamento do Terraform, sua atual solução de infraestrutura como código, uma grande comoção ocorreu na comunidade open-source. Entenda neste artigo quais..."
pubDate: 2023-11-13
updatedDate: 2023-11-13
slug: "terraform-vs-opentofu"
featureImage: "https://images.unsplash.com/photo-1575281923032-f40d94ef6160?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTc3M3wwfDF8c2VhcmNofDE0fHxjb25zdHJ1Y3Rpb24lMjBzaXRlfGVufDB8fHx8MTY3MzIzMDEyMA&ixlib=rb-4.0.3&q=80&w=2000"
tags:
  - "Terraform"
  - "OpenTofu"
  - "Automation"
  - "IaC"
draft: false
---

<p>Desde o momento em que a Hashicorp anunciou a mudança de licenciamento do Terraform, sua atual solução de infraestrutura como código, uma grande comoção ocorreu na comunidade open-source. Entenda neste artigo quais são as principais diferenças entre OpenTofu e Terraform e os impactos que isso causarão para o seu dia-a-dia.</p><h1 id="introdu%C3%A7%C3%A3o">Introdução</h1><p>Antes de começarmos a falar sobre as diferenças é importante entender um pouco mais do contexto. Há pouco mais de 3 meses, a Hashicorp tomou uma decisão que, para leigos no assunto pode parecer pouca coisa, mas para quem já tem alguma experiência, conhece bem. O Terraform era licenciado através da licença Mozilla Public License (v2.0), também conhecida como MPL, e nestes últimos 9 anos, o terraform foi responsável por criar uma forte comunidade formada por usuários, empresas, contribuidores, clientes além de um ecossistema gigantesco incluindo módulos, providers, plugins, bibliotecas e extensões.</p><p>Quando houve a mudança para Business Source License (v1.1), isso mudou drasticamente, já que este licenciamento <strong>não é open-source</strong>. Isso ocorreu sem aviso prévio ou qualquer solicitação de opinião da comunidade. O que torna um alvo de discussão é entender: será que estou infringindo alguma regra de competitividade com a hashicorp? Será que devo pagar para manter-me regularizado? Pois bem, este ambiente de incertezas foi o suficiente para que a comunidade começasse a se mover e identificar uma maneira de resolver este problema. E é daí que surge o OpenTofu.</p><h1 id="principais-similaridades">Principais similaridades</h1><p>Podemos dizer que o OpenTofu é exatamente igual ao terraform nas versões 1.5.x. Com isso podemos ter segurança de que as seguintes características são muito similares entre as plataformas: </p><ul><li><strong>Linguagem declarativa</strong>: Isso significa que ambas ferramentas utilizam uma linguagem que <strong>descreve </strong>a infraestrutura desejada. Desta forma é possível manter uma sintaxe mais intuitiva.</li><li><strong>Suporte a Cloud Providers</strong>: Por ser uma fork do terraform, o OpenTofu mantém suporte para uma ampla variadade de cloud providers como AWS, Azure, Google Cloud, entre outros, desta forma não há necessidade de refatorar o que já foi construído.</li><li><strong>Módulos e Reutilização de código</strong>: ambas ferramentas incentivam a criação de módulos reutilizáveis, o que facilita muito a organização e compartilhamento de códigos entre projetos</li><li><strong>Comunidade ativa</strong>: Neste momento em que escrevo este post, há mais de <strong>33K </strong>commits no OpenTofu, o que demonstra haver uma comunidade tão ativa quanto à do terraform.</li></ul><h1 id="principais-diferen%C3%A7as">Principais diferenças</h1><p>Por outro lado, devemos nos atentar a algumas diferenças que fogem do escopo técnico, mas que mudarão a forma como vemos ambas ferramentas: </p><ul><li><strong>Licença</strong>: A mudança de licença do Terraform para a Licença de Business Source License – BUSL – causou preocupações na comunidade. O OpenTofu adota uma licença verdadeiramente de código aberto, o que oferece mais segurança e previsibilidade aos usuários.</li><li><strong>Governança</strong>: O OpenTofu está sob a guarda da Linux Foundation, seguindo um modelo de governança comunitária e neutra. Isso garante que o projeto não esteja sujeito às decisões de uma única empresa, tornando-o mais confiável para a comunidade.</li><li><strong>Potencial de Evolução</strong>: Com sua estrutura modular e licença aberta, o OpenTofu tem o potencial de evoluir em uma direção que atenda às necessidades da comunidade de forma mais ampla. Isso inclui a adição de recursos, melhorias na segurança e expansão do ecossistema de plugins e módulos.</li></ul><p>Falando em potencial de evolução, é importante ter em conta que o OpenTofu é promissor, principalmente devido à sua base de código aberto e à governança comunitária. Aqui seguir destaco algumas áreas onde particularmente vejo potencial para o OpenTofu se expandir.</p><div class="kg-card kg-signup-card kg-width-wide " data-lexical-signup-form="" style="background-color: #F0F0F0; display: none;">
            
            <div class="kg-signup-card-content">
                
                <div class="kg-signup-card-text ">
                    <h2 class="kg-signup-card-heading" style="color: #000000;"><span style="white-space: pre-wrap;">Inscreva-se à CloudSquad</span></h2>
                    <p class="kg-signup-card-subheading" style="color: #000000;"><span style="white-space: pre-wrap;">Do zero à nuvem</span></p>
                    
        <form class="kg-signup-card-form" data-members-form="signup">
            
            <div class="kg-signup-card-fields">
                <input class="kg-signup-card-input" id="email" data-members-email="" type="email" required="true" placeholder="Your email">
                <button class="kg-signup-card-button kg-style-accent" style="color: #FFFFFF;" type="submit">
                    <span class="kg-signup-card-button-default">Subscribe</span>
                    <span class="kg-signup-card-button-loading"><svg xmlns="http://www.w3.org/2000/svg" height="24" width="24" viewBox="0 0 24 24">
        <g stroke-linecap="round" stroke-width="2" fill="currentColor" stroke="none" stroke-linejoin="round" class="nc-icon-wrapper">
            <g class="nc-loop-dots-4-24-icon-o">
                <circle cx="4" cy="12" r="3"></circle>
                <circle cx="12" cy="12" r="3"></circle>
                <circle cx="20" cy="12" r="3"></circle>
            </g>
            <style data-cap="butt">
                .nc-loop-dots-4-24-icon-o{--animation-duration:0.8s}
                .nc-loop-dots-4-24-icon-o *{opacity:.4;transform:scale(.75);animation:nc-loop-dots-4-anim var(--animation-duration) infinite}
                .nc-loop-dots-4-24-icon-o :nth-child(1){transform-origin:4px 12px;animation-delay:-.3s;animation-delay:calc(var(--animation-duration)/-2.666)}
                .nc-loop-dots-4-24-icon-o :nth-child(2){transform-origin:12px 12px;animation-delay:-.15s;animation-delay:calc(var(--animation-duration)/-5.333)}
                .nc-loop-dots-4-24-icon-o :nth-child(3){transform-origin:20px 12px}
                @keyframes nc-loop-dots-4-anim{0%,100%{opacity:.4;transform:scale(.75)}50%{opacity:1;transform:scale(1)}}
            </style>
        </g>
    </svg></span>
                </button>
            </div>
            <div class="kg-signup-card-success" style="color: #000000;">
                Email sent! Check your inbox to complete your signup.
            </div>
            <div class="kg-signup-card-error" style="color: #000000;" data-members-error=""></div>
        </form>
        
                    <p class="kg-signup-card-disclaimer" style="color: #000000;"><span style="white-space: pre-wrap;">Junte-se à nossa comunidade 😄</span></p>
                </div>
            </div>
        </div><h1 id="potencial-de-evolu%C3%A7%C3%A3o">Potencial de evolução</h1><p>Com as evoluções crescentes que temos visto com o OpenTofu, não é de se esperar que algumas destas evoluções passem a ocorrer atuais soluções integradas ao terraform.</p><ul><li><strong>Expansão de Provedores</strong>:&nbsp;O OpenTofu pode continuar a adicionar suporte para uma ampla gama de provedores de nuvem, garantindo que os usuários possam gerenciar recursos em diferentes ambientes.</li><li> <strong>Integrações e Ecossistema</strong>: A comunidade do OpenTofu pode desenvolver um ecossistema rico de módulos, plugins e integrações que aprimorem ainda mais a capacidade da ferramenta.</li><li><strong>Segurança e Confiabilidade</strong>: A governança comunitária do OpenTofu pode focar na melhoria da segurança e na garantia da confiabilidade da ferramenta, mantendo-a atualizada com as melhores práticas de segurança.</li><li><strong>Documentação e Educação</strong>: A comunidade pode investir na criação de documentação detalhada e recursos educacionais para tornar o OpenTofu acessível a um público mais amplo.</li></ul><h1 id="conclus%C3%A3o">Conclusão</h1><p>Enquanto o Terraform enfrentou desafios com a mudança de licença, o OpenTofu surge como uma alternativa promissora, comprometida com a verdadeira filosofia de código aberto e governança comunitária. O futuro do OpenTofu parece brilhante, com espaço para crescimento e evolução contínua para atender às necessidades da comunidade de IaC. Somente o tempo nos dirá as cenas dos próximos capítulos. </p><p>Qual a sua opinião sobre este tema? Deixe nos comentários!</p>
