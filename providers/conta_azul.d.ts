import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Accept a reviewed capture and create its proposed financial event. Already accepted captures do not return a new financial event. */
    "conta_azul.accept_capture": {
      input: {
        /**
         * The resource ID.
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** Capture ID. */
        id?: string;
        /** Capture status. */
        status?: string;
        /** Created financial event, when present. */
        evento_financeiro?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Activate up to ten people. */
    "conta_azul.activate_people": {
      input: {
        /**
         * Person IDs.
         * @minItems 1
         * @maxItems 10
         */
        uuids: Array<string>;
      };
      output: Array<Record<string, unknown>>;
    };
    /** Cancel charge in Conta Azul. */
    "conta_azul.cancel_charge": {
      input: {
        /** ID. */
        id: string;
      };
      output: {
        /** Whether the operation succeeded. */
        success: boolean;
      };
    };
    /** Create charge in Conta Azul. */
    "conta_azul.create_charge": {
      input: {
        /** Charge attributes. */
        atributos?: {
          /** Early payment discount. */
          desconto_antecipado?: {
            /** Days before the due date to apply the discount. */
            dias_antes_vencer?: number;
            /** Discount percentage; omit valor when provided. */
            percentual?: number;
            /** Amount. */
            valor?: number;
          };
        };
        /** Bank account ID; use a COBRANCAS_CONTA_AZUL account or a charge-enabled Conta Azul CONTA_CORRENTE account. */
        conta_bancaria: string;
        /** Due date. */
        data_vencimento: string;
        /** Invoice description; must not be whitespace-only. */
        descricao_fatura: string;
        /** Installment ID. */
        id_parcela: string;
        /**
         * Maximum installments (1 to 12), only for LINK_PAGAMENTO.
         * @minimum 1
         * @maximum 12
         */
        maximo_parcelas?: number;
        /** Type. */
        tipo: "BOLETO" | "LINK_PAGAMENTO" | "PIX_COBRANCA";
      };
      output: {
        /** ID. */
        id?: string;
        /** Status. */
        status?: "AGUARDANDO_CONFIRMACAO" | "EM_CANCELAMENTO" | "REGISTRADO" | "QUITADO" | "CANCELADO" | "INVALIDO" | "EXPIRADO" | "FALHA_EMISSAO" | "FALHA_CANCELAR" | "REMESSA_GERADO" | "REMESSA_PENDENTE" | "PAGO" | "EXTORNADO";
        /** URL. */
        url?: string;
        [key: string]: unknown;
      };
    };
    /** Create contract in Conta Azul. */
    "conta_azul.create_contract": {
      input: {
        /** Amount breakdown. */
        composicao_de_valor?: {
          /** Discount. */
          desconto?: {
            /** Type. */
            tipo: "PORCENTAGEM" | "VALOR";
            /**
             * Amount.
             * @minimum 0
             */
            valor: number;
          };
          /**
           * Freight amount.
           * @minimum 0
           */
          frete?: number;
        };
        /** Payment terms. */
        condicao_pagamento: {
          /**
           * Day of month when payment is due.
           * @minimum 1
           * @maximum 31
           */
          dia_vencimento: number;
          /** Financial account ID. */
          id_conta_financeira?: string;
          /** First due date in YYYY-MM-DD format. */
          primeira_data_vencimento: string;
          /** Payment type. */
          tipo_pagamento: "BOLETO_BANCARIO" | "CARTAO_CREDITO" | "CARTAO_DEBITO" | "CARTEIRA_DIGITAL" | "CASHBACK" | "CHEQUE" | "CREDITO_LOJA" | "CREDITO_VIRTUAL" | "DEPOSITO_BANCARIO" | "DINHEIRO" | "OUTRO" | "DEBITO_AUTOMATICO" | "CARTAO_CREDITO_VIA_LINK" | "PIX_PAGAMENTO_INSTANTANEO" | "PIX_COBRANCA" | "PROGRAMA_FIDELIDADE" | "SEM_PAGAMENTO" | "TRANSFERENCIA_BANCARIA" | "VALE_ALIMENTACAO" | "VALE_COMBUSTIVEL" | "VALE_PRESENTE" | "VALE_REFEICAO";
        };
        /** Category ID. */
        id_categoria?: string;
        /** Cost center ID. */
        id_centro_custo?: string;
        /** Customer ID. */
        id_cliente: string;
        /** Salesperson ID. */
        id_vendedor?: string;
        /**
         * Items.
         * @minItems 1
         */
        itens: Array<{
          /**
           * Description.
           * @maxLength 500
           */
          descricao?: string;
          /** ID. */
          id: string;
          /**
           * Quantity.
           * @minimum 0
           */
          quantidade: number;
          /**
           * Amount.
           * @minimum 0
           */
          valor: number;
          /** Cost amount. */
          valor_custo?: number;
        }>;
        /** Notes. */
        observacoes?: string;
        /** Payment and tax invoice notes. */
        observacoes_pagamento?: string;
        /** Contract terms. */
        termos: {
          /** Range end date. */
          data_fim: string;
          /** Range start date. */
          data_inicio: string;
          /**
           * Day of month to issue the sale.
           * @minimum 1
           * @maximum 31
           */
          dia_emissao_venda: number;
          /**
           * Number of periods between charges.
           * @minimum 1
           * @maximum 60
           */
          intervalo_frequencia: number;
          /**
           * Number.
           * @minimum 1
           */
          numero: number;
          /** Contract expiration type. */
          tipo_expiracao: "DATA" | "NUNCA";
          /** Billing frequency. */
          tipo_frequencia: "MENSAL" | "ANUAL";
        };
      };
      output: {
        /** ID. */
        id?: string;
        /** Legacy ID. */
        id_legado?: number;
        /** Sale ID. */
        id_venda?: string;
        [key: string]: unknown;
      };
    };
    /** Create cost center in Conta Azul. */
    "conta_azul.create_cost_center": {
      input: {
        /** Code. */
        codigo?: string;
        /** Name. */
        nome: string;
      };
      output: {
        /** Whether the resource is active. */
        ativo?: boolean;
        /** Code. */
        codigo?: string;
        /** ID. */
        id?: string;
        /** Name. */
        nome?: string;
        /** Current resource version for optimistic concurrency. */
        versao?: number;
        [key: string]: unknown;
      };
    };
    /** Create payable in Conta Azul. */
    "conta_azul.create_payable": {
      input: {
        /** Payment terms. */
        condicao_pagamento: {
          /** Installments. */
          parcelas: Array<{
            /** Financial account ID. */
            conta_financeira: string;
            /** Due date. */
            data_vencimento: string;
            /** Description. */
            descricao: string;
            /** Installment amount breakdown. */
            detalhe_valor: {
              /**
               * Discount.
               * @minimum 0
               */
              desconto?: number;
              /**
               * Interest.
               * @minimum 0
               */
              juros?: number;
              /**
               * Penalty.
               * @minimum 0
               */
              multa?: number;
              /**
               * Fee.
               * @minimum 0
               */
              taxa?: number;
              /**
               * Gross amount.
               * @minimum 0
               */
              valor_bruto: number;
            };
            /** Payment method. */
            metodo_pagamento?: "BOLETO_BANCARIO" | "CARTAO_CREDITO" | "CARTAO_DEBITO" | "DINHEIRO" | "CHEQUE" | "TRANSFERENCIA_BANCARIA" | "OUTRO" | "CARTEIRA_DIGITAL" | "CASHBACK" | "CREDITO_LOJA" | "CREDITO_VIRTUAL" | "DEPOSITO_BANCARIO" | "PIX_PAGAMENTO_INSTANTANEO" | "PROGRAMA_FIDELIDADE" | "SEM_PAGAMENTO" | "VALE_ALIMENTACAO" | "VALE_COMBUSTIVEL" | "VALE_PRESENTE" | "VALE_REFEICAO" | "PIX_COBRANCA" | "DEBITO_AUTOMATICO" | "CARTAO_CREDITO_VIA_LINK";
            /** Note. */
            nota?: string;
          }>;
        };
        /** Financial account ID. */
        conta_financeira: string;
        /** Accounting date. */
        data_competencia: string;
        /** Description. */
        descricao: string;
        /** Supplier ID. */
        id_fornecedor: string;
        /** Notes. */
        observacao?: string;
        /** Category allocations. */
        rateio: Array<{
          /** Category ID. */
          id_categoria: string;
          /** Cost center allocations. */
          rateio_centro_custo?: Array<{
            /** Cost center ID. */
            id_centro_custo?: string;
            /**
             * Amount.
             * @minimum 0
             */
            valor?: number;
          }>;
          /**
           * Amount.
           * @minimum 0
           */
          valor: number;
        }>;
        /** External reference. */
        referencia_externa?: string;
        /**
         * Amount.
         * @minimum 0
         */
        valor: number;
      };
      output: {
        /** Whether scheduled. */
        agendado?: boolean;
        /** Payment terms. */
        condicao_pagamento?: Record<string, unknown>;
        /** Accounting date. */
        data_competencia?: string;
        /** Description. */
        descricao?: string;
        /** ID. */
        id?: string;
        /** Customer ID. */
        id_cliente?: string;
        /** Supplier ID. */
        id_fornecedor?: string;
        /** Recurrence ID. */
        id_recorrencia?: string;
        /** Recurrence index. */
        indice_recorrencia?: number;
        /** Notes. */
        observacao?: string;
        /** Category allocations. */
        rateio?: Array<Record<string, unknown>>;
        /** Reference. */
        referencia?: Record<string, unknown>;
        /** External reference. */
        referencia_externa?: string;
        /** Type. */
        tipo?: "RECEITA" | "DESPESA";
        /** Amount. */
        valor?: number;
        /** Current resource version for optimistic concurrency. */
        versao?: number;
        [key: string]: unknown;
      };
    };
    /** Create a customer, supplier, or carrier. */
    "conta_azul.create_person": {
      input: {
        /** Whether the person is a public agency. */
        agencia_publica?: boolean;
        /** Whether the person is active. */
        ativo?: boolean;
        /** Brazilian company tax identifier (CNPJ). */
        cnpj?: string;
        /**
         * Person code.
         * @maxLength 20
         */
        codigo?: string;
        /** Billing contact details. */
        contato_cobranca_faturamento?: {
          /** Billing email addresses. */
          emails?: Array<string>;
          /** WhatsApp phone number. */
          whatsapp?: string;
        };
        /** Brazilian individual tax identifier (CPF). */
        cpf?: string;
        /** Birth date in YYYY-MM-DD format. */
        data_nascimento?: string;
        /**
         * Email addresses separated by commas.
         * @maxLength 100
         */
        email?: string;
        /**
         * Person name.
         * @maxLength 200
         */
        nome: string;
        /**
         * Trading name.
         * @maxLength 200
         */
        nome_fantasia?: string;
        /**
         * Notes.
         * @maxLength 2000
         */
        observacao?: string;
        /** Whether the person uses the Simples Nacional tax regime. */
        optante_simples?: boolean;
        /**
         * Brazilian identity document or foreign identifier.
         * @maxLength 50
         */
        rg?: string;
        /** Mobile phone. */
        telefone_celular?: string;
        /** Business phone. */
        telefone_comercial?: string;
        /** Natural person, legal entity, or foreign person. */
        tipo_pessoa: "Física" | "Jurídica" | "Estrangeira";
        /** Addresses. */
        enderecos?: Array<{
          /**
           * Neighborhood.
           * @maxLength 100
           */
          bairro?: string;
          /** Postal code. */
          cep?: string;
          /** City. */
          cidade?: string;
          /**
           * Additional address details.
           * @maxLength 200
           */
          complemento?: string;
          /** State. */
          estado?: string;
          /**
           * Street.
           * @maxLength 100
           */
          logradouro?: string;
          /**
           * Street number.
           * @maxLength 10
           */
          numero?: string;
          /** Country; use Brasil for a Brazilian natural person or legal entity. */
          pais?: string;
        }>;
        /** Tax registrations. */
        inscricoes?: Array<{
          /** State tax registration status. */
          indicador_inscricao_estadual?: "NAO CONTRIBUINTE" | "CONTRIBUINTE" | "ISENTO";
          /**
           * State tax registration.
           * @maxLength 20
           */
          inscricao_estadual?: string;
          /**
           * Municipal tax registration.
           * @maxLength 20
           */
          inscricao_municipal?: string;
          /**
           * SUFRAMA registration.
           * @minLength 8
           * @maxLength 9
           */
          inscricao_suframa?: string;
        }>;
        /** Additional contacts. */
        outros_contatos?: Array<{
          /**
           * Job title.
           * @maxLength 40
           */
          cargo?: string;
          /**
           * Contact email.
           * @maxLength 100
           */
          email?: string;
          /**
           * Contact name.
           * @maxLength 40
           */
          nome: string;
          /** Mobile phone. */
          telefone_celular?: string;
          /** Business phone. */
          telefone_comercial?: string;
        }>;
        /** Person profiles. */
        perfis?: Array<{
          /** Customer, supplier, or carrier profile. */
          tipo_perfil: "Cliente" | "Fornecedor" | "Transportadora";
        }>;
      };
      output: {
        /** Person ID. */
        id?: string;
        /** Person name. */
        nome?: string;
        /** Person type. */
        tipo_pessoa?: string;
        /** Whether the person is active. */
        ativo?: boolean;
        /** Tax or identity document. */
        documento?: string;
        /** Email addresses. */
        email?: string;
        /** Person code. */
        codigo?: string;
        /** Trading name. */
        nome_fantasia?: string;
        /** Company name. */
        nome_empresa?: string;
        /** Individual tax identifier. */
        cpf?: string;
        /** Company tax identifier. */
        cnpj?: string;
        /** Mobile phone. */
        telefone_celular?: string;
        /** Business phone. */
        telefone_comercial?: string;
        /** Person profiles. */
        perfis?: Array<Record<string, unknown>>;
        /** Addresses. */
        enderecos?: Array<Record<string, unknown>>;
        /** Tax registrations. */
        inscricoes?: Array<Record<string, unknown>>;
        /** Billing contact details. */
        contato_cobranca_faturamento?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Create product in Conta Azul. */
    "conta_azul.create_product": {
      input: {
        /** Whether the resource is active. */
        ativo?: boolean;
        /** Category. */
        categoria?: {
          /** ID. */
          id: number;
        };
        /** EAN barcode. */
        codigo_ean?: string;
        /**
         * SKU code.
         * @maxLength 20
         */
        codigo_sku?: string;
        /** Unit conversions. */
        conversoes_unidade_medida?: Array<{
          /** Conversion factor. */
          fator: number;
          /** Supplier ID. */
          id_fornecedor?: Array<string>;
          /** Unit of measure. */
          unidade_medida: {
            /** ID. */
            id: number;
          };
        }>;
        /**
         * Description.
         * @maxLength 400
         */
        descricao?: string;
        /** Product kit details. */
        detalhe_kit?: {
          /** Items. */
          itens: Array<{
            /** Product ID. */
            id_produto: string;
            /** Quantity. */
            quantidade: number;
            /** Total amount. */
            valor_total: number;
            /** Unit price. */
            valor_unitario: number;
          }>;
          /** Sale price. */
          valor_venda: number;
        };
        /** E-commerce details. */
        ecommerce?: {
          /** E-commerce category. */
          categoria_ecommerce?: {
            /** ID. */
            id: string;
          };
          /** Condition. */
          condicao?: "NOVO" | "USADO";
          /** Additional description. */
          descricao_adicional?: string;
          /** SEO description. */
          descricao_seo?: string;
          /** Whether e-commerce integration is active. */
          integracao_ativa?: boolean;
          /** Brand. */
          marca?: {
            /** ID. */
            id: string;
          };
          /** SEO title. */
          titulo_seo?: string;
          /** SEO URL. */
          url_seo?: string;
        };
        /** Stock details. */
        estoque?: {
          /** Average cost. */
          custo_medio?: number;
          /** Available stock. */
          estoque_disponivel?: number;
          /** Maximum stock. */
          estoque_maximo?: number;
          /** Minimum stock. */
          estoque_minimo?: number;
          /** Sale price. */
          valor_venda?: number;
        };
        /** Tax details. */
        fiscal?: {
          /** CEST tax classification. */
          cest?: {
            /** ID. */
            id: number;
          };
          /** NCM tax classification. */
          ncm?: {
            /** ID. */
            id: number;
          };
          /** Origin. */
          origem?: "NACIONAL" | "ESTRANGEIRA_IMPORTACAO_DIRETA" | "ESTRANGEIRA_ADQUIRIDA_INTERNAMENTE" | "NACIONAL_IMPORTACAO_SUPERIOR_40" | "NACIONAL_PRODUCAO_CONFORMIDADE" | "NACIONAL_IMPORTACAO_INFERIOR_40" | "ESTRANGEIRA_IMPORTACAO_DIRETA_CAMEX" | "ESTRANGEIRA_ADQUIRIDA_INTERNAMENTE_CAMEX" | "NACIONAL_MERCDORIA_BEM_IMPORTACAO_SUPERIOR_70";
          /** Product type. */
          tipo_produto?: "MERCADORIA_PARA_REVENDA" | "MATERIA_PRIMA" | "EMBALAGEM" | "PRODUTO_EM_PROCESSO" | "PRODUTO_ACABADO" | "SUBPRODUTO" | "PRODUTO_INTERMEDIARIO" | "MATERIAL_DE_USO_E_CONSUMO" | "ATIVO_IMOBILIZADO" | "SERVICOS" | "OUTROS_INSUMOS" | "OUTRAS";
          /** Unit of measure. */
          unidade_medida?: {
            /** ID. */
            id: number;
          };
        };
        /** Product format. */
        formato?: "SIMPLES" | "VARIACAO";
        /** Cost center ID. */
        id_centro_custo?: string;
        /**
         * Name.
         * @maxLength 100
         */
        nome: string;
        /** Weight and dimensions. */
        pesos_dimensoes?: {
          /** Height in centimeters. */
          altura?: number;
          /** Width in centimeters. */
          largura?: number;
          /** Gross weight in kilograms. */
          peso_bruto?: number;
          /** Net weight in kilograms. */
          peso_liquido?: number;
          /** Depth in centimeters. */
          profundidade?: number;
          /** Number of packages. */
          volumes?: number;
        };
        /** Status. */
        status?: "ATIVO" | "INATIVO";
        /** Unit of measure. */
        unidade_medida?: {
          /** ID. */
          id: number;
        };
        /** Product variations. */
        variacao?: {
          /** Products. */
          produtos: Array<{
            /** EAN barcode. */
            codigo_ean: string;
            /**
             * SKU code.
             * @maxLength 20
             */
            codigo_sku: string;
            /** Name. */
            nome: string;
            /** Options. */
            opcoes: Array<{
              /** ID. */
              id: string;
            }>;
            /** Balance. */
            saldo: number;
            /** Sale price. */
            valor_venda: number;
          }>;
          /** Types. */
          tipos: Array<{
            /** Description. */
            descricao: string;
            /** Options. */
            opcoes: Array<{
              /** Description. */
              descricao: string;
              /** ID. */
              id: string;
            }>;
          }>;
        };
      };
      output: {
        /** Whether the resource is active. */
        ativo?: boolean;
        /** Category. */
        categoria?: Record<string, unknown>;
        /** EAN barcode. */
        codigo_ean?: string;
        /** SKU code. */
        codigo_sku?: string;
        /** Unit conversions. */
        conversao_unidade_medida?: Array<Record<string, unknown>>;
        /** Description. */
        descricao?: string;
        /** Product kit details. */
        detalhe_kit?: Record<string, unknown>;
        /** E-commerce details. */
        ecommerce?: Record<string, unknown>;
        /** Stock details. */
        estoque?: Record<string, unknown>;
        /** Tax details. */
        fiscal?: Record<string, unknown>;
        /** Product format. */
        formato?: "SIMPLES" | "VARIACAO";
        /** ID. */
        id?: string;
        /** Cost center ID. */
        id_centro_custo?: string;
        /** Legacy ID. */
        id_legado?: number;
        /** Product images. */
        imagens?: Array<Record<string, unknown>>;
        /** Name. */
        nome?: string;
        /** Weight and dimensions. */
        pesos_dimensoes?: Record<string, unknown>;
        /** Status. */
        status?: "ATIVO" | "INATIVO";
        /** Last update. */
        ultima_atualizacao?: string;
        /** Unit of measure. */
        unidade_medida?: Record<string, unknown>;
        /** Product variations. */
        variacao?: Record<string, unknown>;
        /** Current resource version for optimistic concurrency. */
        versao?: number;
        [key: string]: unknown;
      };
    };
    /** Create quote in Conta Azul. */
    "conta_azul.create_quote": {
      input: {
        /** Amount breakdown. */
        composicao_de_valor?: {
          /** Discount. */
          desconto?: {
            /** Type. */
            tipo?: "PORCENTAGEM" | "VALOR";
            /**
             * Amount.
             * @minimum 0
             */
            valor?: number;
          };
          /**
           * Freight amount.
           * @minimum 0
           */
          frete?: number;
        };
        /** Quote date in YYYY-MM-DD format. */
        data_orcamento: string;
        /** Expiration date in YYYY-MM-DD format. */
        data_validade: string;
        /** Description. */
        descricao?: string;
        /** Customer ID. */
        id_cliente: string;
        /** Salesperson ID. */
        id_vendedor?: string;
        /**
         * Items.
         * @minItems 1
         */
        itens: Array<{
          /** ID. */
          id: string;
          /** Quantity. */
          quantidade?: number;
          /** Amount. */
          valor?: number;
          /** Cost amount. */
          valor_custo?: number;
        }>;
        /** Notes. */
        observacoes?: string;
        /** Payment and tax invoice notes. */
        observacoes_pagamento?: string;
        /** Expected delivery. */
        previsao_entrega?: string;
      };
      output: {
        /** ID. */
        id?: string;
        [key: string]: unknown;
      };
    };
    /** Create receivable in Conta Azul. */
    "conta_azul.create_receivable": {
      input: {
        /** Payment terms. */
        condicao_pagamento: {
          /** Installments. */
          parcelas: Array<{
            /** Financial account ID. */
            conta_financeira: string;
            /** Due date. */
            data_vencimento: string;
            /** Description. */
            descricao: string;
            /** Installment amount breakdown. */
            detalhe_valor: {
              /**
               * Discount.
               * @minimum 0
               */
              desconto?: number;
              /**
               * Interest.
               * @minimum 0
               */
              juros?: number;
              /**
               * Penalty.
               * @minimum 0
               */
              multa?: number;
              /**
               * Fee.
               * @minimum 0
               */
              taxa?: number;
              /**
               * Gross amount.
               * @minimum 0
               */
              valor_bruto: number;
            };
            /** Payment method. */
            metodo_pagamento?: "BOLETO_BANCARIO" | "CARTAO_CREDITO" | "CARTAO_DEBITO" | "DINHEIRO" | "CHEQUE" | "TRANSFERENCIA_BANCARIA" | "OUTRO" | "CARTEIRA_DIGITAL" | "CASHBACK" | "CREDITO_LOJA" | "CREDITO_VIRTUAL" | "DEPOSITO_BANCARIO" | "PIX_PAGAMENTO_INSTANTANEO" | "PROGRAMA_FIDELIDADE" | "SEM_PAGAMENTO" | "VALE_ALIMENTACAO" | "VALE_COMBUSTIVEL" | "VALE_PRESENTE" | "VALE_REFEICAO" | "PIX_COBRANCA" | "DEBITO_AUTOMATICO" | "CARTAO_CREDITO_VIA_LINK";
            /** Note. */
            nota?: string;
          }>;
        };
        /** Financial account ID. */
        conta_financeira: string;
        /** Accounting date. */
        data_competencia: string;
        /** Description. */
        descricao: string;
        /** Customer ID. */
        id_cliente: string;
        /** Notes. */
        observacao?: string;
        /** Category allocations. */
        rateio: Array<{
          /** Category ID. */
          id_categoria: string;
          /** Cost center allocations. */
          rateio_centro_custo?: Array<{
            /** Cost center ID. */
            id_centro_custo?: string;
            /**
             * Amount.
             * @minimum 0
             */
            valor?: number;
          }>;
          /**
           * Amount.
           * @minimum 0
           */
          valor: number;
        }>;
        /** External reference. */
        referencia_externa?: string;
        /**
         * Amount.
         * @minimum 0
         */
        valor: number;
      };
      output: {
        /** Whether scheduled. */
        agendado?: boolean;
        /** Payment terms. */
        condicao_pagamento?: Record<string, unknown>;
        /** Accounting date. */
        data_competencia?: string;
        /** Description. */
        descricao?: string;
        /** ID. */
        id?: string;
        /** Customer ID. */
        id_cliente?: string;
        /** Supplier ID. */
        id_fornecedor?: string;
        /** Recurrence ID. */
        id_recorrencia?: string;
        /** Recurrence index. */
        indice_recorrencia?: number;
        /** Notes. */
        observacao?: string;
        /** Category allocations. */
        rateio?: Array<Record<string, unknown>>;
        /** Reference. */
        referencia?: Record<string, unknown>;
        /** External reference. */
        referencia_externa?: string;
        /** Type. */
        tipo?: "RECEITA" | "DESPESA";
        /** Amount. */
        valor?: number;
        /** Current resource version for optimistic concurrency. */
        versao?: number;
        [key: string]: unknown;
      };
    };
    /** Create sale in Conta Azul. */
    "conta_azul.create_sale": {
      input: {
        /**
         * Customer ID.
         * @format uuid
         */
        id_cliente: string;
        /** Number. */
        numero: number;
        /** State. */
        situacao: "EM_ANDAMENTO" | "APROVADO";
        /**
         * Sale date.
         * @format date
         */
        data_venda: string;
        /**
         * Category ID.
         * @format uuid
         */
        id_categoria?: string;
        /**
         * Cost center ID.
         * @format uuid
         */
        id_centro_custo?: string;
        /**
         * Salesperson ID.
         * @format uuid
         */
        id_vendedor?: string;
        /** Notes. */
        observacoes?: string;
        /** Payment and tax invoice notes. */
        observacoes_pagamento?: string;
        /** Items. */
        itens: Array<{
          /** Description. */
          descricao?: string;
          /** Quantity. */
          quantidade: number;
          /** Amount. */
          valor: number;
          /**
           * ID.
           * @format uuid
           */
          id: string;
          /** Cost amount. */
          valor_custo?: number;
          /** Kit items. */
          itens_kit?: Array<{
            /**
             * Product ID.
             * @format uuid
             */
            id_produto: string;
            /**
             * Kit ID.
             * @format uuid
             */
            id_kit: string;
            /** Quantity. */
            quantidade: number;
            /** Amount. */
            valor: number;
          }>;
        }>;
        /** Amount breakdown. */
        composicao_de_valor?: {
          /** Freight amount. */
          frete?: number;
          /** Discount. */
          desconto?: {
            /** Type. */
            tipo: "PORCENTAGEM" | "VALOR";
            /** Amount. */
            valor: number;
          };
        };
        /** Payment terms. */
        condicao_pagamento: {
          /** Payment type. */
          tipo_pagamento?: "BOLETO_BANCARIO" | "CARTAO_CREDITO" | "CARTAO_DEBITO" | "CARTEIRA_DIGITAL" | "CASHBACK" | "CHEQUE" | "CREDITO_LOJA" | "CREDITO_VIRTUAL" | "DEPOSITO_BANCARIO" | "DINHEIRO" | "OUTRO" | "DEBITO_AUTOMATICO" | "LINK_PAGAMENTO" | "PIX_PAGAMENTO_INSTANTANEO" | "COBRANCA_PIX" | "PROGRAMA_FIDELIDADE" | "SEM_PAGAMENTO" | "TRANSFERENCIA_BANCARIA" | "VALE_ALIMENTACAO" | "VALE_COMBUSTIVEL" | "VALE_PRESENTE" | "VALE_REFEICAO";
          /**
           * Financial account ID.
           * @format uuid
           */
          id_conta_financeira?: string;
          /** Payment terms option. */
          opcao_condicao_pagamento: string;
          /** Payment transaction identifier (NSU). */
          nsu?: string;
          /** Installments. */
          parcelas: Array<{
            /**
             * Due date.
             * @format date
             */
            data_vencimento: string;
            /** Amount. */
            valor: number;
            /** Description. */
            descricao?: string;
          }>;
        };
      };
      output: {
        /** ID. */
        id?: string;
        /** Legacy ID. */
        id_legado?: number;
        /** Customer ID. */
        id_cliente?: string;
        /** Number. */
        numero?: number;
        /** Origin. */
        origem?: string;
        /** Category ID. */
        id_categoria?: string;
        /** Sale date. */
        data_venda?: string;
        /** State. */
        situacao?: Record<string, unknown>;
        /** Pending issue. */
        pendencia?: Record<string, unknown>;
        /** Amount breakdown. */
        valor_composicao?: Record<string, unknown>;
        /** Payment terms. */
        condicao_pagamento?: Record<string, unknown>;
        /** Notes. */
        observacoes?: string;
        /** Salesperson ID. */
        id_vendedor?: string;
        /** Current resource version for optimistic concurrency. */
        versao?: number;
        [key: string]: unknown;
      };
    };
    /** Create a service in the company catalog. */
    "conta_azul.create_service": {
      input: {
        /**
         * Service code.
         * @maxLength 20
         */
        codigo?: string;
        /** Service cost. */
        custo?: number;
        /**
         * Service description.
         * @minLength 1
         * @maxLength 100
         */
        descricao: string;
        /** Service price. */
        preco?: number;
        /** Whether the resource is active or inactive. */
        status?: "ATIVO" | "INATIVO";
        /** Provided services, purchased services, or both. */
        tipo_servico?: "PRESTADO" | "TOMADO" | "AMBOS";
      };
      output: {
        /** Service UUID. */
        id?: string;
        /** Legacy numeric service ID used by delete_services. */
        id_servico?: number;
        /** Service code. */
        codigo?: string;
        /** Service description. */
        descricao?: string;
        /** Service cost. */
        custo?: number;
        /** Service price. */
        preco?: number;
        /** Service status. */
        status?: string;
        /** Service type. */
        tipo_servico?: string;
        /** Service CNAE code. */
        codigo_cnae?: string;
        /** Service municipality code. */
        codigo_municipio_servico?: string;
        /** External service ID. */
        id_externo?: string;
        /** Law 116 classification. */
        lei_116?: string;
        /** Tax scenarios. */
        lista_cenario_tributario?: Array<Record<string, unknown>>;
        /** Operation nature. */
        natureza_operacional?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Create settlement in Conta Azul. */
    "conta_azul.create_settlement": {
      input: {
        /** Amount breakdown. */
        composicao_valor: {
          /**
           * Discount.
           * @minimum 0
           */
          desconto?: number;
          /**
           * Interest.
           * @minimum 0
           */
          juros?: number;
          /**
           * Penalty.
           * @minimum 0
           */
          multa?: number;
          /**
           * Fee.
           * @minimum 0
           */
          taxa?: number;
          /**
           * Gross amount.
           * @minimum 0
           */
          valor_bruto: number;
        };
        /** Financial account ID. */
        conta_financeira: string;
        /** Payment date. */
        data_pagamento: string;
        /** Installment ID. */
        id_parcela: string;
        /** Payment method. */
        metodo_pagamento?: "BOLETO_BANCARIO" | "CARTAO_CREDITO" | "CARTAO_DEBITO" | "DINHEIRO" | "CHEQUE" | "TRANSFERENCIA_BANCARIA" | "OUTRO" | "CARTEIRA_DIGITAL" | "CASHBACK" | "CREDITO_LOJA" | "CREDITO_VIRTUAL" | "DEPOSITO_BANCARIO" | "PIX_PAGAMENTO_INSTANTANEO" | "PROGRAMA_FIDELIDADE" | "SEM_PAGAMENTO" | "VALE_ALIMENTACAO" | "VALE_COMBUSTIVEL" | "VALE_PRESENTE" | "VALE_REFEICAO" | "PIX_COBRANCA" | "DEBITO_AUTOMATICO" | "CARTAO_CREDITO_VIA_LINK";
        /** Payment transaction identifier (NSU). */
        nsu?: string;
        /** Notes. */
        observacao?: string;
      };
      output: {
        /** Amount breakdown. */
        composicao_valor?: Record<string, unknown>;
        /** Financial account ID. */
        conta_financeira?: string;
        /** Payment date. */
        data_pagamento?: string;
        /** ID. */
        id?: string;
        /** Payment method. */
        metodo_pagamento?: "BOLETO_BANCARIO" | "CARTAO_CREDITO" | "CARTAO_DEBITO" | "DINHEIRO" | "CHEQUE" | "TRANSFERENCIA_BANCARIA" | "OUTRO" | "CARTEIRA_DIGITAL" | "CASHBACK" | "CREDITO_LOJA" | "CREDITO_VIRTUAL" | "DEPOSITO_BANCARIO" | "PIX_PAGAMENTO_INSTANTANEO" | "PROGRAMA_FIDELIDADE" | "SEM_PAGAMENTO" | "VALE_ALIMENTACAO" | "VALE_COMBUSTIVEL" | "VALE_PRESENTE" | "VALE_REFEICAO" | "PIX_COBRANCA" | "DEBITO_AUTOMATICO" | "CARTAO_CREDITO_VIA_LINK";
        /** Payment transaction identifier (NSU). */
        nsu?: string;
        /** Notes. */
        observacao?: string;
        /** Current resource version for optimistic concurrency. */
        versao?: number;
        [key: string]: unknown;
      };
    };
    /** Deactivate up to ten people. */
    "conta_azul.deactivate_people": {
      input: {
        /**
         * Person IDs.
         * @minItems 1
         * @maxItems 10
         */
        uuids: Array<string>;
      };
      output: Array<Record<string, unknown>>;
    };
    /** Delete contract in Conta Azul. */
    "conta_azul.delete_contract": {
      input: {
        /** ID. */
        id: string;
      };
      output: {
        /** Whether the operation succeeded. */
        success: boolean;
      };
    };
    /** Delete the specified people. */
    "conta_azul.delete_people": {
      input: {
        /** Person IDs. */
        uuids: Array<string>;
      };
      output: {
        /** Whether the operation succeeded. */
        success: boolean;
      };
    };
    /** Delete product in Conta Azul. */
    "conta_azul.delete_product": {
      input: {
        /** ID. */
        id: string;
      };
      output: {
        /** Whether the operation succeeded. */
        success: boolean;
      };
    };
    /** Delete quotes in Conta Azul. */
    "conta_azul.delete_quotes": {
      input: {
        /**
         * IDs.
         * @minItems 1
         * @maxItems 10
         */
        ids: Array<string>;
      };
      output: {
        /** Whether the operation succeeded. */
        success: boolean;
      };
    };
    /** Delete sales in Conta Azul. */
    "conta_azul.delete_sales": {
      input: {
        /**
         * IDs.
         * @minItems 1
         * @maxItems 10
         */
        ids: Array<string>;
      };
      output: {
        /** Number of deleted records. */
        atualizados?: number;
        /** Number of ignored records. */
        ignorados?: number;
        [key: string]: unknown;
      };
    };
    /** Delete services by their numeric IDs. */
    "conta_azul.delete_services": {
      input: {
        /** Numeric service IDs. */
        ids: Array<number>;
      };
      output: {
        /** Whether the operation succeeded. */
        success: boolean;
      };
    };
    /** Delete settlement in Conta Azul. */
    "conta_azul.delete_settlement": {
      input: {
        /** ID. */
        id: string;
      };
      output: {
        /** Whether the operation succeeded. */
        success: boolean;
      };
    };
    /** Download a boleto charge PDF to a temporary URL. Pix and payment-link charges have no PDF. */
    "conta_azul.download_charge_pdf": {
      input: {
        /**
         * The resource ID.
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** Temporary download URL. */
        fileUrl: string;
        /** File name. */
        fileName: string;
        /** File MIME type. */
        mimeType: string;
      };
    };
    /** Download an NF-e XML, or a ZIP containing the invoice and correction letters, to a temporary URL. */
    "conta_azul.download_invoice": {
      input: {
        /**
         * Invoice access key.
         * @minLength 1
         */
        chave: string;
      };
      output: {
        /** Temporary download URL. */
        fileUrl: string;
        /** File name. */
        fileName: string;
        /** File MIME type. */
        mimeType: string;
      };
    };
    /** Download a sale PDF to a temporary URL. */
    "conta_azul.download_sale_pdf": {
      input: {
        /**
         * The resource ID.
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** Temporary download URL. */
        fileUrl: string;
        /** File name. */
        fileName: string;
        /** File MIME type. */
        mimeType: string;
      };
    };
    /** Get account balance in Conta Azul. */
    "conta_azul.get_account_balance": {
      input: {
        /** Financial account ID. */
        id_conta_financeira: string;
      };
      output: {
        /** Current balance. */
        saldo_atual?: number;
        [key: string]: unknown;
      };
    };
    /** Get extracted data and the proposed financial event for a capture ID. */
    "conta_azul.get_capture": {
      input: {
        /**
         * The resource ID.
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** Capture ID. */
        id?: string;
        /** Source document ID. */
        id_documento?: string;
        /** Capture status. */
        status?: string;
        /** Proposed financial event. */
        previa_evento_financeiro?: Record<string, unknown>;
        /** Suggested match to an existing financial event. */
        sugestao_evento_financeiro?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get charge in Conta Azul. */
    "conta_azul.get_charge": {
      input: {
        /** ID. */
        id: string;
      };
      output: {
        /** ID. */
        id?: string;
        /** Status. */
        status?: "AGUARDANDO_CONFIRMACAO" | "EM_CANCELAMENTO" | "REGISTRADO" | "QUITADO" | "CANCELADO" | "INVALIDO" | "EXPIRADO" | "FALHA_EMISSAO" | "FALHA_CANCELAR" | "REMESSA_GERADO" | "REMESSA_PENDENTE" | "PAGO" | "EXTORNADO";
        /** URL. */
        url?: string;
        [key: string]: unknown;
      };
    };
    /** Get the company associated with the current OAuth connection. */
    "conta_azul.get_connected_company": {
      input: Record<string, never>;
      output: {
        /** Company ID. */
        id_empresa?: string;
        /** Trading name. */
        nome_fantasia?: string;
        /** Legal company name. */
        razao_social?: string;
        /** Company tax document. */
        documento?: string;
        /** Company email. */
        email?: string;
        /** Company phone. */
        telefone?: string;
        /** Foundation date. */
        data_fundacao?: string;
        [key: string]: unknown;
      };
    };
    /** Get contract in Conta Azul. */
    "conta_azul.get_contract": {
      input: {
        /** ID. */
        id: string;
      };
      output: {
        /** Customer details. */
        cliente?: Record<string, unknown>;
        /** Amount breakdown. */
        composicao_valor?: Record<string, unknown>;
        /** Payment terms. */
        condicao_pagamento?: Record<string, unknown>;
        /** Recurrence configuration. */
        configuracao_recorrencia?: Record<string, unknown>;
        /** Next issue date. */
        data_proxima_emissao?: string;
        /** Next due date. */
        data_proximo_vencimento?: string;
        /** Last issue date. */
        data_ultima_emissao?: string;
        /** ID. */
        id?: string;
        /** Next scheduled sale ID. */
        id_proxima_venda_agendada?: string;
        /** Last confirmed sale ID. */
        id_ultima_venda_confirmada?: string;
        /** Service delivery location. */
        local_prestacao_servico?: Record<string, unknown>;
        /** Notes. */
        observacoes?: string;
        /** Status. */
        status?: "ATIVO" | "INATIVO" | "DELETADO";
        /** Contract terms. */
        termos?: Record<string, unknown>;
        /** Salesperson details. */
        vendedor?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get default categories in Conta Azul. */
    "conta_azul.get_default_categories": {
      input: {
        /**
         * Include default suggestions.
         * @default true
         */
        sugestao_padrao?: boolean;
      };
      output: Array<Record<string, unknown>>;
    };
    /** Check document extraction and return its capture IDs. A completed document may have no captures. Fetch each capture to review it before acceptance. */
    "conta_azul.get_document_capture_result": {
      input: {
        /**
         * Document ID returned by submit_document_capture.
         * @minLength 1
         */
        documentId: string;
      };
      output: {
        /** Document ID. */
        documentId: string;
        /** Normalized processing state. */
        state: "processing" | "completed" | "failed";
        /** Document status and its capture IDs. */
        document: Record<string, unknown>;
      };
    };
    /** Get financial category in Conta Azul. */
    "conta_azul.get_financial_category": {
      input: {
        /** ID. */
        id: string;
      };
      output: {
        /** Parent category ID. */
        categoria_pai?: string;
        /** Whether to include costs in the income statement. */
        considera_custo_dre?: boolean;
        /** Income statement entry. */
        entrada_dre?: "RECEITA_BRUTA_VENDAS" | "RECEITAS_OPERACIONAIS" | "RECEITA_VENDA_PRODUTOS_SERVICOS" | "RECEITA_FRETES_ENTREGAS" | "RECEITA_LIQUIDA_VENDAS" | "DEDUCOES_RECEITA_BRUTA" | "IMPOSTOS_SOBRE_VENDAS" | "COMISSOES_SOBRE_VENDAS" | "DESCONTOS_INCONDICIONAIS" | "DEVOLUCOES_DE_VENDAS" | "LUCRO_BRUTO" | "CUSTOS_OPERACIONAIS" | "CUSTO_PRODUTOS_VENDIDOS" | "CUSTO_VENDAS_PRODUTOS" | "CUSTO_SERVICOS_PRESTADOS" | "LUCRO_PREJUIZO_OPERACIONAL" | "DESPESAS_OPERACIONAIS_NIVEL_1" | "DESPESAS_COMERCIAIS" | "DESPESAS_ADMINISTRATIVAS" | "DESPESAS_OPERACIONAIS_NIVEL_2" | "LUCRO_PREJUIZO_LIQUIDO" | "RECEITAS_DESPESAS_FINANCEIRAS" | "RECEITAS_RENDIMENTOS_FINANCEIROS" | "DESPESSAS_FINANCEIRAS" | "OUTRAS_RECEITAS_DESPESAS_NAO_OPERACIONAIS" | "OUTRAS_RECEITAS_NAO_OPERACIONAIS" | "OUTRAS_DESPESAS_NAO_OPERACIONAIS" | "LUCRO_PREJUIZO_FINAL" | "DESPESAS_INVESTIMENTOS_EMPRESTIMOS" | "INVESTIMENTOS_IMOBILIZADO" | "EMPRESTIMOS_DIVIDAS";
        /** ID. */
        id?: string;
        /** Name. */
        nome?: string;
        /** Type. */
        tipo?: "RECEITA" | "DESPESA";
        /** Current resource version for optimistic concurrency. */
        versao?: number;
        [key: string]: unknown;
      };
    };
    /** Get installment in Conta Azul. */
    "conta_azul.get_installment": {
      input: {
        /**
         * ID.
         * @format uuid
         */
        id: string;
      };
      output: {
        /** Attachments. */
        anexos?: Array<Record<string, unknown>>;
        /** Whether settlement is scheduled. */
        baixa_agendada?: boolean;
        /** Settlements. */
        baixas?: Array<Record<string, unknown>>;
        /** Whether reconciled. */
        conciliado?: boolean;
        /** Financial account ID. */
        conta_financeira?: Record<string, unknown>;
        /** Modification date. */
        data_alteracao?: string;
        /** Expected payment date. */
        data_pagamento_previsto?: string;
        /** Due date. */
        data_vencimento?: string;
        /** Description. */
        descricao?: string;
        /** Financial event. */
        evento?: Record<string, unknown>;
        /** Invoice. */
        fatura?: Record<string, unknown>;
        /** ID. */
        id?: string;
        /** Authorized bank slip ID. */
        id_boleto_bancario_autorizado?: string;
        /** Financial account ID. */
        id_conta_financeira?: string;
        /** Latest payment request ID. */
        id_ultima_solicitacao_pagamento?: string;
        /** Latest charge request ID. */
        id_ultimo_solicitacao_cobranca?: string;
        /** Installment index. */
        indice?: number;
        /** Payment method. */
        metodo_pagamento?: "BOLETO_BANCARIO" | "CARTAO_CREDITO" | "CARTAO_DEBITO" | "DINHEIRO" | "CHEQUE" | "TRANSFERENCIA_BANCARIA" | "OUTRO" | "CARTEIRA_DIGITAL" | "CASHBACK" | "CREDITO_LOJA" | "CREDITO_VIRTUAL" | "DEPOSITO_BANCARIO" | "PIX_PAGAMENTO_INSTANTANEO" | "PROGRAMA_FIDELIDADE" | "SEM_PAGAMENTO" | "VALE_ALIMENTACAO" | "VALE_COMBUSTIVEL" | "VALE_PRESENTE" | "VALE_REFEICAO" | "PIX_COBRANCA" | "DEBITO_AUTOMATICO" | "CARTAO_CREDITO_VIA_LINK";
        /** Unpaid amount. */
        nao_pago?: number;
        /** Note. */
        nota?: string;
        /** Payment transaction identifier (NSU). */
        nsu?: string;
        /** Loss details. */
        perda?: Record<string, unknown>;
        /** Reference. */
        referencia?: string;
        /** Renegotiation details. */
        renegociacao?: Record<string, unknown>;
        /** Charge requests. */
        solicitacoes_cobrancas?: Array<Record<string, unknown>>;
        /** Status. */
        status?: "PENDENTE" | "QUITADO" | "CANCELADO" | "RENEGOCIADO" | "RECEBIDO_PARCIAL" | "ATRASADO" | "PERDIDO";
        /** Amount breakdown. */
        valor_composicao?: Record<string, unknown>;
        /** Paid amount. */
        valor_pago?: number;
        /** Net total amount. */
        valor_total_liquido?: number;
        /** Current resource version for optimistic concurrency. */
        versao?: number;
        [key: string]: unknown;
      };
    };
    /** Get next contract number in Conta Azul. */
    "conta_azul.get_next_contract_number": {
      input: Record<string, never>;
      output: number;
    };
    /** Get next sale number in Conta Azul. */
    "conta_azul.get_next_sale_number": {
      input: Record<string, never>;
      output: number | null;
    };
    /** Get a person's complete details by ID. */
    "conta_azul.get_person": {
      input: {
        /**
         * The resource ID.
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** Person ID. */
        id?: string;
        /** Person name. */
        nome?: string;
        /** Person type. */
        tipo_pessoa?: string;
        /** Whether the person is active. */
        ativo?: boolean;
        /** Tax or identity document. */
        documento?: string;
        /** Email addresses. */
        email?: string;
        /** Person code. */
        codigo?: string;
        /** Trading name. */
        nome_fantasia?: string;
        /** Company name. */
        nome_empresa?: string;
        /** Individual tax identifier. */
        cpf?: string;
        /** Company tax identifier. */
        cnpj?: string;
        /** Mobile phone. */
        telefone_celular?: string;
        /** Business phone. */
        telefone_comercial?: string;
        /** Person profiles. */
        perfis?: Array<Record<string, unknown>>;
        /** Addresses. */
        enderecos?: Array<Record<string, unknown>>;
        /** Tax registrations. */
        inscricoes?: Array<Record<string, unknown>>;
        /** Billing contact details. */
        contato_cobranca_faturamento?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get product in Conta Azul. */
    "conta_azul.get_product": {
      input: {
        /** ID. */
        id: string;
      };
      output: {
        /** Whether the resource is active. */
        ativo?: boolean;
        /** Category. */
        categoria?: Record<string, unknown>;
        /** EAN barcode. */
        codigo_ean?: string;
        /** SKU code. */
        codigo_sku?: string;
        /** Unit conversions. */
        conversao_unidade_medida?: Array<Record<string, unknown>>;
        /** Description. */
        descricao?: string;
        /** Product kit details. */
        detalhe_kit?: Record<string, unknown>;
        /** E-commerce details. */
        ecommerce?: Record<string, unknown>;
        /** Stock details. */
        estoque?: Record<string, unknown>;
        /** Tax details. */
        fiscal?: Record<string, unknown>;
        /** Product format. */
        formato?: "SIMPLES" | "VARIACAO";
        /** ID. */
        id?: string;
        /** Cost center ID. */
        id_centro_custo?: string;
        /** Legacy ID. */
        id_legado?: number;
        /** Product images. */
        imagens?: Array<Record<string, unknown>>;
        /** Name. */
        nome?: string;
        /** Weight and dimensions. */
        pesos_dimensoes?: Record<string, unknown>;
        /** Status. */
        status?: "ATIVO" | "INATIVO";
        /** Last update. */
        ultima_atualizacao?: string;
        /** Unit of measure. */
        unidade_medida?: Record<string, unknown>;
        /** Product variations. */
        variacao?: Record<string, unknown>;
        /** Current resource version for optimistic concurrency. */
        versao?: number;
        [key: string]: unknown;
      };
    };
    /** Get quote in Conta Azul. */
    "conta_azul.get_quote": {
      input: {
        /** ID. */
        id: string;
      };
      output: {
        /** Amount breakdown. */
        composicao_de_valor?: Record<string, unknown>;
        /** Quote date in YYYY-MM-DD format. */
        data_orcamento?: string;
        /** Expiration date in YYYY-MM-DD format. */
        data_validade?: string;
        /** Description. */
        descricao?: string;
        /** ID. */
        id?: string;
        /** Customer ID. */
        id_cliente?: string;
        /** Salesperson ID. */
        id_vendedor?: string;
        /** Items. */
        itens?: Array<Record<string, unknown>>;
        /** Number. */
        numero?: number;
        /** Notes. */
        observacoes?: string;
        /** Payment and tax invoice notes. */
        observacoes_pagamento?: string;
        /** Expected delivery. */
        previsao_entrega?: string;
        /** State. */
        situacao?: "ORCAMENTO" | "ORCAMENTO_ACEITO" | "ORCAMENTO_RECUSADO";
        /** Current resource version for optimistic concurrency. */
        versao?: number;
        [key: string]: unknown;
      };
    };
    /** Get sale in Conta Azul. */
    "conta_azul.get_sale": {
      input: {
        /** ID. */
        id: string;
      };
      output: {
        /** Customer details. */
        cliente?: Record<string, unknown>;
        /** Financial event. */
        evento_financeiro?: Record<string, unknown>;
        /** Notification. */
        notificacao?: Record<string, unknown>;
        /** Operation nature. */
        natureza_operacao?: Record<string, unknown>;
        /** Sale. */
        venda?: Record<string, unknown>;
        /** Salesperson details. */
        vendedor?: Record<string, unknown>;
        /** Contract details. */
        contrato?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a service by ID. */
    "conta_azul.get_service": {
      input: {
        /**
         * The resource ID.
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** Service UUID. */
        id?: string;
        /** Legacy numeric service ID used by delete_services. */
        id_servico?: number;
        /** Service code. */
        codigo?: string;
        /** Service description. */
        descricao?: string;
        /** Service cost. */
        custo?: number;
        /** Service price. */
        preco?: number;
        /** Service status. */
        status?: string;
        /** Service type. */
        tipo_servico?: string;
        /** Service CNAE code. */
        codigo_cnae?: string;
        /** Service municipality code. */
        codigo_municipio_servico?: string;
        /** External service ID. */
        id_externo?: string;
        /** Law 116 classification. */
        lei_116?: string;
        /** Tax scenarios. */
        lista_cenario_tributario?: Array<Record<string, unknown>>;
        /** Operation nature. */
        natureza_operacional?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get settlement in Conta Azul. */
    "conta_azul.get_settlement": {
      input: {
        /** ID. */
        id: string;
      };
      output: {
        /** Attachments. */
        anexos?: Array<Record<string, unknown>>;
        /** Last update time. */
        atualizado_em?: string;
        /** Financial account ID. */
        conta_financeira?: Record<string, unknown>;
        /** Payment date. */
        data_pagamento?: string;
        /** ID. */
        id?: string;
        /** Installment ID. */
        id_parcela?: string;
        /** Digital receipt ID. */
        id_recibo_digital?: string;
        /** Reconciliation ID. */
        id_reconciliacao?: string;
        /** Reference ID. */
        id_referencia?: string;
        /** Charge request ID. */
        id_solicitacao_cobranca?: string;
        /** Payment method. */
        metodo_pagamento?: "BOLETO_BANCARIO" | "CARTAO_CREDITO" | "CARTAO_DEBITO" | "DINHEIRO" | "CHEQUE" | "TRANSFERENCIA_BANCARIA" | "OUTRO" | "CARTEIRA_DIGITAL" | "CASHBACK" | "CREDITO_LOJA" | "CREDITO_VIRTUAL" | "DEPOSITO_BANCARIO" | "PIX_PAGAMENTO_INSTANTANEO" | "PROGRAMA_FIDELIDADE" | "SEM_PAGAMENTO" | "VALE_ALIMENTACAO" | "VALE_COMBUSTIVEL" | "VALE_PRESENTE" | "VALE_REFEICAO" | "PIX_COBRANCA" | "DEBITO_AUTOMATICO" | "CARTAO_CREDITO_VIA_LINK";
        /** Payment transaction identifier (NSU). */
        nsu?: string;
        /** Notes. */
        observacao?: string;
        /** Origin. */
        origem?: "VENDA" | "LANCAMENTO_FINANCEIRO" | "VENDA_AGENDADA" | "RENEGOCIACAO" | "DAS" | "FOLHA" | "TRANSFERENCIA" | "SALDO_CONTA_BANCARIA" | "COMPRA" | "COMPRA_AGENDADA" | "IMPORTACAO_DOCUMENTO" | "IMPOSTO_RETIDO" | "NOTA_COMPRA" | "ANTECIPACAO" | "HONORARIOS_CONTABEIS" | "SIC";
        /** Financial event type. */
        tipo_evento_financeiro?: "RECEITA" | "DESPESA";
        /** Amount breakdown. */
        valor_composicao?: Record<string, unknown>;
        /** Current resource version for optimistic concurrency. */
        versao?: number;
        [key: string]: unknown;
      };
    };
    /** Link invoices to manifest in Conta Azul. */
    "conta_azul.link_invoices_to_manifest": {
      input: {
        /** Tax invoice access keys. */
        chaves_acesso: Array<string>;
        /** MDF-e identifier. */
        identificador: string;
        /** Status. */
        status?: "AUTORIZADO" | "ENCERRADO" | "CANCELADO";
      };
      output: {
        /** Whether the operation succeeded. */
        success: boolean;
      };
    };
    /** Get processing statuses for up to twenty uploaded documents. */
    "conta_azul.list_capture_statuses": {
      input: {
        /**
         * Document IDs.
         * @minItems 1
         * @maxItems 20
         */
        ids: Array<string>;
        /**
         * Page number.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Page size.
         * @minimum 1
         * @maximum 20
         * @default 10
         */
        tamanho_pagina?: number;
      };
      output: {
        /** Document statuses. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination details. */
        paginacao?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** List cest codes in Conta Azul. */
    "conta_azul.list_cest_codes": {
      input: {
        /**
         * Page number, starting at 1.
         * @default 1
         */
        pagina?: number;
        /**
         * Number of records per page.
         * @default 10
         */
        tamanho_pagina?: 10 | 20 | 50 | 100 | 200 | 500 | 1000;
        /** Search text. */
        busca_textual?: string;
      };
      output: {
        /** Records. */
        items?: Array<Record<string, unknown>>;
        /** Total number of matching records. */
        total_items?: number;
        [key: string]: unknown;
      };
    };
    /** List contracts in Conta Azul. */
    "conta_azul.list_contracts": {
      input: {
        /**
         * Page number, starting at 1.
         * @default 1
         */
        pagina?: number;
        /**
         * Number of records per page.
         * @maximum 50
         * @default 10
         */
        tamanho_pagina?: number;
        /** Ascending sort field; takes precedence over descending sort. */
        campo_ordenado_ascendente?: "DATA_INICIO" | "DATA_FIM";
        /** Descending sort field; omit the ascending sort field when used. */
        campo_ordenado_descendente?: "DATA_INICIO" | "DATA_FIM";
        /** Search text. */
        busca_textual?: string;
        /** Customer IDs. */
        cliente_id?: Array<string>;
        /** Range start date. */
        data_inicio: string;
        /** Range end date. */
        data_fim: string;
        /** Payment type. */
        tipo_pagamento?: Array<"BOLETO_BANCARIO" | "CARTAO_CREDITO" | "CARTAO_DEBITO" | "CARTEIRA_DIGITAL" | "CASHBACK" | "CHEQUE" | "CREDITO_LOJA" | "CREDITO_VIRTUAL" | "DEPOSITO_BANCARIO" | "DINHEIRO" | "OUTRO" | "DEBITO_AUTOMATICO" | "LINK_PAGAMENTO" | "PIX_PAGAMENTO_INSTANTANEO" | "COBRANCA_PIX" | "PROGRAMA_FIDELIDADE" | "SEM_PAGAMENTO" | "TRANSFERENCIA_BANCARIA" | "VALE_ALIMENTACAO" | "VALE_COMBUSTIVEL" | "VALE_REFEICAO">;
        /** Status. */
        status?: "TODOS" | "ATIVO" | "INATIVO" | "PROXIMO_AO_VENCIMENTO";
      };
      output: {
        /** Items. */
        itens?: Array<Record<string, unknown>>;
        /** Total number of matching records. */
        itens_totais?: number;
        [key: string]: unknown;
      };
    };
    /** List cost centers in Conta Azul. */
    "conta_azul.list_cost_centers": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Number of records per page.
         * @minimum 1
         * @maximum 1000
         * @default 10
         */
        tamanho_pagina?: number;
        /** Ascending sort field; takes precedence over descending sort. */
        campo_ordenado_ascendente?: "ID" | "CODIGO" | "NOME" | "ATIVO";
        /** Descending sort field; omit the ascending sort field when used. */
        campo_ordenado_descendente?: "ID" | "CODIGO" | "NOME" | "ATIVO";
        /** Search text. */
        busca?: string;
        /**
         * Status filter.
         * @default "TODOS"
         */
        filtro_rapido?: "ATIVO" | "INATIVO" | "TODOS";
      };
      output: {
        /** Items. */
        itens?: Array<Record<string, unknown>>;
        /** Total number of matching records. */
        itens_totais?: number;
        /** Sales total category: WAITING_APPROVED, APPROVED, CANCELED, or ALL. */
        totais?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** List ecommerce brands in Conta Azul. */
    "conta_azul.list_ecommerce_brands": {
      input: {
        /**
         * Page number, starting at 1.
         * @default 1
         */
        pagina?: number;
        /**
         * Number of records per page.
         * @default 10
         */
        tamanho_pagina?: 10 | 20 | 50 | 100 | 200 | 500 | 1000;
        /**
         * Sort direction.
         * @default "ASC"
         */
        direcao?: "ASC" | "DESC";
        /** Search text. */
        busca_textual?: string;
      };
      output: {
        /** Records. */
        items?: Array<Record<string, unknown>>;
        /** Total number of matching records. */
        total_items?: number;
        [key: string]: unknown;
      };
    };
    /** List ecommerce categories in Conta Azul. */
    "conta_azul.list_ecommerce_categories": {
      input: {
        /** Search text. */
        busca_textual?: string;
      };
      output: {
        /** ID. */
        id?: string;
        /** Records. */
        items?: Array<Record<string, unknown>>;
        /** Current resource version for optimistic concurrency. */
        versao?: number;
        [key: string]: unknown;
      };
    };
    /** List financial accounts in Conta Azul. */
    "conta_azul.list_financial_accounts": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Number of records per page.
         * @minimum 1
         * @maximum 1000
         * @default 10
         */
        tamanho_pagina?: number;
        /** Ascending sort field; takes precedence over descending sort. */
        campo_ordenado_ascendente?: "NOME";
        /** Descending sort field; omit the ascending sort field when used. */
        campo_ordenado_descendente?: "NOME";
        /** Types. */
        tipos?: Array<"APLICACAO" | "CAIXINHA" | "CONTA_CORRENTE" | "CARTAO_CREDITO" | "INVESTIMENTO" | "OUTROS" | "MEIOS_RECEBIMENTO" | "POUPANCA" | "COBRANCAS_CONTA_AZUL" | "RECEBA_FACIL_CARTAO">;
        /** Name. */
        nome?: string;
        /** Filter active accounts only. */
        apenas_ativo?: boolean;
        /** Hide digital accounts. */
        esconde_conta_digital?: boolean;
        /** Include petty cash accounts. */
        mostrar_caixinha?: boolean;
      };
      output: {
        /** Items. */
        itens?: Array<Record<string, unknown>>;
        /** Total number of matching records. */
        itens_totais?: number;
        [key: string]: unknown;
      };
    };
    /** List financial categories in Conta Azul. */
    "conta_azul.list_financial_categories": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Number of records per page.
         * @minimum 1
         * @maximum 1000
         * @default 10
         */
        tamanho_pagina?: number;
        /** Ascending sort field; takes precedence over descending sort. */
        campo_ordenado_ascendente?: "NOME" | "TIPO";
        /** Descending sort field; omit the ascending sort field when used. */
        campo_ordenado_descendente?: "NOME" | "TIPO";
        /** Filter child categories only. */
        apenas_filhos?: boolean;
        /** Allow only child categories. */
        permite_apenas_filhos?: boolean;
        /** Type. */
        tipo?: "RECEITA" | "DESPESA";
        /** Name. */
        nome?: string;
        /** Search text. */
        busca?: string;
      };
      output: {
        /** Items. */
        itens?: Array<Record<string, unknown>>;
        /** Total number of matching records. */
        itens_totais?: number;
        [key: string]: unknown;
      };
    };
    /** List financial changes in Conta Azul. */
    "conta_azul.list_financial_changes": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Number of records per page.
         * @minimum 1
         * @default 10
         */
        tamanho_pagina?: number;
        /** Range start date. */
        data_inicio: string;
        /** Range end date. */
        data_fim: string;
      };
      output: {
        /** Items. */
        itens?: Array<Record<string, unknown>>;
        /** Total number of matching records. */
        itens_totais?: number;
        [key: string]: unknown;
      };
    };
    /** List income statement categories in Conta Azul. */
    "conta_azul.list_income_statement_categories": {
      input: Record<string, never>;
      output: {
        /** Items. */
        itens?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List installments in Conta Azul. */
    "conta_azul.list_installments": {
      input: {
        /**
         * Financial event ID.
         * @format uuid
         */
        id_evento: string;
      };
      output: Array<Record<string, unknown>>;
    };
    /** List invoices in Conta Azul. */
    "conta_azul.list_invoices": {
      input: {
        /** Start date in YYYY-MM-DD format. */
        data_inicial: string;
        /** End date in YYYY-MM-DD format. */
        data_final: string;
        /**
         * Page number, starting at 1.
         * @default 1
         */
        pagina?: number;
        /**
         * Number of records per page.
         * @default 10
         */
        tamanho_pagina?: 10 | 20 | 50 | 100;
        /** Recipient tax document. */
        documento_tomador?: string;
        /** Tax invoice number. */
        numero_nota?: string;
        /** Sale ID. */
        id_venda?: string;
      };
      output: {
        /** Items. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination details. */
        paginacao?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** List ncm codes in Conta Azul. */
    "conta_azul.list_ncm_codes": {
      input: {
        /**
         * Page number, starting at 1.
         * @default 1
         */
        pagina?: number;
        /**
         * Number of records per page.
         * @default 10
         */
        tamanho_pagina?: 10 | 20 | 50 | 100 | 200 | 500 | 1000;
        /** Search text. */
        busca_textual?: string;
      };
      output: {
        /** Records. */
        items?: Array<Record<string, unknown>>;
        /** Total number of matching records. */
        total_items?: number;
        [key: string]: unknown;
      };
    };
    /** List opening balances in Conta Azul. */
    "conta_azul.list_opening_balances": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Number of records per page.
         * @minimum 1
         * @default 10
         */
        tamanho_pagina?: number;
        /** Range start date. */
        data_inicio: string;
        /** Range end date. */
        data_fim: string;
      };
      output: {
        /** Items. */
        itens?: Array<Record<string, unknown>>;
        /** Total number of matching records. */
        itens_totais?: number;
        [key: string]: unknown;
      };
    };
    /** List payables using at least one complete due, creation, or modification date range. Each range must be ordered and span at most 365 days. */
    "conta_azul.list_payables": {
      input: Record<string, unknown>;
      output: {
        /** Items. */
        itens?: Array<Record<string, unknown>>;
        /** Total number of matching records. */
        itens_totais?: number;
        /** Sales total category: WAITING_APPROVED, APPROVED, CANCELED, or ALL. */
        totais?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** List customers, suppliers, and carriers with filters and pagination. */
    "conta_azul.list_people": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Number of records per page.
         * @minimum 1
         * @default 10
         */
        tamanho_pagina?: 10 | 20 | 50 | 100 | 200 | 500 | 1000;
        /** Field used for sorting. */
        tipo_ordenacao?: "NOME" | "EMAIL" | "DOCUMENTO" | "ATIVO";
        /** Sort direction. */
        ordem_ordenacao?: "ASC" | "DESC";
        /** Search by name or tax document. */
        busca?: string;
        /** Person IDs filter. */
        ids?: string;
        /** CPF/CNPJ tax documents filter. */
        documentos?: string;
        /** Countries filter. */
        paises?: string;
        /** Cities filter. */
        cidades?: string;
        /** State abbreviations filter. */
        ufs?: string;
        /** Person codes filter. */
        codigos_pessoa?: string;
        /** Email addresses filter. */
        emails?: string;
        /** Person type filter. */
        tipos_pessoa?: "Física" | "Jurídica" | "Estrangeira";
        /** Person names filter. */
        nomes?: string;
        /** Phone numbers filter. */
        telefones?: string;
        /** Creation range start; requires data_criacao_fim. */
        data_criacao_inicio?: string;
        /** Creation range end; requires data_criacao_inicio. */
        data_criacao_fim?: string;
        /** Modification range start, ISO 8601 in Sao Paulo time (GMT-3). */
        data_alteracao_de?: string;
        /** Modification range end, ISO 8601 in Sao Paulo time (GMT-3). */
        data_alteracao_ate?: string;
        /** Person profile filter. */
        tipo_perfil?: "Cliente" | "Fornecedor" | "Transportadora";
        /** Include addresses in the results. */
        com_endereco?: boolean;
      };
      output: {
        /** Records on this page. */
        items?: Array<Record<string, unknown>>;
        /** Total number of matching records. */
        totalItems?: number;
        [key: string]: unknown;
      };
    };
    /** List product categories in Conta Azul. */
    "conta_azul.list_product_categories": {
      input: {
        /**
         * Page number, starting at 1.
         * @default 1
         */
        pagina?: number;
        /**
         * Number of records per page.
         * @default 10
         */
        tamanho_pagina?: 10 | 20 | 50 | 100 | 200 | 500 | 1000;
        /** Search text. */
        busca_textual?: string;
      };
      output: {
        /** Records. */
        items?: Array<Record<string, unknown>>;
        /** Total number of matching records. */
        total_items?: number;
        [key: string]: unknown;
      };
    };
    /** List products in Conta Azul. */
    "conta_azul.list_products": {
      input: {
        /**
         * Page number, starting at 1.
         * @default 1
         */
        pagina?: number;
        /**
         * Number of records per page.
         * @default 10
         */
        tamanho_pagina?: 10 | 20 | 50 | 100 | 200 | 500 | 1000;
        /**
         * Sort field.
         * @default "NOME"
         */
        campo_ordenacao?: "NOME" | "CODIGO" | "VALOR_VENDA";
        /**
         * Sort direction.
         * @default "ASC"
         */
        direcao_ordenacao?: "ASC" | "DESC";
        /** Search text. */
        busca?: string;
        /**
         * Status.
         * @default "ATIVO"
         */
        status?: "ATIVO" | "INATIVO";
        /**
         * Filter products with active e-commerce integration.
         * @default false
         */
        integracao_ecommerce_ativo?: boolean;
        /**
         * Include product kits.
         * @default false
         */
        produtos_kit_ativo?: boolean;
        /** Minimum sale price. */
        valor_venda_inicial?: number;
        /** Maximum sale price. */
        valor_venda_final?: number;
        /** Exact SKU filter. */
        sku?: string;
        /** Modification range start, ISO 8601 in Sao Paulo time (GMT-3). */
        data_alteracao_de?: string;
        /** Modification range end, ISO 8601 in Sao Paulo time (GMT-3). */
        data_alteracao_ate?: string;
        /** Creation range start. */
        data_criacao_de?: string;
        /** Creation range end. */
        data_criacao_ate?: string;
      };
      output: {
        /** Records. */
        items?: Array<Record<string, unknown>>;
        /** Total number of matching records. */
        totalItems?: number;
        [key: string]: unknown;
      };
    };
    /** List quotes in Conta Azul. */
    "conta_azul.list_quotes": {
      input: {
        /**
         * Page number, starting at 1.
         * @default 1
         */
        pagina?: number;
        /**
         * Number of records per page.
         * @default 10
         */
        tamanho_pagina?: number;
        /** Ascending sort field; takes precedence over descending sort. */
        campo_ordenado_ascendente?: "DATA" | "NUMERO" | "CLIENTE";
        /** Descending sort field; omit the ascending sort field when used. */
        campo_ordenado_descendente?: "DATA" | "NUMERO" | "CLIENTE";
        /** Search by customer name, email, or sale number. */
        termo_busca?: string;
        /** Range start date. */
        data_inicio?: string;
        /** Range end date. */
        data_fim?: string;
        /** Creation range start. */
        data_criacao_de?: string;
        /** Creation range end. */
        data_criacao_ate?: string;
        /** Modification range start, ISO 8601 in Sao Paulo time (GMT-3). */
        data_alteracao_de?: string;
        /** Modification range end, ISO 8601 in Sao Paulo time (GMT-3). */
        data_alteracao_ate?: string;
        /** Salesperson IDs. */
        ids_vendedores?: Array<string>;
        /** Customer IDs. */
        ids_clientes?: Array<string>;
        /** Operation nature IDs. */
        ids_natureza_operacao?: Array<string>;
        /** Category IDs. */
        ids_categorias?: Array<string>;
        /** Product IDs. */
        ids_produtos?: Array<string>;
        /** States. */
        situacoes?: Array<"ORCAMENTO" | "ORCAMENTO_ACEITO" | "ORCAMENTO_RECUSADO">;
        /** Origins. */
        origens?: Array<string>;
        /** Numbers. */
        numeros?: Array<number>;
        /** Legacy owner IDs. */
        ids_legado_donos?: Array<number>;
        /** Legacy customer IDs. */
        ids_legado_clientes?: Array<number>;
        /** Legacy product IDs. */
        ids_legado_produtos?: Array<number>;
      };
      output: {
        /** Items. */
        itens?: Array<Record<string, unknown>>;
        /** Total number of matching records. */
        total_itens?: number;
        [key: string]: unknown;
      };
    };
    /** List receivables using at least one complete due, creation, or modification date range. Each range must be ordered and span at most 365 days. */
    "conta_azul.list_receivables": {
      input: Record<string, unknown>;
      output: {
        /** Items. */
        itens?: Array<Record<string, unknown>>;
        /** Total number of matching records. */
        itens_totais?: number;
        /** Sales total category: WAITING_APPROVED, APPROVED, CANCELED, or ALL. */
        totais?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** List sale items in Conta Azul. */
    "conta_azul.list_sale_items": {
      input: {
        /**
         * Sale ID.
         * @format uuid
         */
        id_venda: string;
        /**
         * Page number, starting at 1.
         * @default 1
         */
        pagina?: number;
        /** Number of records per page. */
        tamanho_pagina?: 10 | 20 | 50 | 100 | 200 | 500 | 1000;
      };
      output: {
        /** Items. */
        itens?: Array<Record<string, unknown>>;
        /** Total number of matching records. */
        itens_totais?: number;
        /** Sales total category: WAITING_APPROVED, APPROVED, CANCELED, or ALL. */
        totais?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** List sales in Conta Azul. */
    "conta_azul.list_sales": {
      input: {
        /**
         * Page number, starting at 1.
         * @default 1
         */
        pagina?: number;
        /** Number of records per page. */
        tamanho_pagina?: 10 | 20 | 50 | 100 | 200 | 500 | 1000;
        /** Ascending sort field; takes precedence over descending sort. */
        campo_ordenado_ascendente?: "NUMERO" | "CLIENTE" | "DATA";
        /** Descending sort field; omit the ascending sort field when used. */
        campo_ordenado_descendente?: "NUMERO" | "CLIENTE" | "DATA";
        /** Search by customer name, email, or sale number. */
        termo_busca?: string;
        /**
         * Range start date.
         * @format date
         */
        data_inicio?: string;
        /**
         * Range end date.
         * @format date
         */
        data_fim?: string;
        /**
         * Creation range start.
         * @format date
         */
        data_criacao_de?: string;
        /**
         * Creation range end.
         * @format date
         */
        data_criacao_ate?: string;
        /** Modification range start, ISO 8601 in Sao Paulo time (GMT-3). */
        data_alteracao_de?: string;
        /** Modification range end, ISO 8601 in Sao Paulo time (GMT-3). */
        data_alteracao_ate?: string;
        /** Salesperson IDs. */
        ids_vendedores?: Array<string>;
        /** Customer IDs. */
        ids_clientes?: Array<string>;
        /** Operation nature IDs. */
        ids_natureza_operacao?: Array<string>;
        /** States. */
        situacoes?: Array<string>;
        /** Types. */
        tipos?: Array<string>;
        /** Origins. */
        origens?: Array<string>;
        /** Numbers. */
        numeros?: Array<number>;
        /** Category IDs. */
        ids_categorias?: Array<string>;
        /** Product IDs. */
        ids_produtos?: Array<string>;
        /** Filter pending sales. */
        pendente?: boolean;
        /** Sales total category: WAITING_APPROVED, APPROVED, CANCELED, or ALL. */
        totais?: string;
        /** Legacy owner IDs. */
        ids_legado_donos?: Array<number>;
        /** Legacy customer IDs. */
        ids_legado_clientes?: Array<number>;
        /** Legacy product IDs. */
        ids_legado_produtos?: Array<number>;
        /** Legacy category IDs. */
        ids_legado_categorias?: Array<number>;
      };
      output: {
        /** Sales total category: WAITING_APPROVED, APPROVED, CANCELED, or ALL. */
        totais?: Record<string, unknown>;
        /** Quantity totals. */
        quantidades?: Record<string, unknown>;
        /** Total number of matching records. */
        total_itens?: number;
        /** Items. */
        itens?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List salespeople in Conta Azul. */
    "conta_azul.list_salespeople": {
      input: Record<string, never>;
      output: Array<Record<string, unknown>>;
    };
    /** List service invoices in Conta Azul. */
    "conta_azul.list_service_invoices": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Number of records per page.
         * @default 10
         */
        tamanho_pagina?: 10 | 20 | 50 | 100;
        /**
         * Issue date range start in YYYY-MM-DD format; the range must not exceed 15 days.
         * @format date
         */
        data_competencia_de: string;
        /**
         * Issue date range end in YYYY-MM-DD format; the range must not exceed 15 days.
         * @format date
         */
        data_competencia_ate: string;
        /** IDs. */
        ids?: Array<string>;
        /** Customer ID. */
        id_cliente?: Array<string>;
        /** Sale number. */
        numero_venda?: number;
        /** Minimum NFS-e number. */
        numero_nfse_inicial?: number;
        /** Maximum NFS-e number. */
        numero_nfse_final?: number;
        /** Minimum RPS number. */
        numero_rps_inicial?: number;
        /** Maximum RPS number. */
        numero_rps_final?: number;
        /** Status. */
        status?: Array<"PENDENTE" | "PRONTA_ENVIO" | "AGUARDANDO_RETORNO" | "EM_ESPERA" | "EMITINDO" | "EMITIDA" | "CANCELADA" | "FALHA" | "FALHA_CANCELAMENTO" | "CORRIGIDA_SUCESSO" | "AGUARDANDO_CORRECAO" | "FALHA_CORRECAO" | "DENEGADA" | "CANCELAMENTO_MANUAL">;
        /** Negotiation type. */
        tipo_negociacao?: "VENDA" | "CONTRATO";
      };
      output: {
        /** Items. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination details. */
        paginacao?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** List services by name, code, or description. */
    "conta_azul.list_services": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Number of records per page.
         * @minimum 1
         * @default 10
         */
        tamanho_pagina?: number;
        /** Search by name, code, or description. */
        busca_textual?: string;
      };
      output: {
        /** Service pages. */
        pages: Array<{
          /** Services on this page. */
          itens?: Array<{
            /** Service UUID. */
            id?: string;
            /** Legacy numeric service ID used by delete_services. */
            id_servico?: number;
            /** Service code. */
            codigo?: string;
            /** Service description. */
            descricao?: string;
            /** Service cost. */
            custo?: number;
            /** Service price. */
            preco?: number;
            /** Service status. */
            status?: string;
            /** Service type. */
            tipo_servico?: string;
            /** Service CNAE code. */
            codigo_cnae?: string;
            /** Service municipality code. */
            codigo_municipio_servico?: string;
            /** External service ID. */
            id_externo?: string;
            /** Law 116 classification. */
            lei_116?: string;
            /** Tax scenarios. */
            lista_cenario_tributario?: Array<Record<string, unknown>>;
            /** Operation nature. */
            natureza_operacional?: Record<string, unknown>;
            [key: string]: unknown;
          }>;
          /** Pagination details. */
          paginacao?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
      };
    };
    /** List settlements in Conta Azul. */
    "conta_azul.list_settlements": {
      input: {
        /** Installment ID. */
        id_parcela: string;
      };
      output: Array<Record<string, unknown>>;
    };
    /** List transfers in Conta Azul. */
    "conta_azul.list_transfers": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Number of records per page.
         * @minimum 1
         * @default 10
         */
        tamanho_pagina?: number;
        /** Financial account IDs. */
        ids_conta_financeira?: Array<string>;
        /**
         * Range start date.
         * @format date
         */
        data_inicio: string;
        /**
         * Range end date.
         * @format date
         */
        data_fim: string;
      };
      output: {
        /** Items. */
        itens?: Array<Record<string, unknown>>;
        /** Total number of matching records. */
        itens_totais?: number;
        [key: string]: unknown;
      };
    };
    /** List units in Conta Azul. */
    "conta_azul.list_units": {
      input: {
        /**
         * Page number, starting at 1.
         * @default 1
         */
        pagina?: number;
        /**
         * Number of records per page.
         * @default 10
         */
        tamanho_pagina?: 10 | 20 | 50 | 100 | 200 | 500 | 1000;
        /** Search text. */
        busca_textual?: string;
      };
      output: {
        /** Records. */
        items?: Array<Record<string, unknown>>;
        /** Total number of matching records. */
        total_items?: number;
        [key: string]: unknown;
      };
    };
    /** Reject a capture and hide its suggested financial event from processing history. */
    "conta_azul.reject_capture": {
      input: {
        /**
         * The resource ID.
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** Whether the operation succeeded. */
        success: boolean;
      };
    };
    /** Replace a person's complete registration details. */
    "conta_azul.replace_person": {
      input: {
        /**
         * Person ID.
         * @minLength 1
         */
        id: string;
        /** Complete person details for replacement. */
        body: {
          /** Whether the person is a public agency. */
          agencia_publica?: boolean;
          /** Whether the person is active. */
          ativo?: boolean;
          /** Brazilian company tax identifier (CNPJ). */
          cnpj?: string;
          /**
           * Person code.
           * @maxLength 20
           */
          codigo: string;
          /** Billing contact details. */
          contato_cobranca_faturamento?: {
            /** Billing email addresses. */
            emails?: Array<string>;
            /** WhatsApp phone number. */
            whatsapp?: string;
          };
          /** Brazilian individual tax identifier (CPF). */
          cpf?: string;
          /** Birth date in YYYY-MM-DD format. */
          data_nascimento: string;
          /**
           * Email addresses separated by commas.
           * @maxLength 100
           */
          email: string;
          /**
           * Person name.
           * @maxLength 200
           */
          nome: string;
          /**
           * Trading name.
           * @maxLength 200
           */
          nome_fantasia?: string;
          /**
           * Notes.
           * @maxLength 2000
           */
          observacao: string;
          /** Whether the person uses the Simples Nacional tax regime. */
          optante_simples?: boolean;
          /**
           * Brazilian identity document or foreign identifier.
           * @maxLength 50
           */
          rg?: string;
          /** Mobile phone. */
          telefone_celular: string;
          /** Business phone. */
          telefone_comercial: string;
          /** Natural person, legal entity, or foreign person. */
          tipo_pessoa: "Física" | "Jurídica" | "Estrangeira";
          /** Addresses. */
          enderecos: Array<{
            /**
             * Neighborhood.
             * @maxLength 100
             */
            bairro?: string;
            /** Postal code. */
            cep?: string;
            /** City. */
            cidade?: string;
            /**
             * Additional address details.
             * @maxLength 200
             */
            complemento?: string;
            /** State. */
            estado?: string;
            /**
             * Street.
             * @maxLength 100
             */
            logradouro?: string;
            /**
             * Street number.
             * @maxLength 10
             */
            numero?: string;
            /** Country; use Brasil for a Brazilian natural person or legal entity. */
            pais: string;
            /** Address ID. */
            id?: string;
          }>;
          /** Tax registrations. */
          inscricoes?: Array<{
            /** State tax registration status. */
            indicador_inscricao_estadual?: "NAO CONTRIBUINTE" | "CONTRIBUINTE" | "ISENTO";
            /**
             * State tax registration.
             * @maxLength 20
             */
            inscricao_estadual?: string;
            /**
             * Municipal tax registration.
             * @maxLength 20
             */
            inscricao_municipal?: string;
            /**
             * SUFRAMA registration.
             * @minLength 8
             * @maxLength 9
             */
            inscricao_suframa?: string;
            /** Registration ID. */
            id?: string;
          }>;
          /** Additional contacts. */
          outros_contatos: Array<{
            /**
             * Job title.
             * @maxLength 40
             */
            cargo: string;
            /**
             * Contact email.
             * @maxLength 100
             */
            email: string;
            /**
             * Contact name.
             * @maxLength 40
             */
            nome: string;
            /** Mobile phone. */
            telefone_celular: string;
            /** Business phone. */
            telefone_comercial: string;
            /** Contact ID. */
            id?: string;
          }>;
          /** Person profiles. */
          perfis: Array<{
            /** Customer, supplier, or carrier profile. */
            tipo_perfil: "Cliente" | "Fornecedor" | "Transportadora";
          }>;
        };
      };
      output: {
        /** Person ID. */
        id?: string;
        /** Person name. */
        nome?: string;
        /** Person type. */
        tipo_pessoa?: string;
        /** Whether the person is active. */
        ativo?: boolean;
        /** Tax or identity document. */
        documento?: string;
        /** Email addresses. */
        email?: string;
        /** Person code. */
        codigo?: string;
        /** Trading name. */
        nome_fantasia?: string;
        /** Company name. */
        nome_empresa?: string;
        /** Individual tax identifier. */
        cpf?: string;
        /** Company tax identifier. */
        cnpj?: string;
        /** Mobile phone. */
        telefone_celular?: string;
        /** Business phone. */
        telefone_comercial?: string;
        /** Person profiles. */
        perfis?: Array<Record<string, unknown>>;
        /** Addresses. */
        enderecos?: Array<Record<string, unknown>>;
        /** Tax registrations. */
        inscricoes?: Array<Record<string, unknown>>;
        /** Billing contact details. */
        contato_cobranca_faturamento?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Download a PDF, JPEG, PNG, or BMP from a public URL and submit it for document extraction. The maximum size is 10 MB. Review extracted data before accepting a financial event. */
    "conta_azul.submit_document_capture": {
      input: {
        /**
         * Public download URL of the document.
         * @format uri
         */
        fileUrl: string;
        /**
         * Document file name, including its extension.
         * @minLength 1
         */
        fileName: string;
        /**
         * Optional document description.
         * @maxLength 255
         */
        descricao?: string;
      };
      output: {
        /** Document ID used to check processing. */
        documentId: string;
        /** Uploaded document name. */
        nome?: string;
      };
    };
    /** Terminate contract in Conta Azul. */
    "conta_azul.terminate_contract": {
      input: {
        /** ID. */
        id: string;
      };
      output: {
        /** Whether the operation succeeded. */
        success: boolean;
      };
    };
    /** Update cost center in Conta Azul. */
    "conta_azul.update_cost_center": {
      input: {
        /** ID. */
        id: string;
        /** Fields to update. */
        body: {
          /** Whether the resource is active. */
          ativo?: boolean;
          /** Name. */
          nome?: string;
          /** Current resource version for optimistic concurrency. */
          versao?: number;
        };
      };
      output: {
        /** Whether the operation succeeded. */
        success: boolean;
      };
    };
    /** Update installment in Conta Azul. */
    "conta_azul.update_installment": {
      input: {
        /**
         * ID.
         * @format uuid
         */
        id: string;
        /** Fields to update. */
        body: {
          /** Amount breakdown. */
          composicao_valor?: {
            /** Discount. */
            desconto?: number;
            /** Interest. */
            juros?: number;
            /** Penalty. */
            multa?: number;
            /** Fee. */
            taxa?: number;
            /** Gross amount. */
            valor_bruto?: number;
            /** Net amount. */
            valor_liquido?: number;
          };
          /** Expected payment date. */
          data_pagamento_esperado?: string;
          /** Description. */
          descricao?: string;
          /** Financial account ID. */
          id_conta_financeira?: string;
          /** Payment method. */
          metodo_pagamento?: "BOLETO_BANCARIO" | "CARTAO_CREDITO" | "CARTAO_DEBITO" | "DINHEIRO" | "CHEQUE" | "TRANSFERENCIA_BANCARIA" | "OUTRO" | "CARTEIRA_DIGITAL" | "CASHBACK" | "CREDITO_LOJA" | "CREDITO_VIRTUAL" | "DEPOSITO_BANCARIO" | "PIX_PAGAMENTO_INSTANTANEO" | "PROGRAMA_FIDELIDADE" | "SEM_PAGAMENTO" | "VALE_ALIMENTACAO" | "VALE_COMBUSTIVEL" | "VALE_PRESENTE" | "VALE_REFEICAO" | "PIX_COBRANCA" | "DEBITO_AUTOMATICO" | "CARTAO_CREDITO_VIA_LINK";
          /** Note. */
          nota?: string;
          /** Payment transaction identifier (NSU). */
          nsu?: string;
          /** Whether payment is scheduled. */
          pagamento_agendado?: boolean;
          /** Loss details. */
          perda?: {
            /** Date. */
            data?: string;
            /** Amount. */
            valor?: number;
          };
          /** Due date. */
          vencimento?: string;
          /** Current resource version for optimistic concurrency. */
          versao: number;
        };
      };
      output: {
        /** Amount breakdown. */
        composicao_valor?: Record<string, unknown>;
        /** Financial account ID. */
        conta_financeira?: Record<string, unknown>;
        /** Expected payment date. */
        data_pagamento_esperado?: string;
        /** Description. */
        descricao?: string;
        /** Payment method. */
        metodo_pagamento?: "BOLETO_BANCARIO" | "CARTAO_CREDITO" | "CARTAO_DEBITO" | "DINHEIRO" | "CHEQUE" | "TRANSFERENCIA_BANCARIA" | "OUTRO" | "CARTEIRA_DIGITAL" | "CASHBACK" | "CREDITO_LOJA" | "CREDITO_VIRTUAL" | "DEPOSITO_BANCARIO" | "PIX_PAGAMENTO_INSTANTANEO" | "PROGRAMA_FIDELIDADE" | "SEM_PAGAMENTO" | "VALE_ALIMENTACAO" | "VALE_COMBUSTIVEL" | "VALE_PRESENTE" | "VALE_REFEICAO" | "PIX_COBRANCA" | "DEBITO_AUTOMATICO" | "CARTAO_CREDITO_VIA_LINK";
        /** Note. */
        nota?: string;
        /** Payment transaction identifier (NSU). */
        nsu?: string;
        /** Whether payment is scheduled. */
        pagamento_agendado?: boolean;
        /** Loss details. */
        perda?: Record<string, unknown>;
        /** Due date. */
        vencimento?: string;
        /** Current resource version for optimistic concurrency. */
        versao?: number;
        [key: string]: unknown;
      };
    };
    /** Update selected person fields, including active status. */
    "conta_azul.update_person": {
      input: {
        /**
         * Person ID.
         * @minLength 1
         */
        id: string;
        /** Person fields to update; omitted fields are unchanged. */
        body: {
          /** Whether the person is a public agency. */
          agencia_publica?: boolean;
          /** Whether the person is active. */
          ativo?: boolean;
          /** Brazilian company tax identifier (CNPJ). */
          cnpj?: string;
          /** Person code. */
          codigo?: string;
          /** Billing contact details. */
          contato_cobranca_faturamento?: {
            /** Billing email addresses. */
            emails?: Array<string>;
            /** WhatsApp phone number. */
            whatsapp?: string;
          };
          /** Brazilian individual tax identifier (CPF). */
          cpf?: string;
          /** Birth date in YYYY-MM-DD format. */
          data_nascimento?: string;
          /** Email addresses separated by commas. */
          email?: string;
          /** Addresses to update. */
          enderecos?: Array<{
            /** Neighborhood. */
            bairro?: string;
            /** Postal code. */
            cep?: string;
            /** City. */
            cidade?: string;
            /** Additional address details. */
            complemento?: string;
            /** State. */
            estado?: string;
            /** Address ID. */
            id?: string;
            /** Street. */
            logradouro?: string;
            /** Street number. */
            numero?: string;
            /** Country. */
            pais?: string;
          }>;
          /** Tax registrations to update. */
          inscricoes?: Array<{
            /** State tax registration status. */
            indicador_inscricao_estadual?: "NAO CONTRIBUINTE" | "CONTRIBUINTE" | "ISENTO";
            /** State registration. */
            inscricao_estadual?: string;
            /** Municipal registration. */
            inscricao_municipal?: string;
            /** SUFRAMA registration. */
            inscricao_suframa?: string;
          }>;
          /** Person name. */
          nome?: string;
          /** Trading name. */
          nome_empresa?: string;
          /** Notes. */
          observacao?: string;
          /** Whether the person uses the Simples Nacional tax regime. */
          optante_simples_nacional?: boolean;
          /** Person profiles. */
          perfis?: Array<{
            /** Customer, supplier, or carrier profile. */
            tipo_perfil: "Cliente" | "Fornecedor" | "Transportadora";
          }>;
          /** Identity document or foreign identifier. */
          rg?: string;
          /** Mobile phone. */
          telefone_celular?: string;
          /** Business phone. */
          telefone_comercial?: string;
          /** Natural person, legal entity, or foreign person. */
          tipo_pessoa?: "Física" | "Jurídica" | "Estrangeira";
        };
      };
      output: {
        /** Whether the operation succeeded. */
        success: boolean;
      };
    };
    /** Update product in Conta Azul. */
    "conta_azul.update_product": {
      input: {
        /** ID. */
        id: string;
        /** Fields to update. */
        body: {
          /** CEST tax classification. */
          cest?: number;
          /** EAN barcode. */
          codigo_ean?: string;
          /** SKU code. */
          codigo_sku?: string;
          /** NCM tax classification. */
          ncm?: number;
          /** Name. */
          nome?: string;
          /** Gross weight in kilograms. */
          peso_bruto?: number;
          /**
           * Net weight in kilograms.
           * @minimum 0
           */
          peso_liquido?: number;
          /** Unit of measure. */
          unidade_medida?: number;
          /**
           * Sale price.
           * @minimum 0
           */
          valor_venda?: number;
        };
      };
      output: {
        /** Whether the operation succeeded. */
        success: boolean;
      };
    };
    /** Update sale in Conta Azul. */
    "conta_azul.update_sale": {
      input: {
        /** ID. */
        id: string;
        /** Fields to update. */
        body: {
          /**
           * Customer ID.
           * @format uuid
           */
          id_cliente: string;
          /**
           * Salesperson ID.
           * @format uuid
           */
          id_vendedor?: string;
          /** Number. */
          numero: number;
          /**
           * Sale date.
           * @format date
           */
          data_venda: string;
          /** State. */
          situacao: "EM_ANDAMENTO" | "APROVADO" | "FATURADO" | "CANCELADO";
          /** Notes. */
          observacoes?: string;
          /** Payment and tax invoice notes. */
          observacoes_pagamento?: string;
          /**
           * Operation nature ID.
           * @format uuid
           */
          id_natureza_operacao?: string;
          /** Current resource version for optimistic concurrency. */
          versao: number;
          /** Items. */
          itens: Array<{
            /** Description. */
            descricao?: string;
            /** Quantity. */
            quantidade: number;
            /** Amount. */
            valor: number;
            /**
             * ID.
             * @format uuid
             */
            id: string;
            /** Cost amount. */
            valor_custo?: number;
            /** Kit items. */
            itens_kit?: Array<{
              /**
               * Product ID.
               * @format uuid
               */
              id_produto: string;
              /**
               * Kit ID.
               * @format uuid
               */
              id_kit: string;
              /** Quantity. */
              quantidade: number;
              /** Amount. */
              valor: number;
            }>;
          }>;
          /** Amount breakdown. */
          composicao_de_valor?: {
            /** Freight amount. */
            frete?: number;
            /** Discount. */
            desconto?: {
              /** Type. */
              tipo: "PORCENTAGEM" | "VALOR";
              /** Amount. */
              valor: number;
            };
          };
          /** Payment terms. */
          condicao_pagamento: {
            /** Payment type. */
            tipo_pagamento?: "BOLETO_BANCARIO" | "CARTAO_CREDITO" | "CARTAO_DEBITO" | "CARTEIRA_DIGITAL" | "CASHBACK" | "CHEQUE" | "CREDITO_LOJA" | "CREDITO_VIRTUAL" | "DEPOSITO_BANCARIO" | "DINHEIRO" | "OUTRO" | "DEBITO_AUTOMATICO" | "LINK_PAGAMENTO" | "PIX_PAGAMENTO_INSTANTANEO" | "COBRANCA_PIX" | "PROGRAMA_FIDELIDADE" | "SEM_PAGAMENTO" | "TRANSFERENCIA_BANCARIA" | "VALE_ALIMENTACAO" | "VALE_COMBUSTIVEL" | "VALE_PRESENTE" | "VALE_REFEICAO";
            /**
             * Financial account ID.
             * @format uuid
             */
            id_conta_financeira?: string;
            /** Payment terms option. */
            opcao_condicao_pagamento: string;
            /** Payment transaction identifier (NSU). */
            nsu?: string;
            /** Installments. */
            parcelas: Array<{
              /**
               * Due date.
               * @format date
               */
              data_vencimento: string;
              /** Amount. */
              valor: number;
              /** Description. */
              descricao?: string;
            }>;
          };
        };
      };
      output: {
        /** ID. */
        id?: string;
        /** Legacy ID. */
        id_legado?: number;
        [key: string]: unknown;
      };
    };
    /** Update selected service details. */
    "conta_azul.update_service": {
      input: {
        /**
         * Service ID.
         * @minLength 1
         */
        id: string;
        /** Service fields to update. */
        body: {
          /**
           * Service code.
           * @maxLength 20
           */
          codigo?: string;
          /**
           * Service cost.
           * @minimum 0
           */
          custo?: number;
          /**
           * Service description.
           * @maxLength 100
           */
          descricao?: string;
          /**
           * Service price.
           * @minimum 0
           */
          preco?: number;
          /** Provided services, purchased services, or both. */
          tipo_servico?: "PRESTADO" | "TOMADO" | "AMBOS";
        };
      };
      output: {
        /** Whether the operation succeeded. */
        success: boolean;
      };
    };
    /** Update settlement in Conta Azul. */
    "conta_azul.update_settlement": {
      input: {
        /** ID. */
        id: string;
        /** Fields to update. */
        body: {
          /** Amount breakdown. */
          composicao_valor?: {
            /**
             * Discount.
             * @minimum 0
             */
            desconto?: number;
            /**
             * Interest.
             * @minimum 0
             */
            juros?: number;
            /**
             * Penalty.
             * @minimum 0
             */
            multa?: number;
            /**
             * Fee.
             * @minimum 0
             */
            taxa?: number;
            /**
             * Gross amount.
             * @minimum 0
             */
            valor_bruto?: number;
          };
          /** Financial account ID. */
          conta_financeira?: string;
          /** Payment date. */
          data_pagamento?: string;
          /** Payment method. */
          metodo_pagamento?: "BOLETO_BANCARIO" | "CARTAO_CREDITO" | "CARTAO_DEBITO" | "DINHEIRO" | "CHEQUE" | "TRANSFERENCIA_BANCARIA" | "OUTRO" | "CARTEIRA_DIGITAL" | "CASHBACK" | "CREDITO_LOJA" | "CREDITO_VIRTUAL" | "DEPOSITO_BANCARIO" | "PIX_PAGAMENTO_INSTANTANEO" | "PROGRAMA_FIDELIDADE" | "SEM_PAGAMENTO" | "VALE_ALIMENTACAO" | "VALE_COMBUSTIVEL" | "VALE_PRESENTE" | "VALE_REFEICAO" | "PIX_COBRANCA" | "DEBITO_AUTOMATICO" | "CARTAO_CREDITO_VIA_LINK";
          /** Payment transaction identifier (NSU). */
          nsu?: string;
          /** Notes. */
          observacao?: string;
          /** Current resource version for optimistic concurrency. */
          versao: number;
        };
      };
      output: {
        /** Amount breakdown. */
        composicao_valor?: Record<string, unknown>;
        /** Financial account ID. */
        conta_financeira?: string;
        /** Payment date. */
        data_pagamento?: string;
        /** ID. */
        id?: string;
        /** Payment method. */
        metodo_pagamento?: "BOLETO_BANCARIO" | "CARTAO_CREDITO" | "CARTAO_DEBITO" | "DINHEIRO" | "CHEQUE" | "TRANSFERENCIA_BANCARIA" | "OUTRO" | "CARTEIRA_DIGITAL" | "CASHBACK" | "CREDITO_LOJA" | "CREDITO_VIRTUAL" | "DEPOSITO_BANCARIO" | "PIX_PAGAMENTO_INSTANTANEO" | "PROGRAMA_FIDELIDADE" | "SEM_PAGAMENTO" | "VALE_ALIMENTACAO" | "VALE_COMBUSTIVEL" | "VALE_PRESENTE" | "VALE_REFEICAO" | "PIX_COBRANCA" | "DEBITO_AUTOMATICO" | "CARTAO_CREDITO_VIA_LINK";
        /** Payment transaction identifier (NSU). */
        nsu?: string;
        /** Notes. */
        observacao?: string;
        /** Current resource version for optimistic concurrency. */
        versao?: number;
        [key: string]: unknown;
      };
    };
  }
}
