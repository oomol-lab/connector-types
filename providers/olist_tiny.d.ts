import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Record costs for every variant of a product. */
    "olist_tiny.add_all_variant_costs": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /** Cost entry. */
        body: {
          /** Cost price. */
          precoCusto: number;
          /** Average cost. */
          custoMedio: number;
        };
      };
      output: {
        /** Records. */
        items: Array<Record<string, unknown>>;
      };
    };
    /** Record costs for multiple products. */
    "olist_tiny.add_bulk_product_costs": {
      input: {
        /** Cost entries. */
        body: Array<{
          /** Cost price. */
          precoCusto: number;
          /** Average cost. */
          custoMedio: number;
          /** Cost date. */
          data?: string | null;
          /** Current balance. */
          saldoAtual?: number | null;
          /** Prior balance. */
          saldoAnterior?: number | null;
          /** Recoverable taxes. */
          impostosRecuperaveis?: number | null;
          /** Sale price. */
          precoVenda?: number | null;
          /** Product ID. */
          idProduto: number;
        }>;
      };
      output: {
        /** Records. */
        items: Array<Record<string, unknown>>;
      };
    };
    /** Add CRM topic markers. */
    "olist_tiny.add_crm_markers": {
      input: {
        /**
         * Resource ID for idAssunto.
         * @minimum 1
         */
        idAssunto: number;
        /** Markers. */
        body: Array<{
          /** Description. */
          descricao: string;
          /** Color (#RRGGBB). */
          cor?: string | null;
        }>;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Add invoice markers. */
    "olist_tiny.add_invoice_markers": {
      input: {
        /**
         * Resource ID for idNota.
         * @minimum 1
         */
        idNota: number;
        /** Markers. */
        body: Array<{
          /** Description. */
          descricao?: string | null;
        }>;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Add order markers. */
    "olist_tiny.add_order_markers": {
      input: {
        /**
         * Resource ID for idPedido.
         * @minimum 1
         */
        idPedido: number;
        /** Markers. */
        body: Array<{
          /** Description. */
          descricao?: string | null;
        }>;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Add payable markers. */
    "olist_tiny.add_payable_markers": {
      input: {
        /**
         * Resource ID for idContaPagar.
         * @minimum 1
         */
        idContaPagar: number;
        /** Markers. */
        body: Array<{
          /** Description. */
          descricao?: string | null;
        }>;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Add product images or attachments by URL. */
    "olist_tiny.add_product_attachments": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /** Up to ten imported and ten external attachments. */
        body: Array<{
          /** Attachment URL. */
          url?: string | null;
          /** Keep an external link instead of importing the file. */
          externo?: boolean;
        }>;
      };
      output: {
        /** Records. */
        items: Array<{
          /** Attachment ID. */
          id?: number | null;
          /** Attachment URL. */
          url?: string | null;
          /** External link. */
          externo?: boolean | null;
          [key: string]: unknown;
        }>;
      };
    };
    /** Record product costs. */
    "olist_tiny.add_product_costs": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /** Cost entries. */
        body: Array<{
          /** Cost price. */
          precoCusto: number;
          /** Average cost. */
          custoMedio: number;
          /** Cost date. */
          data?: string | null;
          /** Current balance. */
          saldoAtual?: number | null;
          /** Prior balance. */
          saldoAnterior?: number | null;
          /** Recoverable taxes. */
          impostosRecuperaveis?: number | null;
          /** Sale price. */
          precoVenda?: number | null;
        }>;
      };
      output: {
        /** Records. */
        items: Array<Record<string, unknown>>;
      };
    };
    /** Assign product tags. */
    "olist_tiny.add_product_tags": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /** Tags. */
        body: Array<{
          /** Tag ID. */
          idTag?: number;
          /** Name. */
          nome?: string;
          /** Tag group name. */
          nomeGrupoTag?: string;
          /** Tag group ID. */
          idGrupoTag?: number;
        }>;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Add purchase order markers. */
    "olist_tiny.add_purchase_order_markers": {
      input: {
        /**
         * Resource ID for idOrdemCompra.
         * @minimum 1
         */
        idOrdemCompra: number;
        /** Markers. */
        body: Array<{
          /** Description. */
          descricao?: string | null;
        }>;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Add quote markers. */
    "olist_tiny.add_quote_markers": {
      input: {
        /**
         * Resource ID for idOrcamento.
         * @minimum 1
         */
        idOrcamento: number;
        /** Markers. */
        body: Array<{
          /** Description. */
          descricao?: string | null;
        }>;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Add receivable markers. */
    "olist_tiny.add_receivable_markers": {
      input: {
        /**
         * Resource ID for idContaReceber.
         * @minimum 1
         */
        idContaReceber: number;
        /** Markers. */
        body: Array<{
          /** Description. */
          descricao?: string | null;
        }>;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Add service order markers. */
    "olist_tiny.add_service_order_markers": {
      input: {
        /**
         * Resource ID for idOrdemServico.
         * @minimum 1
         */
        idOrdemServico: number;
        /** Markers. */
        body: Array<{
          /** Description. */
          descricao?: string | null;
        }>;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Add sources to a shipment group. */
    "olist_tiny.add_shipment_sources": {
      input: {
        /**
         * Resource ID for idAgrupamento.
         * @minimum 1
         */
        idAgrupamento: number;
        /** Request body. */
        body: {
          /** Sales orders. */
          idsPedidos?: Array<number>;
          /** Invoices. */
          idsNotasFiscais?: Array<number>;
          /** Shipments. */
          idsExpedicoes?: Array<number>;
          /** Individual packages. */
          objetosAvulsos?: Array<Record<string, unknown>>;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Record variant costs. */
    "olist_tiny.add_variant_costs": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /**
         * Resource ID for idVariacao.
         * @minimum 1
         */
        idVariacao: number;
        /** Cost entries. */
        body: Array<{
          /** Cost price. */
          precoCusto: number;
          /** Average cost. */
          custoMedio: number;
          /** Cost date. */
          data?: string | null;
          /** Current balance. */
          saldoAtual?: number | null;
          /** Prior balance. */
          saldoAnterior?: number | null;
          /** Recoverable taxes. */
          impostosRecuperaveis?: number | null;
          /** Sale price. */
          precoVenda?: number | null;
        }>;
      };
      output: {
        /** Records. */
        items: Array<Record<string, unknown>>;
      };
    };
    /** Record a stocktake, receipt or issue for a product. */
    "olist_tiny.adjust_stock": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /** Request body. */
        body: {
          /** Warehouse. */
          deposito?: {
            /** Record ID. */
            id: number;
          };
          /** B stocktake, E receipt, S issue. */
          tipo: "B" | "E" | "S";
          /** Movement date. */
          data?: string | null;
          /** Quantity. */
          quantidade: number;
          /** Unit price. */
          precoUnitario: number;
          /** Notes. */
          observacoes?: string | null;
        };
      };
      output: {
        /** Movement ID. */
        idLancamento?: number;
        [key: string]: unknown;
      };
    };
    /** Archive or restore a CRM topic. */
    "olist_tiny.archive_crm_topic": {
      input: {
        /**
         * Resource ID for idAssunto.
         * @minimum 1
         */
        idAssunto: number;
        /** Request body. */
        body: {
          /** Archived. */
          arquivado: boolean;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Remove all markers from a CRM topic. */
    "olist_tiny.clear_crm_markers": {
      input: {
        /**
         * Resource ID for idAssunto.
         * @minimum 1
         */
        idAssunto: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Remove all invoice markers. */
    "olist_tiny.clear_invoice_markers": {
      input: {
        /**
         * Resource ID for idNota.
         * @minimum 1
         */
        idNota: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Remove all order markers. */
    "olist_tiny.clear_order_markers": {
      input: {
        /**
         * Resource ID for idPedido.
         * @minimum 1
         */
        idPedido: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Remove all payable markers. */
    "olist_tiny.clear_payable_markers": {
      input: {
        /**
         * Resource ID for idContaPagar.
         * @minimum 1
         */
        idContaPagar: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Remove all tags from a product. */
    "olist_tiny.clear_product_tags": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Remove all purchase order markers. */
    "olist_tiny.clear_purchase_order_markers": {
      input: {
        /**
         * Resource ID for idOrdemCompra.
         * @minimum 1
         */
        idOrdemCompra: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Remove all quote markers. */
    "olist_tiny.clear_quote_markers": {
      input: {
        /**
         * Resource ID for idOrcamento.
         * @minimum 1
         */
        idOrcamento: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Remove all receivable markers. */
    "olist_tiny.clear_receivable_markers": {
      input: {
        /**
         * Resource ID for idContaReceber.
         * @minimum 1
         */
        idContaReceber: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Remove all service order markers. */
    "olist_tiny.clear_service_order_markers": {
      input: {
        /**
         * Resource ID for idOrdemServico.
         * @minimum 1
         */
        idOrdemServico: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Complete dispatch for a shipment group. */
    "olist_tiny.complete_dispatch": {
      input: {
        /**
         * Resource ID for idAgrupamento.
         * @minimum 1
         */
        idAgrupamento: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Create a sales order from a quote. */
    "olist_tiny.convert_quote_to_order": {
      input: {
        /**
         * Resource ID for idOrcamento.
         * @minimum 1
         */
        idOrcamento: number;
      };
      output: {
        /** Record ID. */
        id?: number;
        /** Sales order number. */
        numeroPedido?: string;
        [key: string]: unknown;
      };
    };
    /** Convert a service into a product. */
    "olist_tiny.convert_service_to_product": {
      input: {
        /**
         * Resource ID for idServico.
         * @minimum 1
         */
        idServico: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Create a brand. */
    "olist_tiny.create_brand": {
      input: {
        /** Brand. */
        body: {
          /** Description. */
          descricao: string;
        };
      };
      output: {
        /** Record ID. */
        id?: number;
        [key: string]: unknown;
      };
    };
    /** Record a cash inflow, outflow or balance. */
    "olist_tiny.create_cash_entry": {
      input: {
        /** Request body. */
        body: {
          /** Memo. */
          historico: string;
          /** Date (YYYY-MM-DD). */
          data: string;
          /** Accounting month (YYYY-MM). */
          dataCompetencia?: string | null;
          /** Amount. */
          valor: number;
          /** D outflow, C inflow, S balance. */
          tipo: "D" | "C" | "S";
          /** Request body. */
          categoria?: {
            /** Category ID. */
            id?: number | null;
          };
          /** Account. */
          conta?: {
            /** Record ID. */
            id: number;
          };
          /** Request body. */
          contato?: {
            /** Contact ID. */
            id?: number | null;
          };
          /**
           * Attachments.
           * @maxItems 10
           */
          anexos?: Array<{
            /** Attachment URL. */
            url?: string | null;
          }> | null;
          /** Markers. */
          marcadores?: Array<{
            /** Description. */
            descricao?: string | null;
          }> | null;
        };
      };
      output: {
        /** Record ID. */
        id?: number;
        [key: string]: unknown;
      };
    };
    /** Create a category with optional child categories. */
    "olist_tiny.create_category": {
      input: {
        /** Request body. */
        body: {
          /** Description. */
          descricao: string;
          /** Parent category ID. */
          idCategoriaPai?: number | null;
          /** Child categories. */
          filhas?: Array<Record<string, unknown>>;
        };
      };
      output: {
        /** Record ID. */
        id?: number;
        [key: string]: unknown;
      };
    };
    /** Create a customer or supplier. */
    "olist_tiny.create_contact": {
      input: {
        /** Request body. */
        body: {
          /** Name. */
          nome?: string | null;
          /** Code. */
          codigo?: string | null;
          /** Trading name. */
          fantasia?: string | null;
          /** Person type. */
          tipoPessoa?: "J" | "F" | "E" | "X" | null;
          /** Brazilian CPF or CNPJ. */
          cpfCnpj?: string | null;
          /** State registration. */
          inscricaoEstadual?: string | null;
          /** Identity document. */
          rg?: string | null;
          /** Phone number. */
          telefone?: string | null;
          /** Mobile number. */
          celular?: string | null;
          /** Email. */
          email?: string | null;
          /** Request body. */
          endereco?: {
            /** Street. */
            endereco?: string | null;
            /** Street number. */
            numero?: string | null;
            /** Address complement. */
            complemento?: string | null;
            /** District. */
            bairro?: string | null;
            /** City. */
            municipio?: string | null;
            /** Postal code. */
            cep?: string | null;
            /** State. */
            uf?: string | null;
            /** Country. */
            pais?: string | null;
          };
          /** B active, A with system access, I inactive, E deleted. */
          situacao?: "B" | "A" | "I" | "E" | null;
          /** Request body. */
          enderecoCobranca?: {
            /** Street. */
            endereco?: string | null;
            /** Street number. */
            numero?: string | null;
            /** Address complement. */
            complemento?: string | null;
            /** District. */
            bairro?: string | null;
            /** City. */
            municipio?: string | null;
            /** Postal code. */
            cep?: string | null;
            /** State. */
            uf?: string | null;
            /** Country. */
            pais?: string | null;
          };
          /** Municipal registration. */
          inscricaoMunicipal?: string | null;
          /** Phone number. */
          telefoneAdicional?: string | null;
          /** Invoice email. */
          emailNfe?: string | null;
          /** Website. */
          site?: string | null;
          /**
           * Tax regime.
           * @minimum 1
           * @maximum 4
           */
          regimeTributario?: number | null;
          /**
           * Marital status.
           * @minimum 1
           * @maximum 5
           */
          estadoCivil?: number | null;
          /** Occupation. */
          profissao?: string | null;
          /** Sex. */
          sexo?: "masculino" | "feminino" | null;
          /** Birth date. */
          dataNascimento?: string | null;
          /** Birthplace. */
          naturalidade?: string | null;
          /** Father's name. */
          nomePai?: string | null;
          /** Mother's name. */
          nomeMae?: string | null;
          /** Father's CPF. */
          cpfPai?: string | null;
          /** Mother's CPF. */
          cpfMae?: string | null;
          /** Credit limit. */
          limiteCredito?: number | null;
          /** Notes. */
          observacoes?: string | null;
          /** Notes. */
          observacoesDoContato?: string | null;
          /** Salesperson. */
          vendedor?: {
            /** Record ID. */
            id: number;
          };
          /** ERP record. */
          naturezaOperacao?: Record<string, unknown>;
          /** Contact types. */
          tipos?: Array<number> | null;
          /** Contact people. */
          contatos?: Array<{
            /** Name. */
            nome?: string | null;
            /** Phone number. */
            telefone?: string | null;
            /** Extension. */
            ramal?: string | null;
            /** Email. */
            email?: string | null;
            /** Department. */
            setor?: string | null;
          }> | null;
        };
      };
      output: {
        /** Record ID. */
        id?: number;
        [key: string]: unknown;
      };
    };
    /** Add a person to a contact. */
    "olist_tiny.create_contact_person": {
      input: {
        /**
         * Resource ID for idContato.
         * @minimum 1
         */
        idContato: number;
        /** Request body. */
        body: {
          /** Name. */
          nome?: string | null;
          /** Phone number. */
          telefone?: string | null;
          /** Extension. */
          ramal?: string | null;
          /** Email. */
          email?: string | null;
          /** Department. */
          setor?: string | null;
        };
      };
      output: {
        /** Record ID. */
        id?: number;
        [key: string]: unknown;
      };
    };
    /** Schedule a CRM activity. */
    "olist_tiny.create_crm_activity": {
      input: {
        /**
         * Resource ID for idAssunto.
         * @minimum 1
         */
        idAssunto: number;
        /** Request body. */
        body: {
          /** Activity scheduling type. */
          tipoData?: "D" | "Q" | "E" | "N" | null;
          /** Date. */
          data?: string | null;
          /** Assigned user ID. */
          idUsuarioResponsavel?: number | null;
          /** Description. */
          descricao: string;
          /** Creation date. */
          dataCriacao?: string | null;
        };
      };
      output: {
        /** Activity ID. */
        idAcao?: number;
        [key: string]: unknown;
      };
    };
    /** Add a note to a CRM topic. */
    "olist_tiny.create_crm_note": {
      input: {
        /**
         * Resource ID for idAssunto.
         * @minimum 1
         */
        idAssunto: number;
        /** Request body. */
        body: {
          /** Note. */
          anotacao: string;
          /** User ID. */
          idUsuario?: number | null;
          /** Date. */
          data?: string | null;
        };
      };
      output: {
        /** Record ID. */
        id?: number;
        [key: string]: unknown;
      };
    };
    /** Create a CRM stage. */
    "olist_tiny.create_crm_stage": {
      input: {
        /** Request body. */
        body: {
          /** Description. */
          descricao: string;
          /** Display order. */
          ordem?: number | null;
        };
      };
      output: {
        /** Record ID. */
        id?: number;
        [key: string]: unknown;
      };
    };
    /** Create a CRM topic for a contact. */
    "olist_tiny.create_crm_topic": {
      input: {
        /** Request body. */
        body: {
          /** Contact person ID. */
          idPessoaContato?: number | null;
          /** Description. */
          descricao?: string | null;
          /** Stage ID. */
          idEstagio?: number | null;
          /** Contact ID. */
          idContato: number;
          /** Date. */
          data?: string | null;
        };
      };
      output: {
        /** Record ID. */
        id?: number;
        [key: string]: unknown;
      };
    };
    /** Create a sales order, optionally with payment and shipping details. */
    "olist_tiny.create_order": {
      input: {
        /** Request body. */
        body: {
          /** Expected date. */
          dataPrevista?: string | null;
          /** Shipping time (YYYY-MM-DD HH:mm:ss). */
          dataEnvio?: string | null;
          /** Notes. */
          observacoes?: string | null;
          /** Internal notes. */
          observacoesInternas?: string | null;
          /** Integrated payments. */
          pagamentosIntegrados?: Array<Record<string, unknown>>;
          /** Request body. */
          naturezaOperacao?: {
            /** Fiscal operation ID. */
            id?: number | null;
          };
          /** 0 open, 1 invoiced, 2 cancelled, 3 approved, 4 preparing, 5 shipped, 6 delivered, 7 ready, 8 incomplete, 9 undelivered, 10 returning. */
          situacao?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | null;
          /** Date (YYYY-MM-DD). */
          data?: string | null;
          /** Delivery date. */
          dataEntrega?: string | null;
          /** Purchase order number. */
          numeroOrdemCompra?: string | null;
          /** Discount. */
          valorDesconto?: number | null;
          /** Freight. */
          valorFrete?: number | null;
          /** Other expenses. */
          valorOutrasDespesas?: number | null;
          /** Contact ID. */
          idContato?: number | null;
          /** Request body. */
          listaPreco?: {
            /** Price list ID. */
            id?: number | null;
          };
          /** Salesperson. */
          vendedor?: {
            /** Record ID. */
            id: number;
          };
          /** Delivery address. */
          enderecoEntrega?: Record<string, unknown>;
          /** End customer. */
          consumidorFinal?: Record<string, unknown>;
          /** Request body. */
          ecommerce?: {
            /** Store ID. */
            id?: number | null;
            /** Online store order number. */
            numeroPedidoEcommerce?: string | null;
          };
          /** Carrier. */
          transportador?: {
            /** Tracking code. */
            codigoRastreamento?: string | null;
            /** Tracking URL. */
            urlRastreamento?: string | null;
            /** Shipping method. */
            formaEnvio?: {
              /** Record ID. */
              id: number;
            };
            /** Freight method. */
            formaFrete?: {
              /** Record ID. */
              id: number;
            };
            [key: string]: unknown;
          };
          /** Intermediary. */
          intermediador?: Record<string, unknown>;
          /** Warehouse. */
          deposito?: {
            /** Record ID. */
            id: number;
          };
          /** Request body. */
          pagamento?: {
            /** Installments. */
            parcelas?: Array<{
              /** Days. */
              dias?: number | null;
              /** Date (YYYY-MM-DD). */
              data?: string | null;
              /** Amount. */
              valor?: number | null;
              /** Notes. */
              observacoes?: string | null;
              [key: string]: unknown;
            }> | null;
            /** ERP record. */
            categoria?: Record<string, unknown>;
            /** ERP record. */
            formaRecebimento?: Record<string, unknown>;
            /** ERP record. */
            meioPagamento?: Record<string, unknown>;
          };
          /** Order lines. */
          itens?: Array<{
            /** Product reference. */
            produto?: {
              /** Record ID. */
              id: number;
              /** Product or service. */
              tipo?: "P" | "S" | null;
            };
            /** Quantity. */
            quantidade?: number | null;
            /** Unit price. */
            valorUnitario?: number | null;
            /** Notes. */
            infoAdicional?: string | null;
          }>;
        };
      };
      output: {
        /** Record ID. */
        id?: number;
        /** Sales order number. */
        numeroPedido?: string;
        [key: string]: unknown;
      };
    };
    /** Create an account payable. */
    "olist_tiny.create_payable": {
      input: {
        /** Request body. */
        body: {
          /** Date (YYYY-MM-DD). */
          data?: string | null;
          /** Due date (YYYY-MM-DD). */
          dataVencimento: string;
          /** Amount. */
          valor: number;
          /** Document number. */
          numeroDocumento?: string | null;
          /** Request body. */
          contato: {
            /** Contact ID. */
            id?: number | null;
          };
          /** Memo. */
          historico?: string | null;
          /** Request body. */
          categoria?: {
            /** Category ID. */
            id?: number | null;
          };
          /** Accounting month (YYYY-MM). */
          dataCompetencia?: string | null;
          /** Once, weekly, fortnightly, monthly, quarterly, semiannual, annual or installments. */
          ocorrencia?: "U" | "W" | "Q" | "M" | "T" | "S" | "A" | "P" | null;
          /** Due day. */
          diaVencimento?: number | null;
          /** Installment count. */
          quantidadeParcelas?: number | null;
          /** Due weekday. */
          diaSemanaVencimento?: number | null;
          /** Payment method code. */
          formaPagamento?: 0 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 10 | 12 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | null;
        };
      };
      output: {
        /** Record ID. */
        id?: number;
        [key: string]: unknown;
      };
    };
    /** Create a price list. */
    "olist_tiny.create_price_list": {
      input: {
        /** Request body. */
        body: {
          /** Description. */
          descricao?: string | null;
          /** Markup or discount. */
          acrescimoDesconto?: number | null;
          /** Price exceptions. */
          itens?: Array<{
            /** Product ID. */
            idProduto?: number | null;
            /** Price. */
            preco?: number | null;
            /** Promotional price. */
            precoPromocional?: number | null;
          }>;
        };
      };
      output: {
        /** Record ID. */
        id?: number;
        [key: string]: unknown;
      };
    };
    /** Create a product, kit or manufactured item with its pricing and stock. */
    "olist_tiny.create_product": {
      input: {
        /** Product to create. */
        body: (unknown) & (unknown) & (unknown);
      };
      output: {
        /** Record ID. */
        id?: number;
        /** Product code. */
        codigo?: string;
        /** Description. */
        descricao?: string;
        /** Variants. */
        variacoes?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Create a purchase order for a supplier. */
    "olist_tiny.create_purchase_order": {
      input: {
        /** Request body. */
        body: {
          /** Date (YYYY-MM-DD). */
          data?: string | null;
          /** Expected date. */
          dataPrevista?: string | null;
          /** Discount. */
          desconto?: number | null;
          /** Terms. */
          condicao?: string | null;
          /** Notes. */
          observacoes?: string | null;
          /** Internal notes. */
          observacoesInternas?: string | null;
          /** Freight payer. */
          fretePorConta?: "R" | "D" | "T" | "3" | "4" | "S" | null;
          /** Carrier. */
          transportador?: string | null;
          /** Installments. */
          parcelas?: Array<Record<string, unknown>>;
          /** Request body. */
          contato: {
            /** Contact ID. */
            id?: number | null;
          };
          /** ERP record. */
          categoria?: Record<string, unknown>;
          /** Freight. */
          frete?: number | null;
          /** Purchase lines. */
          itens?: Array<{
            /** ERP record. */
            produto?: Record<string, unknown>;
            /** Quantity. */
            quantidade?: number | null;
            /** Amount. */
            valor?: number | null;
            /** Notes. */
            informacoesAdicionais?: string | null;
            /** IPI rate. */
            aliquotaIPI?: number | null;
            /** ICMS amount. */
            valorICMS?: number | null;
          }>;
        };
      };
      output: {
        /** Record ID. */
        id?: number;
        /** Sales order number. */
        numeroPedido?: string;
        [key: string]: unknown;
      };
    };
    /** Create a sales quote. */
    "olist_tiny.create_quote": {
      input: {
        /** Request body. */
        body: {
          /** Request body. */
          contato?: {
            /** Contact ID. */
            id?: number | null;
          };
          /** Date (YYYY-MM-DD). */
          data?: string | null;
          /** Notes. */
          observacao?: string | null;
          /** Introduction. */
          introducao?: string | null;
          /** ERP record. */
          assinatura?: Record<string, unknown>;
          /** Next contact date. */
          dataProximoContato?: string | null;
          /** Request body. */
          listaPreco?: {
            /** Price list ID. */
            id?: number | null;
          };
          /** ERP record. */
          naturezaOperacao?: Record<string, unknown>;
          /** Salesperson. */
          vendedor?: {
            /** Record ID. */
            id: number;
          };
          /** ERP record. */
          enderecoAlternativo?: Record<string, unknown>;
          /** ERP record. */
          transportador?: Record<string, unknown>;
          /** ERP record. */
          condicoesComerciais?: Record<string, unknown>;
          /** ERP record. */
          condicoesGerais?: Record<string, unknown>;
          /** Quote lines. */
          itens?: Array<{
            /** ERP record. */
            produto?: Record<string, unknown>;
            /** Quantity. */
            quantidade?: number;
            /** Unit price. */
            valorUnitario?: string;
            /** Notes. */
            descrComplementarOrc?: string | null;
            /** Availability lead time. */
            prazoDisponibilidade?: number | null;
          }>;
          /** ERP record. */
          extras?: Record<string, unknown>;
          /** Request body. */
          anexo?: {
            /** Attachment URL. */
            url?: string | null;
          };
        };
      };
      output: {
        /** Record ID. */
        id?: number;
        [key: string]: unknown;
      };
    };
    /** Create an account receivable. */
    "olist_tiny.create_receivable": {
      input: {
        /** Request body. */
        body: {
          /** Date (YYYY-MM-DD). */
          data?: string | null;
          /** Due date (YYYY-MM-DD). */
          dataVencimento: string;
          /** Amount. */
          valor: number;
          /** Document number. */
          numeroDocumento?: string | null;
          /** Request body. */
          contato: {
            /** Contact ID. */
            id?: number | null;
          };
          /** Memo. */
          historico?: string | null;
          /** Request body. */
          categoria?: {
            /** Category ID. */
            id?: number | null;
          };
          /** Accounting month (YYYY-MM). */
          dataCompetencia?: string | null;
          /** Once, weekly, fortnightly, monthly, quarterly, semiannual, annual or installments. */
          ocorrencia?: "U" | "W" | "Q" | "M" | "T" | "S" | "A" | "P" | null;
          /** Due day. */
          diaVencimento?: number | null;
          /** Installment count. */
          quantidadeParcelas?: number | null;
          /** Due weekday. */
          diaSemanaVencimento?: number | null;
          /** Receipt method ID. */
          formaRecebimento?: number | null;
        };
      };
      output: {
        /** Record ID. */
        id?: number;
        [key: string]: unknown;
      };
    };
    /** Set a monthly sales target. */
    "olist_tiny.create_sales_target": {
      input: {
        /**
         * Resource ID for idVendedor.
         * @minimum 1
         */
        idVendedor: number;
        /** Request body. */
        body: {
          /** Target value. */
          valor: number;
          /** Notes. */
          observacoes?: string | null;
          /** Target month (YYYY-MM). */
          periodo: string;
        };
      };
      output: {
        /** Record ID. */
        id?: number;
        [key: string]: unknown;
      };
    };
    /** Create a service. */
    "olist_tiny.create_service": {
      input: {
        /** Request body. */
        body: {
          /** Code. */
          codigo?: string | null;
          /** Price. */
          preco?: number | null;
          /** Unit. */
          unidade?: string | null;
          /** Active, inactive or deleted. */
          situacao?: "A" | "I" | "E" | null;
          /** SPED item type. */
          tipoItemSped?: "00" | "01" | "02" | "03" | "04" | "05" | "06" | "07" | "08" | "09" | "10" | "99" | null;
          /** Service list code. */
          codigoListaServicos?: string | null;
          /** NBS code. */
          nbs?: string | null;
          /** Additional description. */
          descricaoComplementar?: string | null;
          /** Notes. */
          observacoes?: string | null;
          /** Name. */
          nome: string;
        };
      };
      output: {
        /** Record ID. */
        id?: number;
        [key: string]: unknown;
      };
    };
    /** Create a service order. */
    "olist_tiny.create_service_order": {
      input: {
        /** Request body. */
        body: {
          /** Request body. */
          cliente: {
            /** Contact ID. */
            id?: number | null;
          };
          /** Request body. */
          listaPreco?: {
            /** Price list ID. */
            id?: number | null;
          };
          /** Description. */
          descricao?: string | null;
          /** Final remarks. */
          consideracaoFinal?: string | null;
          /** Start date. */
          dataInicio?: string | null;
          /** Expected date. */
          dataPrevista?: string | null;
          /** Completion date. */
          dataConclusao?: string | null;
          /** Discount. */
          valorDesconto?: number | null;
          /** Notes. */
          observacao?: string | null;
          /** Internal notes. */
          observacaoInterna?: string | null;
          /** Service lines. */
          servicos?: Array<{
            /** Request body. */
            servico?: {
              /** Service ID. */
              id?: number | null;
            };
            /** Quantity. */
            quantidade?: number | null;
            /** Unit price. */
            valorUnitario?: number | null;
            /** Discount percent. */
            porcentagemDesconto?: number | null;
            /** Include in quote. */
            orcar?: boolean;
          }> | null;
          /** ERP record. */
          vendedor?: Record<string, unknown>;
          /** Technician. */
          tecnico?: string | null;
          /** Markers. */
          marcadores?: Array<{
            /** Description. */
            descricao?: string | null;
          }> | null;
          /** Attachments. */
          anexos?: Array<{
            /** Attachment URL. */
            url?: string | null;
          }> | null;
          /** ERP record. */
          pagamento?: Record<string, unknown>;
          /** ERP record. */
          assistenciaTecnica?: Record<string, unknown>;
          /** Warehouse. */
          deposito?: {
            /** Record ID. */
            id: number;
          };
        };
      };
      output: {
        /** Record ID. */
        id?: number;
        [key: string]: unknown;
      };
    };
    /** Group orders, invoices, shipments or packages for dispatch. */
    "olist_tiny.create_shipment_group": {
      input: {
        /** Request body. */
        body: {
          /** Sales orders. */
          idsPedidos?: Array<number>;
          /** Invoices. */
          idsNotasFiscais?: Array<number>;
          /** Shipments. */
          idsExpedicoes?: Array<number>;
          /** Individual packages. */
          objetosAvulsos?: Array<Record<string, unknown>>;
        };
      };
      output: {
        /** Record ID. */
        id?: number;
        [key: string]: unknown;
      };
    };
    /** Create product tags. */
    "olist_tiny.create_tags": {
      input: {
        /** Tags. */
        body: Array<{
          /** Tag ID. */
          idTag?: number;
          /** Name. */
          nome?: string;
          /** Tag group name. */
          nomeGrupoTag?: string;
          /** Tag group ID. */
          idGrupoTag?: number;
        }>;
      };
      output: {
        /** Tags. */
        tags?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Add a product variant. */
    "olist_tiny.create_variant": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /** Request body. */
        body: {
          /** Stock keeping unit. */
          sku?: string;
          /** GTIN. */
          gtin?: string | null;
          /** Request body. */
          precos?: {
            /** Price. */
            preco?: number | null;
            /** Promotional price. */
            precoPromocional?: number | null;
          };
          /** Request body. */
          estoque?: {
            /** Opening stock. */
            inicial?: number | null;
          };
          /** Variant attributes. */
          grade?: Array<{
            /** Attribute name. */
            chave: string;
            /** Attribute value. */
            valor: string;
          }>;
        };
      };
      output: {
        /** Record ID. */
        id?: number;
        [key: string]: unknown;
      };
    };
    /** Delete a cash entry. */
    "olist_tiny.delete_cash_entry": {
      input: {
        /**
         * Resource ID for idLancamento.
         * @minimum 1
         */
        idLancamento: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Delete a category. */
    "olist_tiny.delete_category": {
      input: {
        /**
         * Resource ID for idCategoria.
         * @minimum 1
         */
        idCategoria: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Delete a contact person. */
    "olist_tiny.delete_contact_person": {
      input: {
        /**
         * Resource ID for idContato.
         * @minimum 1
         */
        idContato: number;
        /**
         * Resource ID for idPessoa.
         * @minimum 1
         */
        idPessoa: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Delete a CRM activity. */
    "olist_tiny.delete_crm_activity": {
      input: {
        /**
         * Resource ID for idAssunto.
         * @minimum 1
         */
        idAssunto: number;
        /**
         * Resource ID for idAcao.
         * @minimum 1
         */
        idAcao: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Delete a CRM note. */
    "olist_tiny.delete_crm_note": {
      input: {
        /**
         * Resource ID for idAssunto.
         * @minimum 1
         */
        idAssunto: number;
        /**
         * Resource ID for idAnotacao.
         * @minimum 1
         */
        idAnotacao: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Delete a CRM stage. */
    "olist_tiny.delete_crm_stage": {
      input: {
        /**
         * Resource ID for idEstagio.
         * @minimum 1
         */
        idEstagio: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Delete a CRM topic. */
    "olist_tiny.delete_crm_topic": {
      input: {
        /**
         * Resource ID for idAssunto.
         * @minimum 1
         */
        idAssunto: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Delete a product. Linked attachments are deleted by default. */
    "olist_tiny.delete_product": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /** Request body. */
        body?: {
          /** Delete linked attachments (defaults to true). */
          excluirAnexosVinculados?: boolean;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Delete a product cost entry. */
    "olist_tiny.delete_product_cost": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /**
         * Resource ID for idCusto.
         * @minimum 1
         */
        idCusto: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Delete a sales quote. */
    "olist_tiny.delete_quote": {
      input: {
        /**
         * Resource ID for idOrcamento.
         * @minimum 1
         */
        idOrcamento: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Delete a service. */
    "olist_tiny.delete_service": {
      input: {
        /**
         * Resource ID for idServico.
         * @minimum 1
         */
        idServico: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Delete a product variant. */
    "olist_tiny.delete_variant": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /**
         * Resource ID for idVariacao.
         * @minimum 1
         */
        idVariacao: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Delete a variant cost entry. */
    "olist_tiny.delete_variant_cost": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /**
         * Resource ID for idVariacao.
         * @minimum 1
         */
        idVariacao: number;
        /**
         * Resource ID for idCusto.
         * @minimum 1
         */
        idCusto: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Complete dispatch for up to ten orders and get label URLs. This may buy postage. Inspect each result for errors. */
    "olist_tiny.dispatch_orders": {
      input: {
        /** Request body. */
        body: {
          /**
           * Sales orders.
           * @minItems 1
           * @maxItems 10
           */
          idsPedidos: Array<number>;
        };
      };
      output: {
        /** Records. */
        itens?: Array<{
          /** Sales order ID. */
          idPedido?: number;
          /** Label URLs. */
          urls?: Array<string>;
          /** ERP record. */
          erro?: Record<string, unknown> | null;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Generate an invoice from an order. */
    "olist_tiny.generate_order_invoice": {
      input: {
        /**
         * Resource ID for idPedido.
         * @minimum 1
         */
        idPedido: number;
        /** Request body. */
        body: {
          /** 55 NF-e or 65 NFC-e. */
          modelo?: 55 | 65;
        };
      };
      output: {
        /** Record ID. */
        id?: number;
        [key: string]: unknown;
      };
    };
    /** Generate production orders from a sales order. */
    "olist_tiny.generate_production_order": {
      input: {
        /**
         * Resource ID for idPedido.
         * @minimum 1
         */
        idPedido: number;
        /** Request body. */
        body: {
          /** Production lines. */
          itens?: Array<{
            /** Product ID. */
            idProduto?: number | null;
            /** Quantity. */
            quantidade?: number | null;
          }>;
          /** Post stock. */
          lancarEstoque?: boolean;
          /** Generate related orders. */
          gerarOrdensRelacionadas?: boolean;
        };
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Generate a service invoice for a service order. */
    "olist_tiny.generate_service_invoice": {
      input: {
        /**
         * Resource ID for idOrdemServico.
         * @minimum 1
         */
        idOrdemServico: number;
      };
      output: {
        /** Record ID. */
        id?: number;
        [key: string]: unknown;
      };
    };
    /** Generate a fiscal invoice for a service order. */
    "olist_tiny.generate_service_order_invoice": {
      input: {
        /**
         * Resource ID for idOrdemServico.
         * @minimum 1
         */
        idOrdemServico: number;
      };
      output: {
        /** Record ID. */
        id?: number;
        [key: string]: unknown;
      };
    };
    /** Get a bank statement. */
    "olist_tiny.get_bank_statement": {
      input: {
        /**
         * Resource ID for idExtratoBancario.
         * @minimum 1
         */
        idExtratoBancario: number;
      };
      output: {
        /** Record ID. */
        id?: number;
        /** File name. */
        arquivo?: string;
        /** Records. */
        movimentacoes?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Get a cash entry. */
    "olist_tiny.get_cash_entry": {
      input: {
        /**
         * Resource ID for idLancamento.
         * @minimum 1
         */
        idLancamento: number;
      };
      output: {
        /** Record ID. */
        id?: number;
        /** Memo. */
        historico?: string;
        /** Date (YYYY-MM-DD). */
        data?: string;
        /** Amount. */
        valor?: number;
        /** D outflow, C inflow, S balance. */
        tipo?: "D" | "C" | "S" | null;
        [key: string]: unknown;
      };
    };
    /** Get a category and its children. */
    "olist_tiny.get_category": {
      input: {
        /**
         * Resource ID for idCategoria.
         * @minimum 1
         */
        idCategoria: number;
      };
      output: {
        /** Record ID. */
        id?: number;
        /** Description. */
        descricao?: string;
        /** Child categories. */
        filhas?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Get details of the connected ERP company. */
    "olist_tiny.get_company": {
      input: Record<string, never>;
      output: {
        /** Legal name. */
        razaoSocial?: string;
        /** Brazilian CPF or CNPJ. */
        cpfCnpj?: string;
        /** Trading name. */
        fantasia?: string;
        [key: string]: unknown;
      };
    };
    /** Get customer or supplier details. */
    "olist_tiny.get_contact": {
      input: {
        /**
         * Resource ID for idContato.
         * @minimum 1
         */
        idContato: number;
      };
      output: {
        /** Record ID. */
        id?: number;
        /** Name. */
        nome?: string | null;
        /** Code. */
        codigo?: string | null;
        /** Brazilian CPF or CNPJ. */
        cpfCnpj?: string | null;
        /** B active, A with system access, I inactive, E deleted. */
        situacao?: "B" | "A" | "I" | "E" | null;
        [key: string]: unknown;
      };
    };
    /** Get a contact person. */
    "olist_tiny.get_contact_person": {
      input: {
        /**
         * Resource ID for idContato.
         * @minimum 1
         */
        idContato: number;
        /**
         * Resource ID for idPessoa.
         * @minimum 1
         */
        idPessoa: number;
      };
      output: {
        /** Record ID. */
        id?: number | null;
        /** Name. */
        nome?: string | null;
        /** Phone number. */
        telefone?: string | null;
        /** Extension. */
        ramal?: string | null;
        /** Email. */
        email?: string | null;
        /** Department. */
        setor?: string | null;
        [key: string]: unknown;
      };
    };
    /** Get a CRM activity. */
    "olist_tiny.get_crm_activity": {
      input: {
        /**
         * Resource ID for idAssunto.
         * @minimum 1
         */
        idAssunto: number;
        /**
         * Resource ID for idAcao.
         * @minimum 1
         */
        idAcao: number;
      };
      output: {
        /** Record ID. */
        id?: number | null;
        /** Description. */
        descricao?: string | null;
        /** Completed. */
        acaoConcluida?: boolean | null;
        /** Date. */
        data?: string | null;
        [key: string]: unknown;
      };
    };
    /** Get a CRM stage. */
    "olist_tiny.get_crm_stage": {
      input: {
        /**
         * Resource ID for idEstagio.
         * @minimum 1
         */
        idEstagio: number;
      };
      output: {
        /** Record ID. */
        id?: number;
        /** Description. */
        descricao?: string;
        /** Display order. */
        ordem?: number | null;
        [key: string]: unknown;
      };
    };
    /** Get a CRM topic. */
    "olist_tiny.get_crm_topic": {
      input: {
        /**
         * Resource ID for idAssunto.
         * @minimum 1
         */
        idAssunto: number;
      };
      output: {
        /** Record ID. */
        id?: number;
        /** Subject. */
        assunto?: string;
        /** Starred. */
        estrela?: boolean;
        /** Archived. */
        arquivado?: boolean;
        [key: string]: unknown;
      };
    };
    /** Get shipping label URLs for a group. */
    "olist_tiny.get_group_labels": {
      input: {
        /**
         * Resource ID for idAgrupamento.
         * @minimum 1
         */
        idAgrupamento: number;
      };
      output: {
        /** Label URLs. */
        urls?: Array<string>;
        [key: string]: unknown;
      };
    };
    /** Get an intermediary. */
    "olist_tiny.get_intermediary": {
      input: {
        /**
         * Resource ID for idIntermediador.
         * @minimum 1
         */
        idIntermediador: number;
      };
      output: {
        /** Record ID. */
        id?: number | null;
        /** Name. */
        nome?: string | null;
        /** CNPJ. */
        cnpj?: string | null;
        [key: string]: unknown;
      };
    };
    /** Get fiscal invoice details. */
    "olist_tiny.get_invoice": {
      input: {
        /**
         * Resource ID for idNota.
         * @minimum 1
         */
        idNota: number;
      };
      output: {
        /** Record ID. */
        id?: number;
        /** Document number. */
        numero?: string | null;
        /** Access key. */
        chaveAcesso?: string | null;
        /** Amount. */
        valor?: number | null;
        [key: string]: unknown;
      };
    };
    /** Get an invoice line by ID. */
    "olist_tiny.get_invoice_item": {
      input: {
        /**
         * Resource ID for idNota.
         * @minimum 1
         */
        idNota: number;
        /**
         * Resource ID for idItem.
         * @minimum 1
         */
        idItem: number;
      };
      output: {
        /** Record ID. */
        id?: number;
        /** Product ID. */
        idProduto?: number | null;
        /** Quantity. */
        quantidade?: number | null;
        /** Unit price. */
        valorUnitario?: number | null;
        /** Amount. */
        valorTotal?: number | null;
        [key: string]: unknown;
      };
    };
    /** Get a fiscal invoice link. */
    "olist_tiny.get_invoice_link": {
      input: {
        /**
         * Resource ID for idNota.
         * @minimum 1
         */
        idNota: number;
      };
      output: {
        /** Document URL. */
        link?: string;
        [key: string]: unknown;
      };
    };
    /** Get components and manufacturing steps. */
    "olist_tiny.get_manufacturing_details": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
      };
      output: {
        /** Components. */
        produtos?: Array<Record<string, unknown>>;
        /** Manufacturing steps. */
        etapas?: Array<string>;
        [key: string]: unknown;
      };
    };
    /** Get a sales order with lines, totals and shipping details. */
    "olist_tiny.get_order": {
      input: {
        /**
         * Resource ID for idPedido.
         * @minimum 1
         */
        idPedido: number;
      };
      output: {
        /** Sales order ID. */
        id?: number | null;
        /** Sales order number. */
        numeroPedido?: number | null;
        /** 0 open, 1 invoiced, 2 cancelled, 3 approved, 4 preparing, 5 shipped, 6 delivered, 7 ready, 8 incomplete, 9 undelivered, 10 returning. */
        situacao?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | null;
        /** Customer. */
        cliente?: Record<string, unknown>;
        /** Amount. */
        valorTotalPedido?: number | null;
        /** Order lines. */
        itens?: Array<{
          /** ERP record. */
          produto?: Record<string, unknown>;
          /** Quantity. */
          quantidade?: number | null;
          /** Unit price. */
          valorUnitario?: number | null;
          [key: string]: unknown;
        }> | null;
        [key: string]: unknown;
      };
    };
    /** Get an account payable. */
    "olist_tiny.get_payable": {
      input: {
        /**
         * Resource ID for idContaPagar.
         * @minimum 1
         */
        idContaPagar: number;
      };
      output: {
        /** Record ID. */
        id?: number | null;
        /** Payment status. */
        situacao?: "aberto" | "cancelada" | "pago" | "parcial" | "prevista" | "atrasadas" | "emissao" | null;
        /** Amount. */
        valor?: number | null;
        /** Balance. */
        saldo?: number | null;
        /** Due date (YYYY-MM-DD). */
        dataVencimento?: string | null;
        [key: string]: unknown;
      };
    };
    /** Get a payment method. */
    "olist_tiny.get_payment_method": {
      input: {
        /**
         * Resource ID for idFormaPagamento.
         * @minimum 1
         */
        idFormaPagamento: number;
      };
      output: {
        /** Record ID. */
        id?: number;
        /** Name. */
        nome?: string | null;
        /** Method status. */
        situacao?: 1 | 2 | null;
        [key: string]: unknown;
      };
    };
    /** Get a picking task. */
    "olist_tiny.get_picking_task": {
      input: {
        /**
         * Resource ID for idSeparacao.
         * @minimum 1
         */
        idSeparacao: number;
      };
      output: {
        /** Record ID. */
        id?: number | null;
        /** 1 waiting, 2 picked, 3 packed, 4 picking. */
        situacao?: 1 | 2 | 3 | 4 | null;
        /** Records. */
        itens?: Array<Record<string, unknown>> | null;
        [key: string]: unknown;
      };
    };
    /** Get pricing rules and optional exceptions. */
    "olist_tiny.get_price_list": {
      input: {
        /** Product ID. */
        idProduto?: number;
        /** Include price exceptions. */
        incluirExcecoes?: boolean;
        /**
         * Resource ID for idListaDePreco.
         * @minimum 1
         */
        idListaDePreco: number;
      };
      output: {
        /** Record ID. */
        id?: number;
        /** Description. */
        descricao?: string | null;
        /** Markup or discount. */
        acrescimoDesconto?: number | null;
        /** ERP record. */
        excecoes?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get product details by ID. */
    "olist_tiny.get_product": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
      };
      output: {
        /** Product ID. */
        id?: number | null;
        /** Stock keeping unit. */
        sku?: string | null;
        /** Description. */
        descricao?: string | null;
        /** ERP record. */
        precos?: Record<string, unknown>;
        /** ERP record. */
        estoque?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get kit components. */
    "olist_tiny.get_product_kit": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
      };
      output: {
        /** Records. */
        items: Array<Record<string, unknown>>;
      };
    };
    /** Get tags assigned to a product. */
    "olist_tiny.get_product_tags": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
      };
      output: {
        /** Record ID. */
        id?: number | null;
        /** Tags. */
        tags?: Array<{
          /** Record ID. */
          id?: number | null;
          /** Name. */
          nome?: string | null;
          [key: string]: unknown;
        }> | null;
        [key: string]: unknown;
      };
    };
    /** Get a production order. */
    "olist_tiny.get_production_order": {
      input: {
        /**
         * Resource ID for idOrdemProducao.
         * @minimum 1
         */
        idOrdemProducao: number;
      };
      output: {
        /** Record ID. */
        id?: number | null;
        /** Document number. */
        numero?: number | null;
        /** ERP record. */
        produto?: Record<string, unknown>;
        /** Quantity. */
        quantidade?: number | null;
        [key: string]: unknown;
      };
    };
    /** Get a purchase order. */
    "olist_tiny.get_purchase_order": {
      input: {
        /**
         * Resource ID for idOrdemCompra.
         * @minimum 1
         */
        idOrdemCompra: number;
      };
      output: {
        /** Record ID. */
        id?: number;
        /** Purchase order number. */
        numeroPedido?: string | null;
        /** 0 open, 1 fulfilled, 2 cancelled, 3 in progress. */
        situacao?: 0 | 1 | 2 | 3 | null;
        /** Purchase lines. */
        itens?: Array<Record<string, unknown>>;
        /** Amount. */
        totalPedidoCompra?: number | null;
        [key: string]: unknown;
      };
    };
    /** Get a sales quote. */
    "olist_tiny.get_quote": {
      input: {
        /**
         * Resource ID for idOrcamento.
         * @minimum 1
         */
        idOrcamento: number;
      };
      output: {
        /** Record ID. */
        id?: number | null;
        /** Document number. */
        numeroProposta?: string | null;
        /** Quote lines. */
        itens?: Array<Record<string, unknown>>;
        /** Amount. */
        valorTotal?: number | null;
        [key: string]: unknown;
      };
    };
    /** Get a receipt method. */
    "olist_tiny.get_receipt_method": {
      input: {
        /**
         * Resource ID for idFormaRecebimento.
         * @minimum 1
         */
        idFormaRecebimento: number;
      };
      output: {
        /** Record ID. */
        id?: number;
        /** Name. */
        nome?: string | null;
        /** Method status. */
        situacao?: 1 | 2 | null;
        [key: string]: unknown;
      };
    };
    /** Get an account receivable. */
    "olist_tiny.get_receivable": {
      input: {
        /**
         * Resource ID for idContaReceber.
         * @minimum 1
         */
        idContaReceber: number;
      };
      output: {
        /** Record ID. */
        id?: number | null;
        /** Payment status. */
        situacao?: "aberto" | "cancelada" | "pago" | "parcial" | "prevista" | "atrasadas" | "emissao" | null;
        /** Amount. */
        valor?: number | null;
        /** Balance. */
        saldo?: number | null;
        /** Due date (YYYY-MM-DD). */
        dataVencimento?: string | null;
        [key: string]: unknown;
      };
    };
    /** Get a service. */
    "olist_tiny.get_service": {
      input: {
        /**
         * Resource ID for idServico.
         * @minimum 1
         */
        idServico: number;
      };
      output: {
        /** Record ID. */
        id?: number | null;
        /** Name. */
        nome?: string | null;
        /** Code. */
        codigo?: string | null;
        /** Price. */
        preco?: number | null;
        [key: string]: unknown;
      };
    };
    /** Get service invoice details. */
    "olist_tiny.get_service_invoice": {
      input: {
        /**
         * Resource ID for idNotaServico.
         * @minimum 1
         */
        idNotaServico: number;
      };
      output: {
        /** Record ID. */
        id?: number | null;
        /** NFS-e number. */
        numeroNfse?: string | null;
        /** Amount. */
        valor?: number | null;
        /** Document URL. */
        link?: string | null;
        [key: string]: unknown;
      };
    };
    /** Get a service invoice link. */
    "olist_tiny.get_service_invoice_link": {
      input: {
        /**
         * Resource ID for idNotaServico.
         * @minimum 1
         */
        idNotaServico: number;
      };
      output: {
        /** Document URL. */
        link?: string;
        [key: string]: unknown;
      };
    };
    /** Get a service order. */
    "olist_tiny.get_service_order": {
      input: {
        /**
         * Resource ID for idOrdemServico.
         * @minimum 1
         */
        idOrdemServico: number;
      };
      output: {
        /** Record ID. */
        id?: number;
        /** Service order number. */
        numeroOrdemServico?: string;
        /** Amount. */
        totalOrdemServico?: string;
        [key: string]: unknown;
      };
    };
    /** Get a shipment group. */
    "olist_tiny.get_shipment_group": {
      input: {
        /**
         * Resource ID for idAgrupamento.
         * @minimum 1
         */
        idAgrupamento: number;
      };
      output: {
        /** Record ID. */
        id?: number;
        /** Shipments. */
        expedicoes?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Get shipping label URLs for a shipment. */
    "olist_tiny.get_shipment_labels": {
      input: {
        /**
         * Resource ID for idAgrupamento.
         * @minimum 1
         */
        idAgrupamento: number;
        /**
         * Resource ID for idExpedicao.
         * @minimum 1
         */
        idExpedicao: number;
      };
      output: {
        /** Label URLs. */
        urls?: Array<string>;
        [key: string]: unknown;
      };
    };
    /** Get a shipping method. */
    "olist_tiny.get_shipping_method": {
      input: {
        /**
         * Resource ID for idFormaEnvio.
         * @minimum 1
         */
        idFormaEnvio: number;
      };
      output: {
        /** Record ID. */
        id?: number;
        /** Name. */
        nome?: string | null;
        /** Method status. */
        situacao?: 1 | 2 | null;
        [key: string]: unknown;
      };
    };
    /** Get total and per-warehouse inventory for a product. */
    "olist_tiny.get_stock": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
      };
      output: {
        /** Record ID. */
        id?: number;
        /** Stock balance. */
        saldo?: number;
        /** Reserved quantity. */
        reservado?: number;
        /** Available quantity. */
        disponivel?: number;
        /** Warehouses. */
        depositos?: Array<{
          /** Record ID. */
          id?: number;
          /** Name. */
          nome?: string;
          /** Stock balance. */
          saldo?: number;
          /** Available quantity. */
          disponivel?: number;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Get a warehouse by ID. */
    "olist_tiny.get_warehouse": {
      input: {
        /**
         * Resource ID for idDeposito.
         * @minimum 1
         */
        idDeposito: number;
      };
      output: {
        /** Record ID. */
        id?: number;
        /** Description. */
        descricao?: string;
        /** Default warehouse. */
        padrao?: boolean;
        [key: string]: unknown;
      };
    };
    /** Find bank accounts. */
    "olist_tiny.list_bank_accounts": {
      input: {
        /** Description. */
        descricao?: string;
        /** Bank code. */
        banco?: "001" | "033" | "041" | "104" | "104_SIGCB" | "237" | "341" | "399" | "748" | "756" | "004" | "422" | "136" | "091" | "197" | "077" | "509" | "509_GUEST" | "OUTRO";
        /** Sort direction. */
        orderBy?: "asc" | "desc";
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Find bank statements by file, account or date. */
    "olist_tiny.list_bank_statements": {
      input: {
        /** File name. */
        arquivo?: string;
        /** Start date. */
        dataInicial?: string;
        /** End date. */
        dataFinal?: string;
        /** Financial account ID. */
        idContaFinanceira?: number;
        /** Sort direction. */
        orderBy?: "asc" | "desc";
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Find product brands. */
    "olist_tiny.list_brands": {
      input: {
        /** Description. */
        descricao?: string;
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List cash balances by account and date. */
    "olist_tiny.list_cash_balances": {
      input: {
        /** Financial account ID. */
        idContaFinanceira?: number;
        /** Start date. */
        dataInicial?: string;
        /** End date. */
        dataFinal?: string;
        /** Description. */
        descricao?: string;
        /** Active or inactive. */
        situacao?: "A" | "I";
        /** Sort direction. */
        orderBy?: "asc" | "desc";
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Find cash entries by account, category, dates or type. */
    "olist_tiny.list_cash_entries": {
      input: {
        /** Name. */
        nomeCliente?: string;
        /** Memo. */
        historico?: string;
        /** Start date. */
        dataInicial?: string;
        /** End date. */
        dataFinal?: string;
        /** Financial account ID. */
        idContaFinanceira?: number;
        /** Category ID. */
        idCategoria?: number;
        /** D outflow, C inflow, S balance. */
        tipo?: "D" | "C" | "S";
        /** Sort direction. */
        orderBy?: "asc" | "desc";
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Get the product category tree. */
    "olist_tiny.list_categories": {
      input: Record<string, never>;
      output: {
        /** Record ID. */
        id?: number;
        /** Description. */
        descricao?: string;
        /** Child categories. */
        filhas?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List people associated with a contact. */
    "olist_tiny.list_contact_people": {
      input: {
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
        /**
         * Resource ID for idContato.
         * @minimum 1
         */
        idContato: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Find contact types by name. */
    "olist_tiny.list_contact_types": {
      input: {
        /** Name. */
        nome?: string;
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Find customers and suppliers by name, code, tax ID or contact details. */
    "olist_tiny.list_contacts": {
      input: {
        /** Name. */
        nome?: string;
        /** Code. */
        codigo?: string;
        /** B active, A with system access, I inactive, E deleted. */
        situacao?: "B" | "A" | "I" | "E";
        /** Salesperson ID. */
        idVendedor?: number;
        /** Brazilian CPF or CNPJ. */
        cpfCnpj?: string;
        /** Mobile number. */
        celular?: string;
        /** Email. */
        email?: string;
        /** Creation date. */
        dataCriacao?: string;
        /** Last update. */
        dataAtualizacao?: string;
        /** Sort direction. */
        orderBy?: "asc" | "desc";
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<{
          /** Record ID. */
          id?: number;
          /** Name. */
          nome?: string | null;
          /** Code. */
          codigo?: string | null;
          /** Brazilian CPF or CNPJ. */
          cpfCnpj?: string | null;
          /** B active, A with system access, I inactive, E deleted. */
          situacao?: "B" | "A" | "I" | "E" | null;
          [key: string]: unknown;
        }>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Find CRM activities by owner, date or completion. */
    "olist_tiny.list_crm_activities": {
      input: {
        /** User ID. */
        idUsuario?: number;
        /** Assigned user ID. */
        idUsuarioResponsavel?: number;
        /** Start date. */
        dataInicial?: string;
        /** End date. */
        dataFinal?: string;
        /** Completed. */
        acaoConcluida?: boolean;
        /** Completion start date. */
        dataConcluidaInicial?: string;
        /** Completion end date. */
        dataConcluidaFinal?: string;
        /** Activity scheduling type. */
        tipoData?: "D" | "Q" | "E" | "N";
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
        /**
         * Resource ID for idAssunto.
         * @minimum 1
         */
        idAssunto: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List CRM topic markers. */
    "olist_tiny.list_crm_markers": {
      input: {
        /**
         * Resource ID for idAssunto.
         * @minimum 1
         */
        idAssunto: number;
      };
      output: {
        /** Records. */
        items: Array<Record<string, unknown>>;
      };
    };
    /** List notes on a CRM topic. */
    "olist_tiny.list_crm_notes": {
      input: {
        /** Start date. */
        dataInicial?: string;
        /** End date. */
        dataFinal?: string;
        /** User ID. */
        idUsuario?: number;
        /** Sort direction. */
        orderBy?: "asc" | "desc";
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
        /**
         * Resource ID for idAssunto.
         * @minimum 1
         */
        idAssunto: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List CRM stages. */
    "olist_tiny.list_crm_stages": {
      input: {
        /** Description. */
        descricao?: string;
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        items: Array<Record<string, unknown>>;
      };
    };
    /** Search CRM topics by customer, stage, activity or dates. */
    "olist_tiny.list_crm_topics": {
      input: {
        /** Topic status. */
        situacao?: "pendente" | "encerrado";
        /** Starred. */
        estrela?: boolean;
        /** Archived. */
        arquivado?: boolean;
        /** Contact ID. */
        idContato?: number;
        /** Contact person ID. */
        idPessoaContato?: number;
        /** Name. */
        nomeCliente?: string;
        /** Lead, prospect, customer or inactive. */
        statusCrm?: "L" | "P" | "C" | "I";
        /** Stage ID. */
        idEstagio?: number;
        /** Subject. */
        assunto?: string;
        /** Date filter. */
        filtrarPor?: "data-criacao" | "data-prevista" | "quanto-antes" | "esperar";
        /** Start date. */
        dataInicial?: string;
        /** End date. */
        dataFinal?: string;
        /** Filter by markers. */
        marcadores?: Array<string> | string;
        /** Description. */
        descricaoAcao?: string;
        /** User ID. */
        idUsuario?: number;
        /** Assigned user ID. */
        idUsuarioResponsavel?: number;
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List income and expense categories. */
    "olist_tiny.list_finance_categories": {
      input: {
        /** Description. */
        descricao?: string;
        /** Group. */
        grupo?: string;
        /** Sort direction. */
        orderBy?: "asc" | "desc";
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Find financial accounts. */
    "olist_tiny.list_financial_accounts": {
      input: {
        /** Description. */
        descricao?: string;
        /** Active or inactive. */
        situacao?: "A" | "I";
        /** Sort direction. */
        orderBy?: "asc" | "desc";
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Find intermediaries by name or CNPJ. */
    "olist_tiny.list_intermediaries": {
      input: {
        /** Name. */
        nome?: string;
        /** CNPJ. */
        cnpj?: string;
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List invoice markers. */
    "olist_tiny.list_invoice_markers": {
      input: {
        /**
         * Resource ID for idNota.
         * @minimum 1
         */
        idNota: number;
      };
      output: {
        /** Records. */
        items: Array<Record<string, unknown>>;
      };
    };
    /** Find fiscal invoices by order, customer, date or status. */
    "olist_tiny.list_invoices": {
      input: {
        /** Incoming or outgoing. */
        tipo?: "E" | "S";
        /** Document number. */
        numero?: number;
        /** Brazilian CPF or CNPJ. */
        cpfCnpj?: string;
        /** Start date. */
        dataInicial?: string;
        /** End date. */
        dataFinal?: string;
        /**
         * Invoice status.
         * @minimum 1
         * @maximum 10
         */
        situacao?: number;
        /** Online store order number. */
        numeroPedidoEcommerce?: string;
        /** Salesperson ID. */
        idVendedor?: number;
        /** Shipping method ID. */
        idFormaEnvio?: number;
        /** Sale ID. */
        idVenda?: number;
        /** Filter by markers. */
        marcadores?: Array<string>;
        /** Sort direction. */
        orderBy?: "asc" | "desc";
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List order markers. */
    "olist_tiny.list_order_markers": {
      input: {
        /**
         * Resource ID for idPedido.
         * @minimum 1
         */
        idPedido: number;
      };
      output: {
        /** Records. */
        items: Array<Record<string, unknown>>;
      };
    };
    /** Find sales orders by customer, number, dates, markers or status. */
    "olist_tiny.list_orders": {
      input: {
        /** Document number. */
        numero?: number;
        /** Name. */
        nomeCliente?: string;
        /** Customer code. */
        codigoCliente?: string;
        /** Brazilian CPF or CNPJ. */
        cpfCnpj?: string;
        /** Start date. */
        dataInicial?: string;
        /** End date. */
        dataFinal?: string;
        /** Last update. */
        dataAtualizacao?: string;
        /** 0 open, 1 invoiced, 2 cancelled, 3 approved, 4 preparing, 5 shipped, 6 delivered, 7 ready, 8 incomplete, 9 undelivered, 10 returning. */
        situacao?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
        /** Online store order number. */
        numeroPedidoEcommerce?: string;
        /** Salesperson ID. */
        idVendedor?: number;
        /** Filter by markers. */
        marcadores?: Array<string>;
        /** 0 sales order, 1 point of sale. */
        origemPedido?: 0 | 1;
        /** Sort direction. */
        orderBy?: "asc" | "desc";
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<{
          /** Sales order ID. */
          id?: number | null;
          /** Sales order number. */
          numeroPedido?: number | null;
          /** 0 open, 1 invoiced, 2 cancelled, 3 approved, 4 preparing, 5 shipped, 6 delivered, 7 ready, 8 incomplete, 9 undelivered, 10 returning. */
          situacao?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | null;
          /** Customer. */
          cliente?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List payable markers. */
    "olist_tiny.list_payable_markers": {
      input: {
        /**
         * Resource ID for idContaPagar.
         * @minimum 1
         */
        idContaPagar: number;
      };
      output: {
        /** Records. */
        items: Array<Record<string, unknown>>;
      };
    };
    /** List payments for a payable. */
    "olist_tiny.list_payable_payments": {
      input: {
        /**
         * Resource ID for idContaPagar.
         * @minimum 1
         */
        idContaPagar: number;
      };
      output: {
        /** Records. */
        items: Array<Record<string, unknown>>;
      };
    };
    /** Find accounts payable by contact, dates or payment status. */
    "olist_tiny.list_payables": {
      input: {
        /** Name. */
        nomeCliente?: string;
        /** Brazilian CPF or CNPJ. */
        cpfCnpj?: string;
        /** Payment status. */
        situacao?: "aberto" | "cancelada" | "pago" | "parcial" | "prevista" | "atrasadas" | "emissao";
        /** Issue date from. */
        dataInicialEmissao?: string;
        /** Issue date through. */
        dataFinalEmissao?: string;
        /** Due date from. */
        dataInicialVencimento?: string;
        /** Due date through. */
        dataFinalVencimento?: string;
        /** Document number. */
        numeroDocumento?: string;
        /** Filter by markers. */
        marcadores?: Array<string>;
        /** Sort direction. */
        orderBy?: "asc" | "desc";
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
        /** Contact ID. */
        idContato?: number;
      };
      output: {
        /** Records. */
        itens?: Array<{
          /** Record ID. */
          id?: number | null;
          /** Payment status. */
          situacao?: "aberto" | "cancelada" | "pago" | "parcial" | "prevista" | "atrasadas" | "emissao" | null;
          /** Amount. */
          valor?: number | null;
          /** Balance. */
          saldo?: number | null;
          /** Due date (YYYY-MM-DD). */
          dataVencimento?: string | null;
          [key: string]: unknown;
        }>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List payment methods. */
    "olist_tiny.list_payment_methods": {
      input: {
        /** Name. */
        nome?: string;
        /** Method status. */
        situacao?: 1 | 2;
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List warehouse picking tasks. */
    "olist_tiny.list_picking_tasks": {
      input: {
        /** 1 waiting, 2 picked, 3 packed, 4 picking. */
        situacao?: 1 | 2 | 3 | 4;
        /** Shipping method ID. */
        idFormaEnvio?: number;
        /** Start date. */
        dataInicial?: string;
        /** End date. */
        dataFinal?: string;
        /** Sort direction. */
        orderBy?: "asc" | "desc";
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Find price lists by name. */
    "olist_tiny.list_price_lists": {
      input: {
        /** Name. */
        nome?: string;
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List product images and attachments. */
    "olist_tiny.list_product_attachments": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
      };
      output: {
        /** Records. */
        items: Array<{
          /** Attachment ID. */
          id?: number | null;
          /** Attachment URL. */
          url?: string | null;
          /** External link. */
          externo?: boolean | null;
          [key: string]: unknown;
        }>;
      };
    };
    /** Inspect the change log for a product. */
    "olist_tiny.list_product_changes": {
      input: {
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List product cost entries. */
    "olist_tiny.list_product_costs": {
      input: {
        /** Start date. */
        dataInicial?: string;
        /** End date. */
        dataFinal?: string;
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Find production orders by product, sales order, dates or status. */
    "olist_tiny.list_production_orders": {
      input: {
        /** Production status. */
        situacao?: 0 | 1 | 2 | 3;
        /** Document number. */
        numero?: number;
        /** Sales order ID. */
        idPedido?: number;
        /** Product ID. */
        idProduto?: number;
        /** Start date. */
        dataInicial?: string;
        /** End date. */
        dataFinal?: string;
        /** Expected start date. */
        dataInicialPrevista?: string;
        /** Expected end date. */
        dataFinalPrevista?: string;
        /** Sort direction. */
        orderBy?: "asc" | "desc";
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Find products by name, code, GTIN, status or price list. */
    "olist_tiny.list_products": {
      input: {
        /** Name. */
        nome?: string;
        /** Product code. */
        codigo?: string;
        /** GTIN. */
        gtin?: number;
        /** Active, inactive or deleted. */
        situacao?: "A" | "I" | "E";
        /** Creation time (YYYY-MM-DD HH:mm:ss). */
        dataCriacao?: string;
        /** Last change from YYYY-MM-DD HH:mm:ss. */
        dataAlteracao?: string;
        /** Price list ID. */
        idListaPreco?: number;
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<{
          /** Product ID. */
          id?: number | null;
          /** Stock keeping unit. */
          sku?: string | null;
          /** Description. */
          descricao?: string | null;
          /** ERP record. */
          precos?: Record<string, unknown>;
          /** ERP record. */
          estoque?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List purchase order markers. */
    "olist_tiny.list_purchase_order_markers": {
      input: {
        /**
         * Resource ID for idOrdemCompra.
         * @minimum 1
         */
        idOrdemCompra: number;
      };
      output: {
        /** Records. */
        items: Array<Record<string, unknown>>;
      };
    };
    /** Find purchase orders by supplier, date, number or status. */
    "olist_tiny.list_purchase_orders": {
      input: {
        /** Document number. */
        numero?: number;
        /** Start date. */
        dataInicial?: string;
        /** End date. */
        dataFinal?: string;
        /** Filter by markers. */
        marcadores?: Array<string>;
        /** Name. */
        nomeFornecedor?: string;
        /** Supplier code. */
        codigoFornecedor?: string;
        /** 0 open, 1 fulfilled, 2 cancelled, 3 in progress. */
        situacao?: 0 | 1 | 2 | 3;
        /** Sort direction. */
        orderBy?: "asc" | "desc";
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List quote markers. */
    "olist_tiny.list_quote_markers": {
      input: {
        /**
         * Resource ID for idOrcamento.
         * @minimum 1
         */
        idOrcamento: number;
      };
      output: {
        /** Records. */
        items: Array<Record<string, unknown>>;
      };
    };
    /** List quote templates. */
    "olist_tiny.list_quote_templates": {
      input: Record<string, never>;
      output: {
        /** Records. */
        items: Array<Record<string, unknown>>;
      };
    };
    /** Search sales quotes. */
    "olist_tiny.list_quotes": {
      input: {
        /** Quote status. */
        situacao?: "Aguardando" | "Aprovado" | "Concluído" | "Em aberto" | "Modelo" | "Não aprovado" | "Pendente" | "Rascunho";
        /** Start date. */
        dataInicio?: string;
        /** End date. */
        dataFim?: string;
        /** Search text. */
        consulta?: string;
        /** Salesperson ID. */
        idVendedor?: number;
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List banks and gateways for receipts. */
    "olist_tiny.list_receipt_channels": {
      input: {
        /** Channel type. */
        tipo?: "banco" | "gateway";
        /** Bank code. */
        banco?: "001" | "033" | "041" | "104" | "104_SIGCB" | "237" | "341" | "399" | "748" | "756" | "004" | "422" | "136" | "091" | "197" | "077" | "509" | "509_GUEST" | "OUTRO";
        /** Gateway code. */
        gateway?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 99;
        /** Method status. */
        situacao?: 1 | 2;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List receipt methods. */
    "olist_tiny.list_receipt_methods": {
      input: {
        /** Name. */
        nome?: string;
        /** Method status. */
        situacao?: 1 | 2;
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List receivable markers. */
    "olist_tiny.list_receivable_markers": {
      input: {
        /**
         * Resource ID for idContaReceber.
         * @minimum 1
         */
        idContaReceber: number;
      };
      output: {
        /** Records. */
        items: Array<Record<string, unknown>>;
      };
    };
    /** List payments for a receivable. */
    "olist_tiny.list_receivable_payments": {
      input: {
        /**
         * Resource ID for idContaReceber.
         * @minimum 1
         */
        idContaReceber: number;
      };
      output: {
        /** Records. */
        items: Array<Record<string, unknown>>;
      };
    };
    /** Find receivables by customer, dates, invoice or payment status. */
    "olist_tiny.list_receivables": {
      input: {
        /** Name. */
        nomeCliente?: string;
        /** Brazilian CPF or CNPJ. */
        cpfCnpj?: string;
        /** Payment status. */
        situacao?: "aberto" | "cancelada" | "pago" | "parcial" | "prevista" | "atrasadas" | "emissao";
        /** Issue date from. */
        dataInicialEmissao?: string;
        /** Issue date through. */
        dataFinalEmissao?: string;
        /** Due date from. */
        dataInicialVencimento?: string;
        /** Due date through. */
        dataFinalVencimento?: string;
        /** Document number. */
        numeroDocumento?: string;
        /** Filter by markers. */
        marcadores?: Array<string>;
        /** Sort direction. */
        orderBy?: "asc" | "desc";
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
        /** Bank number. */
        numeroBanco?: string;
        /** Invoice ID. */
        idNota?: number;
        /** Sale ID. */
        idVenda?: number;
        /** Last update. */
        dataAtualizacao?: string;
      };
      output: {
        /** Records. */
        itens?: Array<{
          /** Record ID. */
          id?: number | null;
          /** Payment status. */
          situacao?: "aberto" | "cancelada" | "pago" | "parcial" | "prevista" | "atrasadas" | "emissao" | null;
          /** Amount. */
          valor?: number | null;
          /** Balance. */
          saldo?: number | null;
          /** Due date (YYYY-MM-DD). */
          dataVencimento?: string | null;
          [key: string]: unknown;
        }>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List sales targets by salesperson and year. */
    "olist_tiny.list_sales_targets": {
      input: {
        /** Year. */
        ano?: number;
        /**
         * Resource ID for idVendedor.
         * @minimum 1
         */
        idVendedor: number;
      };
      output: {
        /** Records. */
        items: Array<Record<string, unknown>>;
      };
    };
    /** Find salespeople by name or code. */
    "olist_tiny.list_sellers": {
      input: {
        /** Name. */
        nome?: string;
        /** Code. */
        codigo?: string;
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Find service invoices by customer, dates or number. */
    "olist_tiny.list_service_invoices": {
      input: {
        /** Series. */
        serie?: string;
        /** Document number. */
        numero?: number;
        /** NFS-e number. */
        numeroNfse?: string;
        /** Name. */
        cliente?: string;
        /** Brazilian CPF or CNPJ. */
        cpfCnpj?: string;
        /** Start date. */
        dataInicial?: string;
        /** End date. */
        dataFinal?: string;
        /** Invoice status. */
        situacao?: 1 | 2 | 3 | 4 | 7;
        /** Salesperson ID. */
        idVendedor?: number;
        /** Sort direction. */
        orderBy?: "asc" | "desc";
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List service order markers. */
    "olist_tiny.list_service_order_markers": {
      input: {
        /**
         * Resource ID for idOrdemServico.
         * @minimum 1
         */
        idOrdemServico: number;
      };
      output: {
        /** Records. */
        items: Array<Record<string, unknown>>;
      };
    };
    /** Find service orders by customer, dates, status or number. */
    "olist_tiny.list_service_orders": {
      input: {
        /** Name. */
        nomeCliente?: string;
        /** 0 open, 1 quoted, 2 completed, 3 finalized, 4 rejected, 5 approved, 6 in progress, 7 cancelled. */
        situacao?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
        /** Issue date from. */
        dataInicialEmissao?: string;
        /** Issue date through. */
        dataFinalEmissao?: string;
        /** Service order number. */
        numeroOrdemServico?: string;
        /** Filter by markers. */
        marcadores?: Array<string>;
        /** Contact ID. */
        idContato?: number;
        /** Sort direction. */
        orderBy?: "asc" | "desc";
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Find services by name, code or status. */
    "olist_tiny.list_services": {
      input: {
        /** Name. */
        nome?: string;
        /** Code. */
        codigo?: string;
        /** Active, inactive or deleted. */
        situacao?: "A" | "I" | "E";
        /** Sort direction. */
        orderBy?: "asc" | "desc";
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List shipment groups by order, invoice, method or date. */
    "olist_tiny.list_shipment_groups": {
      input: {
        /** Shipping method ID. */
        idFormaEnvio?: number;
        /** Start date. */
        dataInicial?: string;
        /** End date. */
        dataFinal?: string;
        /** Sales order ID. */
        idPedido?: number;
        /** Invoice ID. */
        idNota?: number;
        /** Sort direction. */
        orderBy?: "asc" | "desc";
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List shipping methods. */
    "olist_tiny.list_shipping_methods": {
      input: {
        /** Name. */
        nome?: string;
        /**
         * Shipping method type.
         * @minimum 0
         * @maximum 36
         */
        tipo?: number;
        /**
         * Shipping method status.
         * @minimum 0
         * @maximum 36
         */
        situacao?: number;
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List inventory balances, optionally since a change time. */
    "olist_tiny.list_stock": {
      input: {
        /** Last change from YYYY-MM-DD HH:mm:ss. */
        dataAlteracao?: string;
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<{
          /** Product ID. */
          idProduto?: number;
          /** Stock keeping unit. */
          sku?: string;
          /** Stock balance. */
          saldo?: number;
          /** Reserved quantity. */
          reservado?: number;
          /** Available quantity. */
          disponivel?: number;
          /** Warehouses. */
          depositos?: Array<{
            /** Record ID. */
            id?: number;
            /** Name. */
            nome?: string;
            /** Stock balance. */
            saldo?: number;
            /** Available quantity. */
            disponivel?: number;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        }>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Find product stock movements by date, type or warehouse. */
    "olist_tiny.list_stock_movements": {
      input: {
        /** Start date. */
        dataInicio?: string;
        /** End date. */
        dataFim?: string;
        /** B stocktake, E receipt, S issue. */
        tipo?: "B" | "E" | "S";
        /** Warehouse ID. */
        idDeposito?: number;
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Search tag groups. */
    "olist_tiny.list_tag_groups": {
      input: {
        /** Search text. */
        pesquisa?: string;
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Search tags by text or group. */
    "olist_tiny.list_tags": {
      input: {
        /** Search text. */
        pesquisa?: string;
        /** Tag group ID. */
        idGrupo?: number;
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Find ERP users by ID, name or type. */
    "olist_tiny.list_users": {
      input: {
        /** User ID. */
        id?: string;
        /** Name. */
        nome?: string;
        /** Salesperson, standard user (empty) or accountant. */
        tipo?: "vendedor" | "" | "contador";
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List variant cost entries. */
    "olist_tiny.list_variant_costs": {
      input: {
        /** Start date. */
        dataInicial?: string;
        /** End date. */
        dataFinal?: string;
        /**
         * Page size (default 100).
         * @minimum 1
         */
        limit?: number;
        /**
         * Records to skip (default 0).
         * @minimum 0
         */
        offset?: number;
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /**
         * Resource ID for idVariacao.
         * @minimum 1
         */
        idVariacao: number;
      };
      output: {
        /** Records. */
        itens?: Array<Record<string, unknown>>;
        /** Pagination. */
        paginacao?: {
          /**
           * Page size (default 100).
           * @minimum 1
           */
          limit?: number;
          /**
           * Records to skip (default 0).
           * @minimum 0
           */
          offset?: number;
          /** Matching record count. */
          total?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List inventory warehouses. */
    "olist_tiny.list_warehouses": {
      input: Record<string, never>;
      output: {
        /** Records. */
        items: Array<{
          /** Record ID. */
          id?: number;
          /** Description. */
          descricao?: string;
          /** Default warehouse. */
          padrao?: boolean;
          [key: string]: unknown;
        }>;
      };
    };
    /** Post financial entries for a sales order. */
    "olist_tiny.post_order_accounts": {
      input: {
        /**
         * Resource ID for idPedido.
         * @minimum 1
         */
        idPedido: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Post inventory movements for a sales order. */
    "olist_tiny.post_order_stock": {
      input: {
        /**
         * Resource ID for idPedido.
         * @minimum 1
         */
        idPedido: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Post financial entries for a purchase order. */
    "olist_tiny.post_purchase_accounts": {
      input: {
        /**
         * Resource ID for idOrdemCompra.
         * @minimum 1
         */
        idOrdemCompra: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Post purchase inventory to a warehouse. */
    "olist_tiny.post_purchase_stock": {
      input: {
        /**
         * Resource ID for idOrdemCompra.
         * @minimum 1
         */
        idOrdemCompra: number;
        /** Request body. */
        body: {
          /** Warehouse. */
          deposito: {
            /** Record ID. */
            id: number;
          };
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Post financial entries for a service order. */
    "olist_tiny.post_service_order_accounts": {
      input: {
        /**
         * Resource ID for idOrdemServico.
         * @minimum 1
         */
        idOrdemServico: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Post inventory movements for a service order. */
    "olist_tiny.post_service_order_stock": {
      input: {
        /**
         * Resource ID for idOrdemServico.
         * @minimum 1
         */
        idOrdemServico: number;
        /** Request body. */
        body?: {
          /** Warehouse. */
          deposito: {
            /** Record ID. */
            id: number;
          };
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Remove a product from a price list. */
    "olist_tiny.remove_price_exception": {
      input: {
        /**
         * Resource ID for idListaDePreco.
         * @minimum 1
         */
        idListaDePreco: number;
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Remove an attachment from a product. */
    "olist_tiny.remove_product_attachment": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /** Attachment. */
        body: {
          /** Record ID. */
          id: number;
          /** External link. */
          externo: boolean;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Replace CRM topic markers. */
    "olist_tiny.replace_crm_markers": {
      input: {
        /**
         * Resource ID for idAssunto.
         * @minimum 1
         */
        idAssunto: number;
        /** Markers. */
        body: Array<{
          /** Description. */
          descricao: string;
          /** Color (#RRGGBB). */
          cor?: string | null;
        }>;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Replace invoice markers. */
    "olist_tiny.replace_invoice_markers": {
      input: {
        /**
         * Resource ID for idNota.
         * @minimum 1
         */
        idNota: number;
        /** Markers. */
        body: Array<{
          /** Description. */
          descricao?: string | null;
        }>;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Replace all order lines. An empty list removes all lines. Olist recalculates totals, taxes and installments. */
    "olist_tiny.replace_order_items": {
      input: {
        /**
         * Resource ID for idPedido.
         * @minimum 1
         */
        idPedido: number;
        /** Request body. */
        body: {
          /** Order lines. */
          itens: Array<{
            /** Product reference. */
            produto?: {
              /** Record ID. */
              id: number;
              /** Product or service. */
              tipo?: "P" | "S" | null;
            };
            /** Quantity. */
            quantidade?: number | null;
            /** Unit price. */
            valorUnitario?: number | null;
            /** Notes. */
            infoAdicional?: string | null;
          }>;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Replace order markers. */
    "olist_tiny.replace_order_markers": {
      input: {
        /**
         * Resource ID for idPedido.
         * @minimum 1
         */
        idPedido: number;
        /** Markers. */
        body: Array<{
          /** Description. */
          descricao?: string | null;
        }>;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Replace payable markers. */
    "olist_tiny.replace_payable_markers": {
      input: {
        /**
         * Resource ID for idContaPagar.
         * @minimum 1
         */
        idContaPagar: number;
        /** Markers. */
        body: Array<{
          /** Description. */
          descricao?: string | null;
        }>;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Replace all product images and attachments. */
    "olist_tiny.replace_product_attachments": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /** Up to ten imported and ten external attachments. */
        body: Array<{
          /** Attachment URL. */
          url?: string | null;
          /** Keep an external link instead of importing the file. */
          externo?: boolean;
        }>;
      };
      output: {
        /** Records. */
        items: Array<{
          /** Attachment ID. */
          id?: number | null;
          /** Attachment URL. */
          url?: string | null;
          /** External link. */
          externo?: boolean | null;
          [key: string]: unknown;
        }>;
      };
    };
    /** Replace the product tag set. */
    "olist_tiny.replace_product_tags": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /** Tags. */
        body: Array<{
          /** Tag ID. */
          idTag?: number;
          /** Name. */
          nome?: string;
          /** Tag group name. */
          nomeGrupoTag?: string;
          /** Tag group ID. */
          idGrupoTag?: number;
        }>;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Replace purchase order markers. */
    "olist_tiny.replace_purchase_order_markers": {
      input: {
        /**
         * Resource ID for idOrdemCompra.
         * @minimum 1
         */
        idOrdemCompra: number;
        /** Markers. */
        body: Array<{
          /** Description. */
          descricao?: string | null;
        }>;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Replace receivable markers. */
    "olist_tiny.replace_receivable_markers": {
      input: {
        /**
         * Resource ID for idContaReceber.
         * @minimum 1
         */
        idContaReceber: number;
        /** Markers. */
        body: Array<{
          /** Description. */
          descricao?: string | null;
        }>;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Replace service order markers. */
    "olist_tiny.replace_service_order_markers": {
      input: {
        /**
         * Resource ID for idOrdemServico.
         * @minimum 1
         */
        idOrdemServico: number;
        /** Markers. */
        body: Array<{
          /** Description. */
          descricao?: string | null;
        }>;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Reverse financial postings for a sales order. */
    "olist_tiny.reverse_order_accounts": {
      input: {
        /**
         * Resource ID for idPedido.
         * @minimum 1
         */
        idPedido: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Reverse inventory postings for a sales order. */
    "olist_tiny.reverse_order_stock": {
      input: {
        /**
         * Resource ID for idPedido.
         * @minimum 1
         */
        idPedido: number;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Reverse a payable settlement. */
    "olist_tiny.reverse_payable": {
      input: {
        /**
         * Resource ID for idContaPagar.
         * @minimum 1
         */
        idContaPagar: number;
        /** Request body. */
        body?: {
          /** Reverse related entries. */
          estornarContasRelacionadas?: boolean;
        };
      };
      output: {
        /** Message. */
        mensagem?: string;
        /** Accounts. */
        contas?: Array<Record<string, unknown>>;
        /** Request succeeded. */
        success?: boolean;
        [key: string]: unknown;
      };
    };
    /** Reverse a receivable settlement. */
    "olist_tiny.reverse_receivable": {
      input: {
        /**
         * Resource ID for idContaReceber.
         * @minimum 1
         */
        idContaReceber: number;
        /** Request body. */
        body?: {
          /** Reverse related entries. */
          estornarContasRelacionadas?: boolean;
        };
      };
      output: {
        /** Message. */
        mensagem?: string;
        /** Accounts. */
        contas?: Array<Record<string, unknown>>;
        /** Request succeeded. */
        success?: boolean;
        [key: string]: unknown;
      };
    };
    /** Record payment of a payable. */
    "olist_tiny.settle_payable": {
      input: {
        /**
         * Resource ID for idContaPagar.
         * @minimum 1
         */
        idContaPagar: number;
        /** Request body. */
        body?: {
          /** Payment date (DD/MM/YYYY). */
          data?: string | null;
          /** Request body. */
          categoria?: {
            /** Category ID. */
            id?: number | null;
          };
          /** Memo. */
          historico?: string | null;
          /**
           * Amount paid.
           * @minimum 0
           */
          valorPago?: number;
          /** Source account. */
          contaOrigem?: {
            /** Record ID. */
            id: number;
          };
          /**
           * Fee.
           * @minimum 0
           */
          taxa?: number;
          /**
           * Interest.
           * @minimum 0
           */
          juros?: number;
          /**
           * Discount.
           * @minimum 0
           */
          desconto?: number;
          /**
           * Surcharge.
           * @minimum 0
           */
          acrescimo?: number;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Record receipt of a receivable. */
    "olist_tiny.settle_receivable": {
      input: {
        /**
         * Resource ID for idContaReceber.
         * @minimum 1
         */
        idContaReceber: number;
        /** Request body. */
        body?: {
          /** Payment date (DD/MM/YYYY). */
          data?: string | null;
          /** Request body. */
          categoria?: {
            /** Category ID. */
            id?: number | null;
          };
          /** Memo. */
          historico?: string | null;
          /**
           * Amount paid.
           * @minimum 0
           */
          valorPago?: number;
          /** Destination account. */
          contaDestino?: {
            /** Record ID. */
            id: number;
          };
          /** Fee. */
          taxa?: string;
          /** Interest. */
          juros?: string;
          /** Discount. */
          desconto?: string;
          /** Surcharge. */
          acrescimo?: string;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Star or unstar a CRM topic. */
    "olist_tiny.star_crm_topic": {
      input: {
        /**
         * Resource ID for idAssunto.
         * @minimum 1
         */
        idAssunto: number;
        /** Request body. */
        body: {
          /** Starred. */
          estrela: boolean;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Rename a brand. */
    "olist_tiny.update_brand": {
      input: {
        /**
         * Resource ID for idMarca.
         * @minimum 1
         */
        idMarca: number;
        /** Brand. */
        body: {
          /** Description. */
          descricao: string;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Edit a cash entry. */
    "olist_tiny.update_cash_entry": {
      input: {
        /**
         * Resource ID for idLancamento.
         * @minimum 1
         */
        idLancamento: number;
        /** Request body. */
        body: {
          /** Memo. */
          historico: string;
          /** Date (YYYY-MM-DD). */
          data: string;
          /** Accounting month (YYYY-MM). */
          dataCompetencia?: string | null;
          /** Amount. */
          valor: number;
          /** D outflow, C inflow, S balance. */
          tipo: "D" | "C" | "S";
          /** Request body. */
          categoria?: {
            /** Category ID. */
            id?: number | null;
          };
          /** Account. */
          conta?: {
            /** Record ID. */
            id: number;
          };
          /** Request body. */
          contato?: {
            /** Contact ID. */
            id?: number | null;
          };
          /**
           * Attachments.
           * @maxItems 10
           */
          anexos?: Array<{
            /** Attachment URL. */
            url?: string | null;
          }> | null;
          /** Markers. */
          marcadores?: Array<{
            /** Description. */
            descricao?: string | null;
          }> | null;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Rename or move a category. */
    "olist_tiny.update_category": {
      input: {
        /**
         * Resource ID for idCategoria.
         * @minimum 1
         */
        idCategoria: number;
        /** Request body. */
        body: {
          /** Description. */
          descricao?: string | null;
          /** Parent category ID. */
          idCategoriaPai?: number | null;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Update a contact, including its active or deleted status. */
    "olist_tiny.update_contact": {
      input: {
        /**
         * Resource ID for idContato.
         * @minimum 1
         */
        idContato: number;
        /** Request body. */
        body: {
          /** Name. */
          nome?: string | null;
          /** Code. */
          codigo?: string | null;
          /** Trading name. */
          fantasia?: string | null;
          /** Person type. */
          tipoPessoa?: "J" | "F" | "E" | "X" | null;
          /** Brazilian CPF or CNPJ. */
          cpfCnpj?: string | null;
          /** State registration. */
          inscricaoEstadual?: string | null;
          /** Identity document. */
          rg?: string | null;
          /** Phone number. */
          telefone?: string | null;
          /** Mobile number. */
          celular?: string | null;
          /** Email. */
          email?: string | null;
          /** Request body. */
          endereco?: {
            /** Street. */
            endereco?: string | null;
            /** Street number. */
            numero?: string | null;
            /** Address complement. */
            complemento?: string | null;
            /** District. */
            bairro?: string | null;
            /** City. */
            municipio?: string | null;
            /** Postal code. */
            cep?: string | null;
            /** State. */
            uf?: string | null;
            /** Country. */
            pais?: string | null;
          };
          /** B active, A with system access, I inactive, E deleted. */
          situacao?: "B" | "A" | "I" | "E" | null;
          /** Request body. */
          enderecoCobranca?: {
            /** Street. */
            endereco?: string | null;
            /** Street number. */
            numero?: string | null;
            /** Address complement. */
            complemento?: string | null;
            /** District. */
            bairro?: string | null;
            /** City. */
            municipio?: string | null;
            /** Postal code. */
            cep?: string | null;
            /** State. */
            uf?: string | null;
            /** Country. */
            pais?: string | null;
          };
          /** Municipal registration. */
          inscricaoMunicipal?: string | null;
          /** Phone number. */
          telefoneAdicional?: string | null;
          /** Invoice email. */
          emailNfe?: string | null;
          /** Website. */
          site?: string | null;
          /**
           * Tax regime.
           * @minimum 1
           * @maximum 4
           */
          regimeTributario?: number | null;
          /**
           * Marital status.
           * @minimum 1
           * @maximum 5
           */
          estadoCivil?: number | null;
          /** Occupation. */
          profissao?: string | null;
          /** Sex. */
          sexo?: "masculino" | "feminino" | null;
          /** Birth date. */
          dataNascimento?: string | null;
          /** Birthplace. */
          naturalidade?: string | null;
          /** Father's name. */
          nomePai?: string | null;
          /** Mother's name. */
          nomeMae?: string | null;
          /** Father's CPF. */
          cpfPai?: string | null;
          /** Mother's CPF. */
          cpfMae?: string | null;
          /** Credit limit. */
          limiteCredito?: number | null;
          /** Notes. */
          observacoes?: string | null;
          /** Notes. */
          observacoesDoContato?: string | null;
          /** Salesperson. */
          vendedor?: {
            /** Record ID. */
            id: number;
          };
          /** ERP record. */
          naturezaOperacao?: Record<string, unknown>;
          /** Contact types. */
          tipos?: Array<number> | null;
          /** Contact people. */
          contatos?: Array<{
            /** Name. */
            nome?: string | null;
            /** Phone number. */
            telefone?: string | null;
            /** Extension. */
            ramal?: string | null;
            /** Email. */
            email?: string | null;
            /** Department. */
            setor?: string | null;
          }> | null;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Change a contact's CRM status. */
    "olist_tiny.update_contact_crm_status": {
      input: {
        /**
         * Resource ID for idContato.
         * @minimum 1
         */
        idContato: number;
        /** Request body. */
        body: {
          /** Lead, prospect, customer or inactive. */
          statusCrm: "L" | "P" | "C" | "I";
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Update a contact person. */
    "olist_tiny.update_contact_person": {
      input: {
        /**
         * Resource ID for idContato.
         * @minimum 1
         */
        idContato: number;
        /**
         * Resource ID for idPessoa.
         * @minimum 1
         */
        idPessoa: number;
        /** Request body. */
        body: {
          /** Name. */
          nome?: string | null;
          /** Phone number. */
          telefone?: string | null;
          /** Extension. */
          ramal?: string | null;
          /** Email. */
          email?: string | null;
          /** Department. */
          setor?: string | null;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Update or complete a CRM activity. */
    "olist_tiny.update_crm_activity": {
      input: {
        /**
         * Resource ID for idAssunto.
         * @minimum 1
         */
        idAssunto: number;
        /**
         * Resource ID for idAcao.
         * @minimum 1
         */
        idAcao: number;
        /** Request body. */
        body: {
          /** Activity scheduling type. */
          tipoData?: "D" | "Q" | "E" | "N" | null;
          /** Date. */
          data?: string | null;
          /** Assigned user ID. */
          idUsuarioResponsavel?: number | null;
          /** Description. */
          descricao?: string | null;
          /** Completed. */
          acaoConcluida?: boolean;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Edit a CRM note. */
    "olist_tiny.update_crm_note": {
      input: {
        /**
         * Resource ID for idAssunto.
         * @minimum 1
         */
        idAssunto: number;
        /**
         * Resource ID for idAnotacao.
         * @minimum 1
         */
        idAnotacao: number;
        /** Request body. */
        body: {
          /** Note. */
          anotacao: string;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Rename or reorder a CRM stage. */
    "olist_tiny.update_crm_stage": {
      input: {
        /**
         * Resource ID for idEstagio.
         * @minimum 1
         */
        idEstagio: number;
        /** Request body. */
        body: {
          /** Description. */
          descricao?: string | null;
          /** Display order. */
          ordem?: number | null;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Update a CRM topic or move it to another stage. */
    "olist_tiny.update_crm_topic": {
      input: {
        /**
         * Resource ID for idAssunto.
         * @minimum 1
         */
        idAssunto: number;
        /** Request body. */
        body: {
          /** Contact person ID. */
          idPessoaContato?: number | null;
          /** Description. */
          descricao?: string | null;
          /** Stage ID. */
          idEstagio?: number | null;
          /** Contact ID. */
          idContato?: number | null;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Update invoice tracking and shipping details. */
    "olist_tiny.update_invoice_tracking": {
      input: {
        /**
         * Resource ID for idNota.
         * @minimum 1
         */
        idNota: number;
        /** Request body. */
        body: {
          /** Tracking code. */
          codigoRastreamento?: string | null;
          /** Tracking URL. */
          urlRastreamento?: string | null;
          /** Shipping method. */
          formaEnvio?: {
            /** Record ID. */
            id: number;
          };
          /** Freight method. */
          formaFrete?: {
            /** Record ID. */
            id: number;
          };
          /** Freight paid by company. */
          fretePagoEmpresa?: number | null;
          /** Carrier contact ID. */
          idContatoTransportadora?: number | null;
          /** Package count. */
          volumes?: number | null;
          /** Gross weight. */
          pesoBruto?: number | null;
          /** Net weight. */
          pesoLiquido?: number | null;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Update components and manufacturing steps. */
    "olist_tiny.update_manufacturing_details": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /** Request body. */
        body: {
          /** Components. */
          produtos?: Array<{
            /** Product reference. */
            produto?: {
              /** Record ID. */
              id: number;
              /** Product or service. */
              tipo?: "P" | "S" | null;
            };
            /** Quantity. */
            quantidade?: number;
          }>;
          /** Manufacturing steps. */
          etapas?: Array<string>;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Update sales order dates, notes, payments or fiscal operation. */
    "olist_tiny.update_order": {
      input: {
        /**
         * Resource ID for idPedido.
         * @minimum 1
         */
        idPedido: number;
        /** Request body. */
        body: {
          /** Expected date. */
          dataPrevista?: string | null;
          /** Shipping time (YYYY-MM-DD HH:mm:ss). */
          dataEnvio?: string | null;
          /** Notes. */
          observacoes?: string | null;
          /** Internal notes. */
          observacoesInternas?: string | null;
          /** Integrated payments. */
          pagamentosIntegrados?: Array<Record<string, unknown>>;
          /** Request body. */
          naturezaOperacao?: {
            /** Fiscal operation ID. */
            id?: number | null;
          };
          /** Request body. */
          pagamento?: {
            /** Installments. */
            parcelas?: Array<{
              /** Days. */
              dias?: number | null;
              /** Date (YYYY-MM-DD). */
              data?: string | null;
              /** Amount. */
              valor?: number | null;
              /** Notes. */
              observacoes?: string | null;
              [key: string]: unknown;
            }> | null;
            /** ERP record. */
            categoria?: Record<string, unknown>;
          };
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Change sales order status, including cancellation. */
    "olist_tiny.update_order_status": {
      input: {
        /**
         * Resource ID for idPedido.
         * @minimum 1
         */
        idPedido: number;
        /** Request body. */
        body: {
          /** 0 open, 1 invoiced, 2 cancelled, 3 approved, 4 preparing, 5 shipped, 6 delivered, 7 ready, 8 incomplete, 9 undelivered, 10 returning. */
          situacao: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Update order tracking and shipment details. */
    "olist_tiny.update_order_tracking": {
      input: {
        /**
         * Resource ID for idPedido.
         * @minimum 1
         */
        idPedido: number;
        /** Request body. */
        body: {
          /** Tracking code. */
          codigoRastreamento?: string | null;
          /** Tracking URL. */
          urlRastreamento?: string | null;
          /** Shipping method. */
          formaEnvio?: {
            /** Record ID. */
            id: number;
          };
          /** Freight method. */
          formaFrete?: {
            /** Record ID. */
            id: number;
          };
          /** Freight paid by company. */
          fretePagoEmpresa?: number | null;
          /** Carrier contact ID. */
          idContatoTransportadora?: number | null;
          /** Package count. */
          volumes?: number | null;
          /** Gross weight. */
          pesoBruto?: number | null;
          /** Net weight. */
          pesoLiquido?: number | null;
          /** Expected date. */
          dataPrevista?: string | null;
          /** Notes. */
          observacoes?: string | null;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Update a payable or recurring payable. */
    "olist_tiny.update_payable": {
      input: {
        /**
         * Resource ID for idContaPagar.
         * @minimum 1
         */
        idContaPagar: number;
        /** Request body. */
        body: {
          /** Due date (YYYY-MM-DD). */
          dataVencimento: string;
          /** Request body. */
          categoria?: {
            /** Category ID. */
            id?: number | null;
          };
          /** Accounting month (YYYY-MM). */
          dataCompetencia?: string | null;
          /** Apply to recurring entry. */
          atualizarContaRecorrente?: boolean;
          /** Amount. */
          valor?: number | null;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Change picking or packing status. */
    "olist_tiny.update_picking_status": {
      input: {
        /**
         * Resource ID for idSeparacao.
         * @minimum 1
         */
        idSeparacao: number;
        /** Request body. */
        body: {
          /** 1 waiting, 2 picked, 3 packed, 4 picking. */
          situacao: 1 | 2 | 3 | 4;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Update a price list. */
    "olist_tiny.update_price_list": {
      input: {
        /**
         * Resource ID for idListaDePreco.
         * @minimum 1
         */
        idListaDePreco: number;
        /** Request body. */
        body: {
          /** Description. */
          descricao?: string | null;
          /** Markup or discount. */
          acrescimoDesconto?: number | null;
          /** Price exceptions. */
          itens?: Array<{
            /** Product ID. */
            idProduto?: number | null;
            /** Price. */
            preco?: number | null;
            /** Promotional price. */
            precoPromocional?: number | null;
          }>;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Update a product by ID. */
    "olist_tiny.update_product": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /** Request body. */
        body: {
          /** Stock keeping unit. */
          sku: string;
          /** GTIN. */
          gtin?: string | null;
          /** Additional description. */
          descricaoComplementar?: string | null;
          /** Unit. */
          unidade?: string | null;
          /** Units per box. */
          unidadePorCaixa?: string | null;
          /** NCM code. */
          ncm?: string | null;
          /** Origin code. */
          origem?: number | null;
          /** CEST code. */
          codigoEspecificadorSubstituicaoTributaria?: string | null;
          /** Warranty. */
          garantia?: string | null;
          /** Notes. */
          observacoes?: string | null;
          /** Request body. */
          marca?: {
            /** Brand ID. */
            id?: number | null;
          };
          /** Request body. */
          categoria?: {
            /** Category ID. */
            id?: number | null;
          };
          /** Request body. */
          precos?: {
            /** Price. */
            preco?: number | null;
            /** Promotional price. */
            precoPromocional?: number | null;
            /** Cost price. */
            precoCusto?: number | null;
          };
          /** Dimensions. */
          dimensoes?: Record<string, unknown>;
          /** Tax details. */
          tributacao?: Record<string, unknown>;
          /** SEO metadata. */
          seo?: Record<string, unknown>;
          /** Suppliers. */
          fornecedores?: Array<Record<string, unknown>>;
          /** Description. */
          descricao: string;
          /** Request body. */
          estoque?: {
            /** Track stock. */
            controlar?: boolean;
            /** Made to order. */
            sobEncomenda?: boolean;
            /** Minimum stock. */
            minimo?: number | null;
            /** Maximum stock. */
            maximo?: number | null;
            /** Preparation days. */
            diasPreparacao?: number | null;
            /** Storage location. */
            localizacao?: string | null;
          };
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Update product cost entries. */
    "olist_tiny.update_product_costs": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /** Cost updates. */
        body: Array<{
          /** Record ID. */
          id: number;
          /** Cost price. */
          precoCusto?: number;
          /** Average cost. */
          custoMedio?: number;
          /** Cost date. */
          data?: string;
          /** Current balance. */
          saldoAtual?: number;
          /** Prior balance. */
          saldoAnterior?: number;
          /** Recoverable taxes. */
          impostosRecuperaveis?: number;
          /** Sale price. */
          precoVenda?: number;
        }>;
      };
      output: {
        /** Records. */
        items: Array<Record<string, unknown>>;
      };
    };
    /** Update kit components. */
    "olist_tiny.update_product_kit": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /** Components. */
        body: Array<{
          /** Product reference. */
          produto?: {
            /** Record ID. */
            id: number;
            /** Product or service. */
            tipo?: "P" | "S" | null;
          };
          /** Quantity. */
          quantidade?: number;
        }>;
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Update product pricing. */
    "olist_tiny.update_product_price": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /** Request body. */
        body: {
          /** Price. */
          preco?: number;
          /** Promotional price. Zero removes it, null or omission keeps it. */
          precoPromocional?: number | null;
        };
      };
      output: {
        /** Price. */
        preco?: number | null;
        /** Promotional price. */
        precoPromocional?: number | null;
        [key: string]: unknown;
      };
    };
    /** Update purchase order terms, dates and shipping. */
    "olist_tiny.update_purchase_order": {
      input: {
        /**
         * Resource ID for idOrdemCompra.
         * @minimum 1
         */
        idOrdemCompra: number;
        /** Request body. */
        body: {
          /** Date (YYYY-MM-DD). */
          data?: string | null;
          /** Expected date. */
          dataPrevista?: string | null;
          /** Discount. */
          desconto?: number | null;
          /** Terms. */
          condicao?: string | null;
          /** Notes. */
          observacoes?: string | null;
          /** Internal notes. */
          observacoesInternas?: string | null;
          /** Freight payer. */
          fretePorConta?: "R" | "D" | "T" | "3" | "4" | "S" | null;
          /** Carrier. */
          transportador?: string | null;
          /** Installments. */
          parcelas?: Array<Record<string, unknown>>;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Change purchase order status, including cancellation. */
    "olist_tiny.update_purchase_status": {
      input: {
        /**
         * Resource ID for idOrdemCompra.
         * @minimum 1
         */
        idOrdemCompra: number;
        /** Request body. */
        body: {
          /** 0 open, 1 fulfilled, 2 cancelled, 3 in progress. */
          situacao: 0 | 1 | 2 | 3;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Update a sales quote. */
    "olist_tiny.update_quote": {
      input: {
        /**
         * Resource ID for idOrcamento.
         * @minimum 1
         */
        idOrcamento: number;
        /** Request body. */
        body: {
          /** Request body. */
          contato?: {
            /** Contact ID. */
            id?: number | null;
          };
          /** Date (YYYY-MM-DD). */
          data?: string | null;
          /** Notes. */
          observacao?: string | null;
          /** Introduction. */
          introducao?: string | null;
          /** ERP record. */
          assinatura?: Record<string, unknown>;
          /** Next contact date. */
          dataProximoContato?: string | null;
          /** Request body. */
          listaPreco?: {
            /** Price list ID. */
            id?: number | null;
          };
          /** ERP record. */
          naturezaOperacao?: Record<string, unknown>;
          /** Salesperson. */
          vendedor?: {
            /** Record ID. */
            id: number;
          };
          /** ERP record. */
          enderecoAlternativo?: Record<string, unknown>;
          /** ERP record. */
          transportador?: Record<string, unknown>;
          /** ERP record. */
          condicoesComerciais?: Record<string, unknown>;
          /** ERP record. */
          condicoesGerais?: Record<string, unknown>;
          /** Quote lines. */
          itens?: Array<{
            /** ERP record. */
            produto?: Record<string, unknown>;
            /** Quantity. */
            quantidade?: number;
            /** Unit price. */
            valorUnitario?: string;
            /** Notes. */
            descrComplementarOrc?: string | null;
            /** Availability lead time. */
            prazoDisponibilidade?: number | null;
          }>;
          /** ERP record. */
          extras?: Record<string, unknown>;
          /** Request body. */
          anexo?: {
            /** Attachment URL. */
            url?: string | null;
          };
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Change the status of a quote. */
    "olist_tiny.update_quote_status": {
      input: {
        /**
         * Resource ID for idOrcamento.
         * @minimum 1
         */
        idOrcamento: number;
        /** Request body. */
        body: {
          /** Quote status. */
          situacao: "Aguardando" | "Aprovado" | "Concluído" | "Em aberto" | "Modelo" | "Não aprovado" | "Pendente" | "Rascunho";
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Update a receivable or recurring receivable. */
    "olist_tiny.update_receivable": {
      input: {
        /**
         * Resource ID for idContaReceber.
         * @minimum 1
         */
        idContaReceber: number;
        /** Request body. */
        body: {
          /** Due date (YYYY-MM-DD). */
          dataVencimento: string;
          /** Request body. */
          categoria?: {
            /** Category ID. */
            id?: number | null;
          };
          /** Accounting month (YYYY-MM). */
          dataCompetencia?: string | null;
          /** Apply to recurring entry. */
          atualizarContaRecorrente?: boolean;
          /** Fee. */
          taxa?: number | null;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Update a sales target. */
    "olist_tiny.update_sales_target": {
      input: {
        /**
         * Resource ID for idVendedor.
         * @minimum 1
         */
        idVendedor: number;
        /**
         * Resource ID for idMeta.
         * @minimum 1
         */
        idMeta: number;
        /** Request body. */
        body: {
          /** Target value. */
          valor?: number;
          /** Notes. */
          observacoes?: string | null;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Edit service details or mark the service as deleted. */
    "olist_tiny.update_service": {
      input: {
        /**
         * Resource ID for idServico.
         * @minimum 1
         */
        idServico: number;
        /** Request body. */
        body: {
          /** Code. */
          codigo?: string | null;
          /** Price. */
          preco?: number | null;
          /** Unit. */
          unidade?: string | null;
          /** Active, inactive or deleted. */
          situacao?: "A" | "I" | "E" | null;
          /** SPED item type. */
          tipoItemSped?: "00" | "01" | "02" | "03" | "04" | "05" | "06" | "07" | "08" | "09" | "10" | "99" | null;
          /** Service list code. */
          codigoListaServicos?: string | null;
          /** NBS code. */
          nbs?: string | null;
          /** Additional description. */
          descricaoComplementar?: string | null;
          /** Notes. */
          observacoes?: string | null;
          /** Name. */
          nome?: string | null;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Update a service order. */
    "olist_tiny.update_service_order": {
      input: {
        /**
         * Resource ID for idOrdemServico.
         * @minimum 1
         */
        idOrdemServico: number;
        /** Request body. */
        body: {
          /** Request body. */
          cliente?: {
            /** Contact ID. */
            id?: number | null;
          };
          /** Request body. */
          listaPreco?: {
            /** Price list ID. */
            id?: number | null;
          };
          /** Description. */
          descricao?: string | null;
          /** Final remarks. */
          consideracaoFinal?: string | null;
          /** Start date. */
          dataInicio?: string | null;
          /** Expected date. */
          dataPrevista?: string | null;
          /** Completion date. */
          dataConclusao?: string | null;
          /** Discount. */
          valorDesconto?: number | null;
          /** Notes. */
          observacao?: string | null;
          /** Internal notes. */
          observacaoInterna?: string | null;
          /** Service lines. */
          servicos?: Array<{
            /** Request body. */
            servico?: {
              /** Service ID. */
              id?: number | null;
            };
            /** Quantity. */
            quantidade?: number | null;
            /** Unit price. */
            valorUnitario?: number | null;
            /** Discount percent. */
            porcentagemDesconto?: number | null;
            /** Include in quote. */
            orcar?: boolean;
          }> | null;
          /** ERP record. */
          vendedor?: Record<string, unknown>;
          /** Technician. */
          tecnico?: string | null;
          /** Markers. */
          marcadores?: Array<{
            /** Description. */
            descricao?: string | null;
          }> | null;
          /** Attachments. */
          anexos?: Array<{
            /** Attachment URL. */
            url?: string | null;
          }> | null;
          /** ERP record. */
          pagamento?: Record<string, unknown>;
          /** ERP record. */
          assistenciaTecnica?: Record<string, unknown>;
          /** Warehouse. */
          deposito?: {
            /** Record ID. */
            id: number;
          };
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Change service order status, including cancellation. */
    "olist_tiny.update_service_order_status": {
      input: {
        /**
         * Resource ID for idOrdemServico.
         * @minimum 1
         */
        idOrdemServico: number;
        /** Request body. */
        body: {
          /** 0 open, 1 quoted, 2 completed, 3 finalized, 4 rejected, 5 approved, 6 in progress, 7 cancelled. */
          situacao: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Update package and logistics information. */
    "olist_tiny.update_shipment": {
      input: {
        /**
         * Resource ID for idAgrupamento.
         * @minimum 1
         */
        idAgrupamento: number;
        /**
         * Resource ID for idExpedicao.
         * @minimum 1
         */
        idExpedicao: number;
        /** Request body. */
        body: {
          /** Description. */
          descricao?: string | null;
          /** ERP record. */
          volume?: Record<string, unknown>;
          /** ERP record. */
          logistica?: Record<string, unknown>;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Update a product variant. */
    "olist_tiny.update_variant": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /**
         * Resource ID for idVariacao.
         * @minimum 1
         */
        idVariacao: number;
        /** Request body. */
        body: {
          /** Stock keeping unit. */
          sku: string;
          /** GTIN. */
          gtin?: string | null;
          /** Additional description. */
          descricaoComplementar?: string | null;
          /** Unit. */
          unidade?: string | null;
          /** Units per box. */
          unidadePorCaixa?: string | null;
          /** NCM code. */
          ncm?: string | null;
          /** Origin code. */
          origem?: number | null;
          /** CEST code. */
          codigoEspecificadorSubstituicaoTributaria?: string | null;
          /** Warranty. */
          garantia?: string | null;
          /** Notes. */
          observacoes?: string | null;
          /** Request body. */
          marca?: {
            /** Brand ID. */
            id?: number | null;
          };
          /** Request body. */
          categoria?: {
            /** Category ID. */
            id?: number | null;
          };
          /** Request body. */
          precos?: {
            /** Price. */
            preco?: number | null;
            /** Promotional price. */
            precoPromocional?: number | null;
            /** Cost price. */
            precoCusto?: number | null;
          };
          /** Dimensions. */
          dimensoes?: Record<string, unknown>;
          /** Tax details. */
          tributacao?: Record<string, unknown>;
          /** SEO metadata. */
          seo?: Record<string, unknown>;
          /** Suppliers. */
          fornecedores?: Array<Record<string, unknown>>;
          /** Request body. */
          estoque?: {
            /** Track stock. */
            controlar?: boolean;
            /** Made to order. */
            sobEncomenda?: boolean;
            /** Minimum stock. */
            minimo?: number | null;
            /** Maximum stock. */
            maximo?: number | null;
            /** Preparation days. */
            diasPreparacao?: number | null;
            /** Storage location. */
            localizacao?: string | null;
          } | null;
        };
      };
      output: {
        /** Request succeeded. */
        success: boolean;
      };
    };
    /** Update variant cost entries. */
    "olist_tiny.update_variant_costs": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /**
         * Resource ID for idVariacao.
         * @minimum 1
         */
        idVariacao: number;
        /** Cost updates. */
        body: Array<{
          /** Record ID. */
          id: number;
          /** Cost price. */
          precoCusto?: number;
          /** Average cost. */
          custoMedio?: number;
          /** Cost date. */
          data?: string;
          /** Current balance. */
          saldoAtual?: number;
          /** Prior balance. */
          saldoAnterior?: number;
          /** Recoverable taxes. */
          impostosRecuperaveis?: number;
          /** Sale price. */
          precoVenda?: number;
        }>;
      };
      output: {
        /** Records. */
        items: Array<Record<string, unknown>>;
      };
    };
    /** Update variant pricing. */
    "olist_tiny.update_variant_price": {
      input: {
        /**
         * Resource ID for idProduto.
         * @minimum 1
         */
        idProduto: number;
        /**
         * Resource ID for idVariacao.
         * @minimum 1
         */
        idVariacao: number;
        /** Request body. */
        body: {
          /** Price. */
          preco?: number;
          /** Promotional price. Zero removes it, null or omission keeps it. */
          precoPromocional?: number | null;
        };
      };
      output: {
        /** Price. */
        preco?: number | null;
        /** Promotional price. */
        precoPromocional?: number | null;
        [key: string]: unknown;
      };
    };
  }
}
