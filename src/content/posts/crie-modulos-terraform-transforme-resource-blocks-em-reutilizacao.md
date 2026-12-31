---
title: 'Crie Módulos Terraform: Transforme Resource Blocks em Reutilização'
description: ''
pubDate: '2027-01-08'
slug: crie-modulos-terraform-transforme-resource-blocks-em-reutilizacao
tags:
- Azure
- Terraform
draft: false
accessTier: public
featureImage: https://cloudsquad.blob.core.windows.net/ghost-content/images/2026/12/ai-imagem-que-representa-reutilizacao-de-co-1798749053.png
---

<h2>Como criar módulos Terraform: do resource block à infraestrutura reutilizável</h2>

<p>Se você já consegue criar recursos com Terraform, o próximo passo é organizar esse código em módulos. Um módulo agrupa recursos relacionados e expõe uma interface com variáveis de entrada e outputs. Isso facilita reutilização, padronização e manutenção da infraestrutura.</p>

<p>Neste exemplo, vamos criar um módulo para uma Storage Account no Azure e utilizá-lo a partir da configuração principal do projeto.</p>

<h2>Entenda a estrutura de um módulo</h2>

<p>Todo diretório com arquivos Terraform pode funcionar como um módulo. O diretório em que você executa os comandos é o módulo raiz. Os módulos chamados por ele são módulos filhos.</p>

<ul>
<li>main.tf: recursos e lógica do módulo.</li>
<li>variables.tf: entradas, tipos, valores padrão e validações.</li>
<li>outputs.tf: informações que o módulo disponibiliza para quem o utiliza.</li>
<li>versions.tf: requisitos de versão do Terraform e dos providers.</li>
</ul>

<p>Esses nomes são uma convenção de organização. O Terraform carrega os arquivos .tf do diretório como uma única configuração.</p>

<pre><code>terraform/
├── main.tf
├── outputs.tf
├── terraform.tfvars
└── modules/
    └── storage-account/
        ├── main.tf
        ├── variables.tf
        ├── outputs.tf
        └── versions.tf</code></pre>

<h2>Declare os requisitos do módulo</h2>

<p>No arquivo modules/storage-account/versions.tf, declare os providers utilizados. A configuração de autenticação fica no módulo raiz, não dentro do módulo reutilizável.</p>

<pre><code>terraform {
  required_version = "&gt;= 1.5.0, &lt; 2.0.0"

  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "&gt;= 4.0, &lt; 5.0"
    }
  }
}</code></pre>

<h2>Defina as entradas do módulo</h2>

<p>Em modules/storage-account/variables.tf, exponha apenas os parâmetros necessários. Tipos e validações ajudam a identificar erros antes de enviar uma solicitação ao Azure.</p>

<pre><code>variable "name" {
  description = "Nome globalmente único da Storage Account."
  type        = string

  validation {
    condition     = can(regex("^[a-z0-9]{3,24}$", var.name))
    error_message = "Use entre 3 e 24 caracteres: letras minúsculas e números."
  }
}

variable "resource_group_name" {
  description = "Nome do Resource Group existente."
  type        = string
}

variable "location" {
  description = "Região do Azure."
  type        = string
}

variable "tags" {
  description = "Tags aplicadas aos recursos."
  type        = map(string)
  default     = {}
}</code></pre>

<p>A validação verifica o formato do nome, mas não garante sua disponibilidade. Nomes de Storage Accounts precisam ser únicos em todo o Azure.</p>

<h2>Crie os recursos dentro do módulo</h2>

<p>Em modules/storage-account/main.tf, substitua valores específicos do ambiente por referências às variáveis.</p>

<pre><code>resource "azurerm_storage_account" "this" {
  name                     = var.name
  resource_group_name      = var.resource_group_name
  location                 = var.location
  account_tier             = "Standard"
  account_replication_type = "LRS"

  min_tls_version                 = "TLS1_2"
  https_traffic_only_enabled      = true
  allow_nested_items_to_be_public = false

  tags = var.tags
}</code></pre>

<p>Este módulo fixa o tier Standard e a replicação LRS. Isso mantém a interface pequena e estabelece um padrão. Transforme essas opções em variáveis somente quando houver necessidade real de variação.</p>

<p>Bloquear o acesso público anônimo a containers não desabilita o endpoint público da Storage Account. Para restringir a conectividade, avalie regras de rede, Private Endpoints e requisitos de DNS.</p>

<h2>Exponha os resultados com outputs</h2>

<p>Em modules/storage-account/outputs.tf, disponibilize os atributos que outras partes da infraestrutura precisam consumir.</p>

<pre><code>output "id" {
  description = "ID da Storage Account."
  value       = azurerm_storage_account.this.id
}

output "name" {
  description = "Nome da Storage Account."
  value       = azurerm_storage_account.this.name
}</code></pre>

<p>Quem utiliza o módulo acessa esses valores por module.storage.id e module.storage.name, sem depender diretamente dos recursos internos.</p>

<h2>Consuma o módulo na configuração principal</h2>

<p>No main.tf do módulo raiz, configure o provider, crie o Resource Group e faça a chamada ao módulo.</p>

<pre><code>terraform {
  required_version = "&gt;= 1.5.0, &lt; 2.0.0"

  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~&gt; 4.0"
    }
  }
}

variable "subscription_id" {
  description = "ID da subscription do Azure."
  type        = string
}

variable "storage_name" {
  description = "Nome globalmente único da Storage Account."
  type        = string
}

provider "azurerm" {
  features {}

  subscription_id = var.subscription_id
}

resource "azurerm_resource_group" "this" {
  name     = "rg-cloudsquad-dev"
  location = "brazilsouth"
}

module "storage" {
  source = "./modules/storage-account"

  name                = var.storage_name
  resource_group_name = azurerm_resource_group.this.name
  location            = azurerm_resource_group.this.location

  tags = {
    environment = "dev"
    managed_by  = "terraform"
  }
}</code></pre>

<p>As referências ao Resource Group criam uma dependência implícita. Neste caso, não é necessário adicionar depends_on ao módulo.</p>

<p>No terraform.tfvars, informe os valores do seu ambiente:</p>

<pre><code>subscription_id = "00000000-0000-0000-0000-000000000000"
storage_name    = "stcloudsquaddev12345"</code></pre>

<p>Substitua os valores de exemplo. Não armazene credenciais em arquivos versionados; em pipelines, prefira autenticação federada com OIDC ou uma identidade gerenciada, conforme o ambiente.</p>

<p>Para apresentar o resultado na saída da configuração principal, adicione ao outputs.tf da raiz:</p>

<pre><code>output "storage_account_id" {
  description = "ID da Storage Account criada pelo módulo."
  value       = module.storage.id
}</code></pre>

<h2>Valide antes de aplicar</h2>

<p>Para execução local, autentique-se no Azure e rode os comandos no diretório raiz:</p>

<pre><code>az login
az account set --subscription "ID-DA-SUBSCRIPTION"

terraform init
terraform fmt -recursive
terraform validate
terraform plan -out=tfplan
terraform apply tfplan</code></pre>

<ul>
<li>init: inicializa o projeto e instala os providers necessários.</li>
<li>fmt: padroniza a formatação dos arquivos.</li>
<li>validate: verifica a consistência da configuração.</li>
<li>plan: mostra as alterações propostas para revisão.</li>
<li>apply: executa o plano aprovado.</li>
</ul>

<p>O validate não verifica disponibilidade de nomes, permissões ou todas as restrições do Azure. Revise o plano antes da aplicação. Arquivos de plano também podem conter dados sensíveis e devem ser protegidos.</p>

<h2>Ao refatorar recursos existentes, preserve o state</h2>

<p>Mover um resource block da raiz para um módulo altera seu endereço no state. Sem informar essa mudança, o Terraform pode propor destruir o recurso antigo e criar outro.</p>

<p>Se o endereço original era azurerm_storage_account.this, adicione este bloco na configuração raiz:</p>

<pre><code>moved {
  from = azurerm_storage_account.this
  to   = module.storage.azurerm_storage_account.this
}</code></pre>

<p>Remova o resource block antigo, mantenha os argumentos equivalentes no módulo e confira o plan. O bloco moved registra a mudança de endereço, mas alterações nos argumentos ainda podem causar atualização ou substituição do recurso.</p>

<h2>Boas práticas para evoluir seus módulos</h2>

<ul>
<li>Organize módulos por responsabilidade, evitando um único módulo que gerencie toda a infraestrutura.</li>
<li>Descreva entradas e outputs e inclua exemplos de uso em um README.</li>
<li>Mantenha a configuração dos providers no módulo raiz.</li>
<li>Evite criar uma variável para cada argumento do provider sem necessidade.</li>
<li>Versione módulos compartilhados e fixe a versão consumida; para módulos locais, o código acompanha o repositório.</li>
<li>Versione o .terraform.lock.hcl da configuração raiz para registrar as versões selecionadas dos providers.</li>
<li>Use backend remoto com controle de acesso e locking para trabalhar em equipe.</li>
<li>Execute fmt, validate e plan no pipeline antes de liberar alterações.</li>
</ul>

<p>Um bom módulo não é apenas um resource block movido para outra pasta. Ele define uma interface clara, estabelece padrões e permite reutilizar infraestrutura sem duplicar sua implementação.</p>
