import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Add components to a product composition. */
    "bling.add_product_components": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProdutoEstrutura: number;
        /**
         * Components to add.
         * @minItems 1
         */
        body: Array<{
          /** Resource reference. */
          produto: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Component quantity. */
          quantidade: number;
        }>;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Calculate taxes for a product under an existing fiscal operation nature using caller-supplied destination and tax regime. */
    "bling.calculate_operation_taxes": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idNaturezaOperacao: number;
        /** Tax calculation inputs. */
        body: {
          /** 0 incoming, 1 outgoing. */
          tipoNota: 0 | 1;
          /** Recipient state. */
          uf: string;
          /** Resource reference. */
          municipio: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Include tax rule values. */
          obterRegras?: boolean;
          /** 1 Simples Nacional, 2 excess revenue threshold, 3 regular regime, 4 MEI. */
          crt?: 1 | 2 | 3 | 4;
          /** Store and business unit. */
          loja: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** Resource reference. */
            unidadeNegocio?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          };
          /** Product tax inputs. */
          produto: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** Unit price. */
            valorUnitario: number;
            /** Fiscal receipt indicator. */
            cupomFiscal: number;
            /** Product origin code. */
            origem: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
            /** Quantity. */
            quantidade: number;
          };
        };
      };
      output: {
        /** Tax calculation result. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Cancel boletos for an origin or individual account using the required Bling authorization code. */
    "bling.cancel_boletos": {
      input: {
        /** Boleto cancellation. */
        body: Record<string, unknown>;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Cancel a service invoice with a reason and justification. */
    "bling.cancel_service_invoice": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idNotaServico: number;
        /** Cancellation reason. */
        body: {
          /** 1 issuance error, 2 service not provided, 9 other. */
          codigoMotivo?: 1 | 2 | 9;
          /** Cancellation justification. */
          justificativa?: string;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Record a batch receipt, issue, or balance adjustment. The batch ID is supplied once in the action input. */
    "bling.create_batch_movement": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idLote: number;
        /** Batch movement. */
        body: {
          /** Quantity. */
          quantidade?: number;
          /** 1 receipt, 2 issue, 3 balance. */
          tipoLancamento?: 1 | 2 | 3;
          /** Notes. */
          observacao: string;
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a cash or bank ledger entry. */
    "bling.create_cash_entry": {
      input: {
        /** Cash or bank ledger entry. */
        body: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          data: string;
          /** Entry amount. */
          valor: number;
          /** C credit, D debit. */
          debCred: "C" | "D";
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          competencia: string;
          /** Notes. */
          observacoes: string;
          /** Financial account. */
          contaFinanceira?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
          };
          /** Category. */
          categoria?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
          };
          /** Source record. */
          origem?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
          };
          /** Contact. */
          contato?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
          };
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create an NFC-e invoice draft. Use send_consumer_invoice to submit it for issuance. */
    "bling.create_consumer_invoice": {
      input: {
        /** Fiscal invoice. Tax classification choices must come from the caller or existing Bling configuration. */
        body: {
          /** 0 incoming, 1 outgoing. */
          tipo: 0 | 1;
          /** Invoice number. */
          numero: string;
          /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
          dataOperacao: string;
          /** Invoice recipient. */
          contato: {
            /** Name. */
            nome: string;
            /** F individual, J company, E foreign. */
            tipoPessoa: "F" | "J" | "E";
            /** CPF or CNPJ. */
            numeroDocumento: string;
            /** State tax registration. */
            ie?: string;
            /** Identity document. */
            rg?: string;
            /** 1 taxpayer, 2 exempt, 9 non-taxpayer. */
            contribuinte: 1 | 2 | 9;
            /** Phone. */
            telefone?: string;
            /** Email. */
            email?: string;
            /** Recipient address. */
            endereco?: {
              /** Street address. */
              endereco?: string;
              /** Postal code. */
              cep?: string;
              /** District. */
              bairro?: string;
              /** City. */
              municipio?: string;
              /** State abbreviation; EX for foreign addresses. */
              uf?: string;
              /** Street number. */
              numero?: string;
              /** Address complement. */
              complemento?: string;
              /** Country name for foreign recipients. */
              pais?: string;
            };
          };
          /** Resource reference. */
          naturezaOperacao: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Store. */
          loja?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** Store order number. */
            numero?: string;
          };
          /** Whether this is a foreign transaction. */
          operacaoComExterior?: boolean;
          /** Export departure. */
          exportacao?: {
            /** Departure location. */
            localEmbarque?: string;
            /** Departure state. */
            ufEmbarque?: string;
          };
          /** 1 normal, 2 supplemental, 3 adjustment, 4 return, 5 credit, 6 debit. */
          finalidade?: 1 | 2 | 3 | 4 | 5 | 6;
          /** Credit or debit subtype; required for finalidade 5 or 6. */
          tipoNota?: string;
          /** Insurance. */
          seguro?: number;
          /** Expenses. */
          despesas?: number;
          /** Discount. */
          desconto?: number;
          /** Notes. */
          observacoes?: string;
          /** Referenced fiscal document. */
          documentoReferenciado?: {
            /** Fiscal document model. */
            modelo: "1" | "2" | "2D" | "4" | "55" | "65";
            /** Original issue month in YYMM format. */
            data?: string;
            /** Original invoice number. */
            numero?: string;
            /** Original invoice series. */
            serie?: string;
            /** Original receipt COO. */
            contadorOrdemOperacao?: string;
            /** Original invoice access key. */
            chaveAcesso?: string;
          };
          /** Referenced fiscal documents. */
          documentosReferenciados?: Array<{
            /** Fiscal document model. */
            modelo: "1" | "2" | "2D" | "4" | "55" | "65";
            /** Original issue month in YYMM format. */
            data?: string;
            /** Original invoice number. */
            numero?: string;
            /** Original invoice series. */
            serie?: string;
            /** Original receipt COO. */
            contadorOrdemOperacao?: string;
            /** Original invoice access key. */
            chaveAcesso?: string;
          }>;
          /** Invoice items. */
          itens?: Array<{
            /** SKU. */
            codigo: string;
            /** Description. */
            descricao?: string;
            /** Unit. */
            unidade?: string;
            /** Quantity. */
            quantidade?: number;
            /** Unit price. */
            valor?: number;
            /** P product, S service. */
            tipo?: "P" | "S";
            /** Gross weight. */
            pesoBruto?: number;
            /** Net weight. */
            pesoLiquido?: number;
            /** Purchase order number. */
            numeroPedidoCompra?: string;
            /** NCM classification. */
            classificacaoFiscal?: string;
            /** CEST code. */
            cest?: string;
            /** Service code. */
            codigoServico?: string;
            /** Brazilian product origin code. */
            origem?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
            /** Additional information. */
            informacoesAdicionais?: string;
            /** Referenced invoice item. */
            documentoReferenciado?: {
              /** Original invoice access key. */
              chaveAcesso?: string;
              /** Original item number. */
              numeroItem?: string;
            };
            /** Taxable unit. */
            unidadeTributavel?: {
              /** Taxable unit, when different from the commercial unit. */
              unidade?: string;
              /** Taxable quantity. */
              quantidade?: number;
            };
            /** Export details. */
            exportacao?: {
              /** Drawback concession number. */
              drawback?: string;
              /** Export registration number. */
              registroExportacao?: string;
              /** Original NF-e access key. */
              chaveAcessoNFe?: string;
            };
          }>;
          /** Installments. */
          parcelas?: Array<{
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            data: string;
            /** Amount. */
            valor: number;
            /** Notes. */
            observacoes?: string;
            /** Payment authorization code or NSU. */
            caut?: string;
            /** Resource reference. */
            formaPagamento?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          }>;
          /** Invoice shipping. */
          transporte?: {
            /** 0 sender, 1 recipient, 2 third party, 3 own sender transport, 4 own recipient transport, 9 no transport. */
            fretePorConta?: 0 | 1 | 2 | 3 | 4 | 9;
            /** Freight amount. */
            frete?: number;
            /** Vehicle. */
            veiculo?: {
              /** License plate. */
              placa?: string;
              /** State. */
              uf?: string;
              /** Brand. */
              marca?: string;
            };
            /** Carrier. */
            transportador?: {
              /** Carrier name. */
              nome: string;
              /** CPF or CNPJ. */
              numeroDocumento?: string;
              /** State tax registration. */
              ie?: string;
              /** Carrier address. */
              endereco?: {
                /** Street. */
                endereco?: string;
                /** City. */
                municipio?: string;
                /** State. */
                uf?: string;
              };
            };
            /** Package totals. */
            volume?: {
              /** Package count. */
              quantidade?: number;
              /** Package type. */
              especie?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
              /** Package number. */
              numero?: string;
              /** Gross weight. */
              pesoBruto?: number;
              /** Net weight. */
              pesoLiquido?: number;
            };
            /** Shipping volumes. */
            volumes?: Array<{
              /** Shipping service. */
              servico: string;
              /** Tracking code. */
              codigoRastreamento?: string;
            }>;
            /** Label recipient. */
            etiqueta?: {
              /** Street address. */
              endereco?: string;
              /** Postal code. */
              cep?: string;
              /** District. */
              bairro?: string;
              /** City. */
              municipio?: string;
              /** State abbreviation; EX for foreign addresses. */
              uf?: string;
              /** Street number. */
              numero?: string;
              /** Address complement. */
              complemento?: string;
              /** Recipient name. */
              nome?: string;
            };
          };
          /** Referenced rural producer invoice. */
          notaFiscalProdutorRuralReferenciada?: {
            /** Invoice number. */
            numero: string;
            /** Series. */
            serie: string;
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            data: string;
          };
          /** Marketplace intermediary. */
          intermediador?: {
            /** CNPJ. */
            cnpj: string;
            /** Marketplace username. */
            nomeUsuario: string;
          };
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a customer, supplier, or other contact in Bling. */
    "bling.create_contact": {
      input: {
        /** Contact details. Company-specific mandatory fields are enforced by Bling. */
        body: {
          /** Contact name. */
          nome: string;
          /** Contact code. */
          codigo?: string;
          /** A active, I inactive, E deleted, S without transactions. */
          situacao: "A" | "I" | "E" | "S";
          /** CPF or CNPJ tax identifier. */
          numeroDocumento?: string;
          /** Phone number. */
          telefone?: string;
          /** Mobile phone number. */
          celular?: string;
          /** Trading name. */
          fantasia?: string;
          /** J company, F individual, E foreign person. */
          tipo: "J" | "F" | "E";
          /** 1 ICMS taxpayer, 2 exempt, 9 non-taxpayer. */
          indicadorIe?: 1 | 2 | 9;
          /** State tax registration. */
          ie?: string;
          /** Identity document. */
          rg?: string;
          /** Municipal tax registration. */
          inscricaoMunicipal?: string;
          /** Identity document issuer. */
          orgaoEmissor?: string;
          /** Email address. */
          email?: string;
          /** Invoice delivery email. */
          emailNotaFiscal?: string;
          /** Additional contact information. */
          informacoesContato?: string;
          /** N private, M municipal, E state, F federal. */
          orgaoPublico?: "N" | "M" | "E" | "F";
          /** Contact addresses. */
          endereco?: {
            /** General address. */
            geral?: {
              /** Street address. */
              endereco?: string;
              /** Postal code. */
              cep?: string;
              /** District. */
              bairro?: string;
              /** City. */
              municipio?: string;
              /** State abbreviation; EX for foreign addresses. */
              uf?: string;
              /** Street number. */
              numero?: string;
              /** Address complement. */
              complemento?: string;
            };
            /** Billing address. */
            cobranca?: {
              /** Street address. */
              endereco?: string;
              /** Postal code. */
              cep?: string;
              /** District. */
              bairro?: string;
              /** City. */
              municipio?: string;
              /** State abbreviation; EX for foreign addresses. */
              uf?: string;
              /** Street number. */
              numero?: string;
              /** Address complement. */
              complemento?: string;
            };
          };
          /** Resource reference. */
          vendedor?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Additional personal details. */
          dadosAdicionais?: {
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            dataNascimento?: string;
            /** Sex. */
            sexo?: "M" | "F";
            /** Place of birth. */
            naturalidade?: string;
          };
          /** Financial settings. */
          financeiro?: {
            /** Credit limit. */
            limiteCredito?: number;
            /** Installment count or payment terms. */
            condicaoPagamento?: string;
            /** Resource reference. */
            categoria?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          };
          /** Foreign country. */
          pais?: {
            /** Country name. */
            nome?: string;
          };
          /** Contact types; query list_contact_types for IDs. */
          tiposContato?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
            /** Description. */
            descricao?: string;
          }>;
          /** Contact people; existing IDs update entries, omitted IDs add entries. */
          pessoasContato?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
            /** Description. */
            descricao?: string;
          }>;
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a recurring contract with billing and invoice settings. */
    "bling.create_contract": {
      input: {
        /** Recurring contract and billing settings. */
        body: {
          /** Contract description. */
          descricao: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          data: string;
          /** Contract number. */
          numero: string;
          /** Contract amount. */
          valor: number;
          /** 0 inactive, 1 active, 2 settled, 3 exempt, 4 under evaluation. */
          situacao: 0 | 1 | 2 | 3 | 4;
          /** Resource reference. */
          contato: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Contract end month in YYYY-MM format. */
          dataFim: string;
          /** 1 fixed amount, 2 indexed. */
          tipoManutencao: 1 | 2;
          /** Issue a service order. */
          emitirOrdemServico: boolean;
          /** Notes. */
          observacoes: string;
          /** Salesperson commission. */
          vendedor: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** Commission terms. */
            comissao: {
              /** Commission rate. */
              aliquota: number;
              /** Commission installment count. */
              numeroParcelas: number;
            };
          };
          /** Resource reference. */
          categoria: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Contract discount. */
          desconto: {
            /** Discount amount. */
            valor: number;
            /** Discount end month in YYYY-MM format. */
            dataFim: string;
          };
          /** Resource reference. */
          contaContabil: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          formaPagamento: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Recurring invoice settings. */
          notaFiscal?: {
            /** 1 no reference month, 2 current month, 3 previous month. */
            mes?: 1 | 2 | 3;
            /** 1 do not generate, 2 generate on billing. */
            gerar?: 1 | 2;
            /** 1 withhold income tax, 2 do not withhold, 3 use NFS-e defaults. */
            descontarImpostoRenda?: 1 | 2 | 3;
            /** Invoice text. */
            texto?: string;
            /** CFOP code. */
            cfop?: string;
            /** ISS settings. */
            iss?: {
              /** Withhold ISS. */
              descontar?: boolean;
              /** ISS percentage; zero uses the default. */
              aliquota?: number;
            };
            /** Invoice item. */
            item?: {
              /** Service code. */
              codigoServico?: string;
              /** Resource reference. */
              produto?: {
                /**
                 * Resource ID.
                 * @minimum 1
                 */
                id: number;
              };
            };
          };
          /** Billing schedule. */
          cobranca: {
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            dataBase?: string;
            /** Resource reference. */
            contato?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Due date rules. */
            vencimento?: {
              /** 1 current month, 2 next month, 3 two months later. */
              tipo?: 1 | 2 | 3;
              /** Day of month; Bling uses the last valid day when necessary. */
              dia?: number;
              /** 1 monthly, 2 bimonthly, 3 quarterly, 4 semiannual, 5 annual, 6 biennial, 7 triennial. */
              periodicidade?: 1 | 2 | 3 | 4 | 5 | 6 | 7;
            };
          };
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a custom field for a module. */
    "bling.create_custom_field": {
      input: {
        /** New custom field. */
        body: {
          /** Field name; ignored on update. */
          nome: string;
          /** 0 inactive, 1 active. */
          situacao?: 0 | 1;
          /** Placeholder. */
          placeholder?: string;
          /** Whether the field is mandatory. */
          obrigatorio?: boolean;
          /** Field options. */
          opcoes?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** Option name. */
            nome: string;
          }>;
          /** Size limits. */
          tamanho?: {
            /** Minimum size. */
            minimo?: number;
            /** Maximum size. */
            maximo?: number;
          };
          /** Group references. */
          agrupadores?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          }>;
          /** Resource reference. */
          modulo: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          tipoCampo: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create an income or expense category. */
    "bling.create_financial_category": {
      input: {
        /** Income or expense category. */
        body: {
          /**
           * Parent category ID; zero for a root category.
           * @minimum 0
           */
          idCategoriaPai?: number;
          /** Description. */
          descricao: string;
          /** 1 expense, 2 income, 3 both. */
          tipo: 1 | 2 | 3;
          /** Income-statement group code. */
          grupoDRE?: 1 | 2 | 3 | 7 | 8 | 9 | 10 | 11 | 13;
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create an NF-e invoice draft. Use send_invoice to submit it for issuance. */
    "bling.create_invoice": {
      input: {
        /** Fiscal invoice. Tax classification choices must come from the caller or existing Bling configuration. */
        body: {
          /** 0 incoming, 1 outgoing. */
          tipo: 0 | 1;
          /** Invoice number. */
          numero: string;
          /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
          dataOperacao: string;
          /** Invoice recipient. */
          contato: {
            /** Name. */
            nome: string;
            /** F individual, J company, E foreign. */
            tipoPessoa: "F" | "J" | "E";
            /** CPF or CNPJ. */
            numeroDocumento: string;
            /** State tax registration. */
            ie?: string;
            /** Identity document. */
            rg?: string;
            /** 1 taxpayer, 2 exempt, 9 non-taxpayer. */
            contribuinte: 1 | 2 | 9;
            /** Phone. */
            telefone?: string;
            /** Email. */
            email?: string;
            /** Recipient address. */
            endereco?: {
              /** Street address. */
              endereco?: string;
              /** Postal code. */
              cep?: string;
              /** District. */
              bairro?: string;
              /** City. */
              municipio?: string;
              /** State abbreviation; EX for foreign addresses. */
              uf?: string;
              /** Street number. */
              numero?: string;
              /** Address complement. */
              complemento?: string;
              /** Country name for foreign recipients. */
              pais?: string;
            };
          };
          /** Resource reference. */
          naturezaOperacao: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Store. */
          loja?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** Store order number. */
            numero?: string;
          };
          /** Whether this is a foreign transaction. */
          operacaoComExterior?: boolean;
          /** Export departure. */
          exportacao?: {
            /** Departure location. */
            localEmbarque?: string;
            /** Departure state. */
            ufEmbarque?: string;
          };
          /** 1 normal, 2 supplemental, 3 adjustment, 4 return, 5 credit, 6 debit. */
          finalidade?: 1 | 2 | 3 | 4 | 5 | 6;
          /** Credit or debit subtype; required for finalidade 5 or 6. */
          tipoNota?: string;
          /** Insurance. */
          seguro?: number;
          /** Expenses. */
          despesas?: number;
          /** Discount. */
          desconto?: number;
          /** Notes. */
          observacoes?: string;
          /** Referenced fiscal document. */
          documentoReferenciado?: {
            /** Fiscal document model. */
            modelo: "1" | "2" | "2D" | "4" | "55" | "65";
            /** Original issue month in YYMM format. */
            data?: string;
            /** Original invoice number. */
            numero?: string;
            /** Original invoice series. */
            serie?: string;
            /** Original receipt COO. */
            contadorOrdemOperacao?: string;
            /** Original invoice access key. */
            chaveAcesso?: string;
          };
          /** Referenced fiscal documents. */
          documentosReferenciados?: Array<{
            /** Fiscal document model. */
            modelo: "1" | "2" | "2D" | "4" | "55" | "65";
            /** Original issue month in YYMM format. */
            data?: string;
            /** Original invoice number. */
            numero?: string;
            /** Original invoice series. */
            serie?: string;
            /** Original receipt COO. */
            contadorOrdemOperacao?: string;
            /** Original invoice access key. */
            chaveAcesso?: string;
          }>;
          /** Invoice items. */
          itens?: Array<{
            /** SKU. */
            codigo: string;
            /** Description. */
            descricao?: string;
            /** Unit. */
            unidade?: string;
            /** Quantity. */
            quantidade?: number;
            /** Unit price. */
            valor?: number;
            /** P product, S service. */
            tipo?: "P" | "S";
            /** Gross weight. */
            pesoBruto?: number;
            /** Net weight. */
            pesoLiquido?: number;
            /** Purchase order number. */
            numeroPedidoCompra?: string;
            /** NCM classification. */
            classificacaoFiscal?: string;
            /** CEST code. */
            cest?: string;
            /** Service code. */
            codigoServico?: string;
            /** Brazilian product origin code. */
            origem?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
            /** Additional information. */
            informacoesAdicionais?: string;
            /** Referenced invoice item. */
            documentoReferenciado?: {
              /** Original invoice access key. */
              chaveAcesso?: string;
              /** Original item number. */
              numeroItem?: string;
            };
            /** Taxable unit. */
            unidadeTributavel?: {
              /** Taxable unit, when different from the commercial unit. */
              unidade?: string;
              /** Taxable quantity. */
              quantidade?: number;
            };
            /** Export details. */
            exportacao?: {
              /** Drawback concession number. */
              drawback?: string;
              /** Export registration number. */
              registroExportacao?: string;
              /** Original NF-e access key. */
              chaveAcessoNFe?: string;
            };
          }>;
          /** Installments. */
          parcelas?: Array<{
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            data: string;
            /** Amount. */
            valor: number;
            /** Notes. */
            observacoes?: string;
            /** Payment authorization code or NSU. */
            caut?: string;
            /** Resource reference. */
            formaPagamento?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          }>;
          /** Invoice shipping. */
          transporte?: {
            /** 0 sender, 1 recipient, 2 third party, 3 own sender transport, 4 own recipient transport, 9 no transport. */
            fretePorConta?: 0 | 1 | 2 | 3 | 4 | 9;
            /** Freight amount. */
            frete?: number;
            /** Vehicle. */
            veiculo?: {
              /** License plate. */
              placa?: string;
              /** State. */
              uf?: string;
              /** Brand. */
              marca?: string;
            };
            /** Carrier. */
            transportador?: {
              /** Carrier name. */
              nome: string;
              /** CPF or CNPJ. */
              numeroDocumento?: string;
              /** State tax registration. */
              ie?: string;
              /** Carrier address. */
              endereco?: {
                /** Street. */
                endereco?: string;
                /** City. */
                municipio?: string;
                /** State. */
                uf?: string;
              };
            };
            /** Package totals. */
            volume?: {
              /** Package count. */
              quantidade?: number;
              /** Package type. */
              especie?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
              /** Package number. */
              numero?: string;
              /** Gross weight. */
              pesoBruto?: number;
              /** Net weight. */
              pesoLiquido?: number;
            };
            /** Shipping volumes. */
            volumes?: Array<{
              /** Shipping service. */
              servico: string;
              /** Tracking code. */
              codigoRastreamento?: string;
            }>;
            /** Label recipient. */
            etiqueta?: {
              /** Street address. */
              endereco?: string;
              /** Postal code. */
              cep?: string;
              /** District. */
              bairro?: string;
              /** City. */
              municipio?: string;
              /** State abbreviation; EX for foreign addresses. */
              uf?: string;
              /** Street number. */
              numero?: string;
              /** Address complement. */
              complemento?: string;
              /** Recipient name. */
              nome?: string;
            };
          };
          /** Referenced rural producer invoice. */
          notaFiscalProdutorRuralReferenciada?: {
            /** Invoice number. */
            numero: string;
            /** Series. */
            serie: string;
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            data: string;
          };
          /** Marketplace intermediary. */
          intermediador?: {
            /** CNPJ. */
            cnpj: string;
            /** Marketplace username. */
            nomeUsuario: string;
          };
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a custom logistics provider with shipping services. */
    "bling.create_logistics": {
      input: {
        /** New logistics provider. */
        body: {
          /** Logistics provider description. */
          descricao: string;
          /** H enabled, D disabled. */
          situacao: "H" | "D";
          /** Shipping services. */
          servicos?: Array<{
            /** Shipping service description. */
            descricao?: string;
            /** Service code. */
            codigo?: string;
            /** Service aliases. */
            aliases?: Array<string>;
            /** Whether the service is active. */
            ativo?: boolean;
            /** Freight amount per order item. */
            freteItem?: number;
            /** Estimated delivery in business days. */
            estimativaEntrega?: number;
            /** Service code ID. */
            idCodigoServico?: string;
            /** Resource reference. */
            transportador?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          }>;
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a marketplace listing with attributes, images, and optional variations. */
    "bling.create_marketplace_listing": {
      input: {
        /** Marketplace listing. */
        body: {
          /** Resource reference. */
          produto: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Marketplace integration. */
          integracao: {
            /** Integration type, such as MercadoLivre. */
            tipo: string;
          };
          /** Resource reference. */
          loja: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Listing name. */
          nome?: string;
          /** Listing description. */
          descricao?: string;
          /** Listing prices. */
          preco?: {
            /** Price. */
            valor?: number;
            /** Promotional price. */
            promocional?: number;
          };
          /** External listing. */
          anuncioLoja?: {
            /** External listing ID. */
            id?: string;
          };
          /** Listing stock warehouses. */
          estoques?: {
            /**
             * Resource IDs.
             * @minItems 1
             */
            itens?: Array<number>;
          };
          /** Marketplace category. */
          categoria?: {
            /** External category ID. */
            id?: string;
          };
          /** Marketplace attributes. */
          atributos?: Array<{
            /** Attribute ID. */
            id?: string;
            /** Attribute value. */
            valor?: string;
          }>;
          /** Listing images hosted at URLs fetched by Bling. */
          imagens?: Array<{
            /** Image URL. */
            url?: string;
            /** Display order. */
            ordem?: number;
          }>;
          /** Mercado Livre listing settings. */
          mercadoLivre?: {
            /** Listing modality. */
            modalidade?: string;
            /** Resource reference. */
            catalogo?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Resource reference. */
            grade?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Shipping settings. */
            frete?: {
              /** Free shipping. */
              gratis?: boolean;
              /** Shipping type. */
              tipo?: number;
            };
            /** User product. */
            produtoUsuario?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id?: number;
              /** Whether user product is active. */
              ativo?: boolean;
            };
          };
          /** Listing variations. */
          variacoes?: Array<{
            /** Resource reference. */
            produto: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Marketplace integration. */
            integracao: {
              /** Integration type, such as MercadoLivre. */
              tipo: string;
            };
            /** Resource reference. */
            loja: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Listing name. */
            nome?: string;
            /** Listing description. */
            descricao?: string;
            /** Listing prices. */
            preco?: {
              /** Price. */
              valor?: number;
              /** Promotional price. */
              promocional?: number;
            };
            /** External listing. */
            anuncioLoja?: {
              /** External listing ID. */
              id?: string;
            };
            /** Listing stock warehouses. */
            estoques?: {
              /**
               * Resource IDs.
               * @minItems 1
               */
              itens?: Array<number>;
            };
            /** Marketplace category. */
            categoria?: {
              /** External category ID. */
              id?: string;
            };
            /** Marketplace attributes. */
            atributos?: Array<{
              /** Attribute ID. */
              id?: string;
              /** Attribute value. */
              valor?: string;
            }>;
            /** Listing images hosted at URLs fetched by Bling. */
            imagens?: Array<{
              /** Image URL. */
              url?: string;
              /** Display order. */
              ordem?: number;
            }>;
            /** Mercado Livre listing settings. */
            mercadoLivre?: {
              /** Listing modality. */
              modalidade?: string;
              /** Resource reference. */
              catalogo?: {
                /**
                 * Resource ID.
                 * @minimum 1
                 */
                id: number;
              };
              /** Resource reference. */
              grade?: {
                /**
                 * Resource ID.
                 * @minimum 1
                 */
                id: number;
              };
              /** Shipping settings. */
              frete?: {
                /** Free shipping. */
                gratis?: boolean;
                /** Shipping type. */
                tipo?: number;
              };
              /** User product. */
              produtoUsuario?: {
                /**
                 * Resource ID.
                 * @minimum 1
                 */
                id?: number;
                /** Whether user product is active. */
                ativo?: boolean;
              };
            };
          }>;
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a payable, optionally with recurrence. */
    "bling.create_payable": {
      input: {
        /** Payable details. */
        body: {
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          vencimento: string;
          /** Account amount. */
          valor: number;
          /** Resource reference. */
          contato: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          formaPagamento?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataEmissao?: string;
          /** Internal document number. */
          numeroDocumento?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          competencia?: string;
          /** Account description. */
          historico?: string;
          /** Resource reference. */
          portador?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          categoria?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Remaining balance. */
          saldo?: number;
          /** Recurrence settings; recurrence type is ignored on update. */
          ocorrencia?: {
            /** 1 once, 2 installments, 3 monthly, 4 every two months, 5 quarterly, 6 semiannual, 7 annual, 8 fortnightly, 9 weekly. */
            tipo: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
            /** Use business days. */
            considerarDiasUteis?: boolean;
            /** Due day of month. */
            diaVencimento?: number;
            /** Number of installments. */
            numeroParcelas?: number;
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            dataLimite?: string;
            /** Due day of week. */
            diaSemanaVencimento?: number;
          };
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a payment method. */
    "bling.create_payment_method": {
      input: {
        /** Payment method. */
        body: {
          /** Description. */
          descricao: string;
          /** Brazilian payment type code, such as 1 cash, 3 credit card, 15 boleto, 17 dynamic PIX, 20 static PIX, 99 other. */
          tipoPagamento: 1 | 2 | 3 | 4 | 5 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 90 | 99;
          /** 0 inactive, 1 active. */
          situacao?: 0 | 1;
          /** 0 not default, 1 default, 2 default for returns. */
          padrao?: 0 | 1 | 2;
          /** 1 payments, 2 receipts, 3 both. */
          finalidade: 1 | 2 | 3;
          /** Interest percentage. */
          juros?: number;
          /** Penalty percentage. */
          multa?: number;
          /** Default payment terms. */
          condicao?: string;
          /** 1 payable/receivable, 2 financial ledger, 3 cash and banks. */
          destino: 1 | 2 | 3;
          /** Post on business days. */
          utilizaDiasUteis?: boolean;
          /** Payment fees. */
          taxas?: {
            /** Percentage fee. */
            aliquota?: number;
            /** Fixed fee. */
            valor?: number;
            /** Retention days. */
            prazo?: number;
          };
          /** Card settings. */
          dadosCartao?: {
            /** Card network code. */
            bandeira: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 99;
            /** 1 TEF, 2 POS. */
            tipo: 1 | 2;
            /** Acquirer CNPJ. */
            cnpjCredenciadora?: string;
            /** 0 manual, 1 automatic settlement. */
            autoLiquidacao?: 0 | 1;
          };
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a product, service, composition, or product with variations in Bling. */
    "bling.create_product": {
      input: {
        /** Product details. */
        body: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          /** Product name. */
          nome: string;
          /** SKU. */
          codigo?: string;
          /** Sale price. */
          preco?: number;
          /** P product, S service, N special service. */
          tipo: "P" | "S" | "N";
          /** A active, I inactive. */
          situacao: "A" | "I";
          /** S simple, V with variations, E composition. */
          formato: "S" | "V" | "E";
          /** Short description. */
          descricaoCurta?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataValidade?: string;
          /** Unit of measure. */
          unidade?: string;
          /** Net weight in kilograms. */
          pesoLiquido?: number;
          /** Gross weight in kilograms. */
          pesoBruto?: number;
          /** Number of packages. */
          volumes?: number;
          /** Items per box. */
          itensPorCaixa?: number;
          /** Product GTIN. */
          gtin?: string;
          /** Packaging GTIN. */
          gtinEmbalagem?: string;
          /** P own production, T outsourced. */
          tipoProducao?: "P" | "T";
          /** 0 unspecified, 1 new, 2 used. */
          condicao?: 0 | 1 | 2;
          /** Whether shipping is free. */
          freteGratis?: boolean;
          /** Brand. */
          marca?: string;
          /** Additional description. */
          descricaoComplementar?: string;
          /** External product link. */
          linkExterno?: string;
          /** Notes. */
          observacoes?: string;
          /** Discreet packaging description. */
          descricaoEmbalagemDiscreta?: string;
          /** Resource reference. */
          categoria?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Stock settings. */
          estoque?: {
            /** Minimum stock. */
            minimo?: number;
            /** Maximum stock. */
            maximo?: number;
            /** Cross-docking days. */
            crossdocking?: number;
            /** Storage location. */
            localizacao?: string;
          };
          /** When converting to variations: Z clears stock; T transfers parent stock to the first variation. */
          actionEstoque?: "Z" | "T";
          /** Product dimensions. */
          dimensoes?: {
            /** Width. */
            largura?: number;
            /** Height. */
            altura?: number;
            /** Depth. */
            profundidade?: number;
            /** 0 meters, 1 centimeters, 2 millimeters. */
            unidadeMedida?: 0 | 1 | 2;
          };
          /** Product tax settings. */
          tributacao?: {
            /** Origin code. */
            origem?: number;
            /** FCI number. */
            nFCI?: string;
            /** NCM classification. */
            ncm?: string;
            /** CEST classification. */
            cest?: string;
            /** Service list code. */
            codigoListaServicos?: string;
            /** SPED item type. */
            spedTipoItem?: string;
            /** Tax item code. */
            codigoItem?: string;
            /** Tax percentage. */
            percentualTributos?: number;
            /** Retained ST base. */
            valorBaseStRetencao?: number;
            /** Retained ST amount. */
            valorStRetencao?: number;
            /** Substitute ICMS amount. */
            valorICMSSubstituto?: number;
            /** TIPI exception code. */
            codigoExcecaoTipi?: string;
            /** IPI classification. */
            classeEnquadramentoIpi?: string;
            /** Fixed IPI amount. */
            valorIpiFixo?: number;
            /** IPI seal code. */
            codigoSeloIpi?: string;
            /** Fixed PIS amount. */
            valorPisFixo?: number;
            /** Fixed COFINS amount. */
            valorCofinsFixo?: number;
            /** ANP code. */
            codigoANP?: string;
            /** ANP description. */
            descricaoANP?: string;
            /** LPG percentage. */
            percentualGLP?: number;
            /** Domestic gas percentage. */
            percentualGasNacional?: number;
            /** Imported gas percentage. */
            percentualGasImportado?: number;
            /** Starting amount. */
            valorPartida?: number;
            /** 0 permitted, 1 restricted weapon use. */
            tipoArmamento?: 0 | 1;
            /** Weapon description. */
            descricaoCompletaArmamento?: string;
            /** Additional invoice item information. */
            dadosAdicionais?: string;
            /** Resource reference. */
            grupoProduto?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          };
          /** Product media; Bling fetches supplied URLs. */
          midia?: {
            /** Product video. */
            video?: {
              /** Video URL. */
              url?: string;
            };
            /** Product images. */
            imagens?: {
              /** Image URLs. */
              imagensURL?: Array<{
                /**
                 * Image URL.
                 * @format uri
                 */
                link: string;
              }>;
            };
          };
          /** Resource reference. */
          linhaProduto?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Product composition and stock behavior. */
          estrutura?: {
            /** F physical, V virtual stock. */
            tipoEstoque: "F" | "V";
            /** A product and components, M components, P product. */
            lancamentoEstoque: "A" | "M" | "P";
            /** Components. */
            componentes: Array<{
              /** Resource reference. */
              produto: {
                /**
                 * Resource ID.
                 * @minimum 1
                 */
                id: number;
              };
              /** Component quantity. */
              quantidade: number;
            }>;
          };
          /** Custom field values. */
          camposCustomizados?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            idCampoCustomizado: number;
            /**
             * Resource ID.
             * @minimum 1
             */
            idVinculo?: number;
            /** Value. */
            valor?: string;
            /** Option value. */
            item?: string;
          }>;
          /** Whether the product is dangerous goods under ANAC rules. */
          artigoPerigoso?: boolean;
          /** DUN packaging codes. */
          duns?: Array<{
            /** DUN code. */
            codigo: string;
            /** Packaging quantity. */
            quantidade: number;
          }>;
          /** Product variations. */
          variacoes?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
            /** Product name. */
            nome: string;
            /** SKU. */
            codigo?: string;
            /** Sale price. */
            preco?: number;
            /** P product, S service, N special service. */
            tipo: "P" | "S" | "N";
            /** A active, I inactive. */
            situacao: "A" | "I";
            /** S simple, E composition. */
            formato: "S" | "E";
            /** Short description. */
            descricaoCurta?: string;
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            dataValidade?: string;
            /** Unit of measure. */
            unidade?: string;
            /** Net weight in kilograms. */
            pesoLiquido?: number;
            /** Gross weight in kilograms. */
            pesoBruto?: number;
            /** Number of packages. */
            volumes?: number;
            /** Items per box. */
            itensPorCaixa?: number;
            /** Product GTIN. */
            gtin?: string;
            /** Packaging GTIN. */
            gtinEmbalagem?: string;
            /** P own production, T outsourced. */
            tipoProducao?: "P" | "T";
            /** 0 unspecified, 1 new, 2 used. */
            condicao?: 0 | 1 | 2;
            /** Whether shipping is free. */
            freteGratis?: boolean;
            /** Brand. */
            marca?: string;
            /** Additional description. */
            descricaoComplementar?: string;
            /** External product link. */
            linkExterno?: string;
            /** Notes. */
            observacoes?: string;
            /** Discreet packaging description. */
            descricaoEmbalagemDiscreta?: string;
            /** Resource reference. */
            categoria?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Stock settings. */
            estoque?: {
              /** Minimum stock. */
              minimo?: number;
              /** Maximum stock. */
              maximo?: number;
              /** Cross-docking days. */
              crossdocking?: number;
              /** Storage location. */
              localizacao?: string;
            };
            /** When converting to variations: Z clears stock; T transfers parent stock to the first variation. */
            actionEstoque?: "Z" | "T";
            /** Product dimensions. */
            dimensoes?: {
              /** Width. */
              largura?: number;
              /** Height. */
              altura?: number;
              /** Depth. */
              profundidade?: number;
              /** 0 meters, 1 centimeters, 2 millimeters. */
              unidadeMedida?: 0 | 1 | 2;
            };
            /** Product tax settings. */
            tributacao?: {
              /** Origin code. */
              origem?: number;
              /** FCI number. */
              nFCI?: string;
              /** NCM classification. */
              ncm?: string;
              /** CEST classification. */
              cest?: string;
              /** Service list code. */
              codigoListaServicos?: string;
              /** SPED item type. */
              spedTipoItem?: string;
              /** Tax item code. */
              codigoItem?: string;
              /** Tax percentage. */
              percentualTributos?: number;
              /** Retained ST base. */
              valorBaseStRetencao?: number;
              /** Retained ST amount. */
              valorStRetencao?: number;
              /** Substitute ICMS amount. */
              valorICMSSubstituto?: number;
              /** TIPI exception code. */
              codigoExcecaoTipi?: string;
              /** IPI classification. */
              classeEnquadramentoIpi?: string;
              /** Fixed IPI amount. */
              valorIpiFixo?: number;
              /** IPI seal code. */
              codigoSeloIpi?: string;
              /** Fixed PIS amount. */
              valorPisFixo?: number;
              /** Fixed COFINS amount. */
              valorCofinsFixo?: number;
              /** ANP code. */
              codigoANP?: string;
              /** ANP description. */
              descricaoANP?: string;
              /** LPG percentage. */
              percentualGLP?: number;
              /** Domestic gas percentage. */
              percentualGasNacional?: number;
              /** Imported gas percentage. */
              percentualGasImportado?: number;
              /** Starting amount. */
              valorPartida?: number;
              /** 0 permitted, 1 restricted weapon use. */
              tipoArmamento?: 0 | 1;
              /** Weapon description. */
              descricaoCompletaArmamento?: string;
              /** Additional invoice item information. */
              dadosAdicionais?: string;
              /** Resource reference. */
              grupoProduto?: {
                /**
                 * Resource ID.
                 * @minimum 1
                 */
                id: number;
              };
            };
            /** Product media; Bling fetches supplied URLs. */
            midia?: {
              /** Product video. */
              video?: {
                /** Video URL. */
                url?: string;
              };
              /** Product images. */
              imagens?: {
                /** Image URLs. */
                imagensURL?: Array<{
                  /**
                   * Image URL.
                   * @format uri
                   */
                  link: string;
                }>;
              };
            };
            /** Resource reference. */
            linhaProduto?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Product composition and stock behavior. */
            estrutura?: {
              /** F physical, V virtual stock. */
              tipoEstoque: "F" | "V";
              /** A product and components, M components, P product. */
              lancamentoEstoque: "A" | "M" | "P";
              /** Components. */
              componentes: Array<{
                /** Resource reference. */
                produto: {
                  /**
                   * Resource ID.
                   * @minimum 1
                   */
                  id: number;
                };
                /** Component quantity. */
                quantidade: number;
              }>;
            };
            /** Custom field values. */
            camposCustomizados?: Array<{
              /**
               * Resource ID.
               * @minimum 1
               */
              idCampoCustomizado: number;
              /**
               * Resource ID.
               * @minimum 1
               */
              idVinculo?: number;
              /** Value. */
              valor?: string;
              /** Option value. */
              item?: string;
            }>;
            /** Whether the product is dangerous goods under ANAC rules. */
            artigoPerigoso?: boolean;
            /** DUN packaging codes. */
            duns?: Array<{
              /** DUN code. */
              codigo: string;
              /** Packaging quantity. */
              quantidade: number;
            }>;
            /** Variation attributes. */
            variacao: {
              /** Variation name. */
              nome?: string;
              /** Display order. */
              ordem?: number;
              /** Parent product. */
              produtoPai?: {
                /** Clone parent information. */
                cloneInfo?: boolean;
              };
            };
          }>;
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a product category, optionally under a parent. */
    "bling.create_product_category": {
      input: {
        /** New product category. */
        body: {
          /** Description. */
          descricao: string;
          /** Resource reference. */
          categoriaPai?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a product group, optionally under a parent. */
    "bling.create_product_group": {
      input: {
        /** Product group. */
        body: {
          /** Group name. */
          nome: string;
          /** Parent product group. */
          grupoProdutoPai?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** Parent group name. */
            nome?: string;
          };
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Link a supplier to a product with purchase prices. */
    "bling.create_product_supplier": {
      input: {
        /** Product supplier link. */
        body: {
          /** Supplier product description. */
          descricao?: string;
          /** Supplier SKU. */
          codigo?: string;
          /** Cost price including allocated freight and taxes. */
          precoCusto?: number;
          /** Purchase price. */
          precoCompra?: number;
          /** Set as default supplier. False does not unset an existing default. */
          padrao?: boolean;
          /** Warranty in months. */
          garantia?: number;
          /** Resource reference. */
          produto: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          fornecedor: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a production order. */
    "bling.create_production_order": {
      input: {
        /** Production order. */
        body: {
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataPrevisaoInicio?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataPrevisaoFinal?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataInicio?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataFim?: string;
          /** Order number. */
          numero: number;
          /** Responsible person. */
          responsavel?: string;
          /** Origin and destination warehouses. */
          deposito: {
            /**
             * Resource ID.
             * @minimum 1
             */
            idDestino?: number;
            /**
             * Resource ID.
             * @minimum 1
             */
            idOrigem?: number;
          };
          /** Production status. */
          situacao: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Products to manufacture. */
          itens?: Array<{
            /** Resource reference. */
            produto?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Quantity. */
            quantidade?: number;
          }>;
          /** Notes. */
          observacoes?: string;
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a purchase order for a supplier. */
    "bling.create_purchase_order": {
      input: {
        /** Purchase order. */
        body: {
          /** Order number. */
          numero?: number;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          data?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataPrevista?: string;
          /** Resource reference. */
          fornecedor: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Purchase status; ignored on creation. */
          situacao?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
            /** 0 open, 1 fulfilled, 2 cancelled, 3 in progress. */
            valor?: 0 | 1 | 2 | 3;
          };
          /** Purchase order code. */
          ordemCompra?: string;
          /** Notes. */
          observacoes?: string;
          /** Internal notes. */
          observacoesInternas?: string;
          /** Discount. */
          desconto?: {
            /** Discount amount. */
            valor: number;
            /** REAL currency amount, PERCENTUAL percentage. */
            unidade?: "REAL" | "PERCENTUAL";
          };
          /** Resource reference. */
          categoria?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Order taxes. */
          tributacao?: {
            /** Total ICMS. */
            totalICMS?: number;
          };
          /** Purchase shipping. */
          transporte?: {
            /** Freight amount. */
            frete?: number;
            /** Carrier. */
            transportador?: string;
            /** 0 sender, 1 recipient, 2 third party, 3 own sender transport, 4 own recipient transport, 9 no transport. */
            fretePorConta?: 0 | 1 | 2 | 3 | 4 | 9;
            /** Gross weight. */
            pesoBruto?: number;
            /** Package count. */
            volumes?: number;
          };
          /**
           * Purchase items.
           * @minItems 1
           */
          itens: Array<{
            /** Description. */
            descricao: string;
            /** Supplier SKU. */
            codigoFornecedor?: string;
            /** Unit. */
            unidade?: string;
            /** Unit price. */
            valor: number;
            /** Quantity. */
            quantidade?: number;
            /** IPI rate. */
            aliquotaIPI?: number;
            /** Detailed description. */
            descricaoDetalhada?: string;
            /** Linked invoice. */
            notaFiscal?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id?: number;
              /** Linked quantity. */
              quantidade?: number;
            };
            /** Resource reference. */
            produto?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          }>;
          /** Purchase installments. */
          parcelas?: Array<{
            /** Amount. */
            valor: number;
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            dataVencimento: string;
            /** Notes. */
            observacao?: string;
            /** Resource reference. */
            formaPagamento?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          }>;
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a commercial proposal. */
    "bling.create_quote": {
      input: {
        /** Commercial proposal. */
        body: {
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          data?: string;
          /** Proposal status. */
          situacao?: string;
          /** Proposal number. */
          numero?: number;
          /** Resource reference. */
          contato?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Store and business unit. */
          loja?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** Resource reference. */
            unidadeNegocio?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          };
          /** Discount. */
          desconto?: number;
          /** Other expenses. */
          outrasDespesas?: number;
          /** Warranty. */
          garantia?: number;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataProximoContato?: string;
          /** Notes. */
          observacoes?: string;
          /** Internal notes. */
          observacaoInterna?: string;
          /** Other items total. */
          totalOutrosItens?: number;
          /** Attention to. */
          aosCuidadosDe?: string;
          /** Introduction. */
          introducao?: string;
          /** Delivery terms. */
          prazoEntrega?: string;
          /** Resource reference. */
          vendedor?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Proposal items. */
          itens: Array<{
            /** Product. */
            produto?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id?: number;
              /** Description. */
              descricao?: string;
            };
            /** SKU. */
            codigo?: string;
            /** Unit. */
            unidade?: string;
            /** Quantity. */
            quantidade?: number;
            /** Discount. */
            desconto?: number;
            /** Unit price. */
            valor?: number;
            /** Detailed description. */
            descricaoDetalhada?: string;
          }>;
          /** Proposal installments. */
          parcelas: Array<{
            /** Days until payment. */
            numeroDias?: number;
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            dataVencimento?: string;
            /** Amount. */
            valor?: number;
            /** Notes. */
            observacoes?: string;
            /** Resource reference. */
            formaPagamento?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          }>;
          /** Proposal shipping. */
          transporte?: {
            /** 0 sender, 1 recipient, 2 third party, 3 own sender transport, 4 own recipient transport, 9 no transport. */
            freteModalidade?: 0 | 1 | 2 | 3 | 4 | 9;
            /** Freight amount. */
            frete?: number;
            /** Package count. */
            quantidadeVolumes?: number;
            /** Delivery days. */
            prazoEntrega?: number;
            /** Gross weight. */
            pesoBruto?: number;
            /** Carrier. */
            contato?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id?: number;
              /** Name. */
              nome?: string;
            };
          };
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a receivable, optionally with installments or recurrence. */
    "bling.create_receivable": {
      input: {
        /** Receivable details. */
        body: {
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          vencimento: string;
          /** Account amount. */
          valor: number;
          /** Resource reference. */
          contato: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          formaPagamento?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataEmissao?: string;
          /** Internal document number. */
          numeroDocumento?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          competencia?: string;
          /** Account description. */
          historico?: string;
          /** Resource reference. */
          portador?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          categoria?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          vendedor?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Recurrence settings; recurrence type is ignored on update. */
          ocorrencia?: {
            /** 1 once, 2 installments, 3 monthly, 4 every two months, 5 quarterly, 6 semiannual, 7 annual, 8 fortnightly, 9 weekly. */
            tipo: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
            /** Use business days. */
            considerarDiasUteis?: boolean;
            /** Due day of month. */
            diaVencimento?: number;
            /** Number of installments. */
            numeroParcelas?: number;
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            dataLimite?: string;
            /** Due day of week. */
            diaSemanaVencimento?: number;
          };
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a sales order with its customer, items, and payment terms. */
    "bling.create_sales_order": {
      input: {
        /** Sales order. Supply the date used by your installment-generation settings. */
        body: {
          /** Order number. */
          numero?: number;
          /** Store order number. */
          numeroLoja?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          data?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataSaida?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataPrevista?: string;
          /** Customer. */
          contato: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** F individual, J company, E foreign. */
            tipoPessoa?: "F" | "J" | "E";
            /** CPF or CNPJ. */
            numeroDocumento?: string;
          };
          /** Store and business unit. */
          loja?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** Resource reference. */
            unidadeNegocio?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          };
          /** Customer purchase order number. */
          numeroPedidoCompra?: string;
          /** Other expenses. */
          outrasDespesas?: number;
          /** Notes. */
          observacoes?: string;
          /** Internal notes. */
          observacoesInternas?: string;
          /** Discount. */
          desconto?: {
            /** Discount amount. */
            valor: number;
            /** REAL currency amount, PERCENTUAL percentage. */
            unidade?: "REAL" | "PERCENTUAL";
          };
          /** Resource reference. */
          categoria?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Order taxes. */
          tributacao?: {
            /** Total ICMS. */
            totalICMS?: number;
            /** Total IPI. */
            totalIPI?: number;
          };
          /** Shipping details. */
          transporte?: {
            /** 0 sender, 1 recipient, 2 third party, 3 own sender transport, 4 own recipient transport, 9 no transport. */
            fretePorConta?: 0 | 1 | 2 | 3 | 4 | 9;
            /** Freight amount. */
            frete?: number;
            /** Number of packages. */
            quantidadeVolumes?: number;
            /** Gross weight. */
            pesoBruto?: number;
            /** Delivery time in days. */
            prazoEntrega?: number;
            /** Carrier contact. */
            contato?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id?: number;
              /** Carrier name. */
              nome?: string;
            };
            /** Shipping label address. */
            etiqueta?: {
              /** Street address. */
              endereco?: string;
              /** Postal code. */
              cep?: string;
              /** District. */
              bairro?: string;
              /** City. */
              municipio?: string;
              /** State abbreviation; EX for foreign addresses. */
              uf?: string;
              /** Street number. */
              numero?: string;
              /** Address complement. */
              complemento?: string;
              /** Recipient name. */
              nome?: string;
              /** Country name for foreign addresses. */
              nomePais?: string;
            };
            /** Shipping packages. */
            volumes?: Array<{
              /**
               * Resource ID.
               * @minimum 1
               */
              id?: number;
              /** Shipping service. */
              servico: string;
              /** Tracking code. */
              codigoRastreamento?: string;
            }>;
          };
          /** Resource reference. */
          vendedor?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Marketplace intermediary. */
          intermediador?: {
            /** Intermediary CNPJ. */
            cnpj?: string;
            /** Marketplace username. */
            nomeUsuario?: string;
          };
          /** Marketplace fees. */
          taxas?: {
            /** Commission rate. */
            taxaComissao?: number;
            /** Freight cost. */
            custoFrete?: number;
            /** Fee calculation base. */
            valorBase?: number;
          };
          /**
           * Order items.
           * @minItems 1
           */
          itens: Array<{
            /** Item SKU. */
            codigo?: string;
            /** Unit of measure. */
            unidade?: string;
            /** Quantity. */
            quantidade: number;
            /** Discount percentage. */
            desconto?: number;
            /** Unit price. */
            valor: number;
            /** IPI tax rate. */
            aliquotaIPI?: number;
            /** Item description. */
            descricao: string;
            /** Detailed description. */
            descricaoDetalhada?: string;
            /** Resource reference. */
            produto?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Sales commission. */
            comissao?: {
              /** Commission base. */
              base?: number;
              /** Commission rate. */
              aliquota?: number;
              /** Commission amount. */
              valor?: number;
            };
            /** Resource reference. */
            naturezaOperacao?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          }>;
          /** Installments. */
          parcelas?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            dataVencimento: string;
            /** Installment amount. */
            valor: number;
            /** Notes. */
            observacoes?: string;
            /** Payment authorization code or NSU. */
            caut?: string;
            /** Resource reference. */
            formaPagamento: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          }>;
          /** Resource reference. */
          situacao?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create an NFS-e service invoice draft with services, installments, and caller-supplied tax settings. */
    "bling.create_service_invoice": {
      input: {
        /** Service invoice. */
        body: {
          /** Invoice number. */
          numero?: string;
          /** RPS number. */
          numeroRPS: string;
          /** Series. */
          serie: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataEmissao?: string;
          /** Service recipient. */
          contato?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** Name. */
            nome: string;
            /** CPF or CNPJ. */
            numeroDocumento: string;
            /** Email. */
            email: string;
            /** State tax registration. */
            ie?: string;
            /** Phone. */
            telefone?: string;
            /** Municipal tax registration. */
            im?: string;
            /** Service recipient address. */
            endereco?: {
              /** Street address. */
              endereco?: string;
              /** Postal code. */
              cep?: string;
              /** District. */
              bairro?: string;
              /** City. */
              municipio?: string;
              /** State abbreviation; EX for foreign addresses. */
              uf?: string;
              /** Street number. */
              numero?: string;
              /** Address complement. */
              complemento?: string;
            };
          };
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          data?: string;
          /** Tax base. */
          baseCalculo?: number;
          /** Withhold ISS; omitted uses Bling settings. */
          reterISS?: boolean;
          /** Discount. */
          desconto?: number;
          /** Resource reference. */
          vendedor?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Services. */
          servicos?: Array<{
            /** Service code. */
            codigo: string;
            /** Description. */
            descricao: string;
            /** Amount. */
            valor: number;
          }>;
          /** Installments. */
          parcelas?: Array<{
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            data: string;
            /** Amount. */
            valor: number;
            /** Notes. */
            observacoes?: string;
            /** Resource reference. */
            formaPagamento?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          }>;
          /** IBS/CBS tax settings supplied by your accounting configuration. */
          tributacaoIbsCbs?: {
            /** Six-digit operation indicator. */
            indicadorOperacao: string;
            /** 1 service provision, 2 payment receipt. */
            tipoOperacao: "1" | "2";
            /** Government recipient: 1 federal, 2 state, 3 Federal District, 4 municipality. */
            tipoEnteGovernamental?: "1" | "2" | "3" | "4";
            /** 0 B2B, 1 final consumer, 2 omit from XML. */
            indicadorUsoConsumoPessoal?: 0 | 1 | 2;
            /** IBS/CBS classification. */
            tributacao: {
              /** Three-digit CST. */
              codigoSituacaoTributaria: string;
              /** Six-digit tax classification. */
              classificacaoTributaria: string;
              /** Presumed credit code, when applicable. */
              codigoCreditoPresumido?: string;
              /** Regular-regime CST. */
              cstRegimeRegular?: string;
              /** Regular-regime tax classification. */
              classificacaoTributariaRegular?: string;
              /**
               * State IBS deferral percentage.
               * @minimum 0
               * @maximum 100
               */
              percentualDiferimentoEstadual?: number;
              /**
               * Municipal IBS deferral percentage.
               * @minimum 0
               * @maximum 100
               */
              percentualDiferimentoMunicipal?: number;
              /**
               * CBS deferral percentage.
               * @minimum 0
               * @maximum 100
               */
              percentualDiferimentoCBS?: number;
            };
          };
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a service order. */
    "bling.create_service_order": {
      input: {
        /** Service order. */
        body: {
          /** Order number. */
          numero?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          data?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataPrevista?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataConclusao?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataSaida?: string;
          /** Start time. */
          horaInicio?: string;
          /** End time. */
          horaFim?: string;
          /** Equipment. */
          equipamento?: string;
          /** Equipment serial number. */
          numeroSerieEquipamento?: string;
          /** Problem description. */
          descricaoProblema?: string;
          /** Notes. */
          observacoes?: string;
          /** Service notes. */
          observacoesServico?: string;
          /** Internal notes. */
          observacoesInternas?: string;
          /** Warranty. */
          garantia?: string;
          /** Warranty days. */
          diasGarantia?: number;
          /** Discount. */
          desconto?: {
            /** Discount amount. */
            valor: number;
            /** REAL currency amount, PERCENTUAL percentage. */
            unidade?: "REAL" | "PERCENTUAL";
          };
          /** Freight amount. */
          valorFrete?: number;
          /** Parts total. */
          totalPecas?: number;
          /** Services total. */
          totalServicos?: number;
          /** Order total. */
          total?: number;
          /** Whether to prepare a quote. */
          orcar?: boolean;
          /** Whether a quote has been prepared. */
          orcado?: boolean;
          /** Technician name. */
          tecnico?: string;
          /** Technician IDs. */
          tecnicos?: Array<number>;
          /** Store and business unit. */
          loja?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** Resource reference. */
            unidadeNegocio?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          };
          /** Customer. */
          contato: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          vendedor?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          categoria?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Services. */
          servicos?: Array<{
            /** Product reference. */
            produto: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
              /** Product name. */
              nome?: string;
              /** SKU. */
              codigo?: string;
            };
            /** Service hours. */
            horas?: number;
            /** Unit price. */
            valorUnitario?: number;
            /** Total price. */
            valorTotal?: number;
            /** List price. */
            precoLista?: number;
            /** Discount percentage. */
            desconto?: number;
            /** Include in quote. */
            orcar?: boolean;
            /** Whether service is complete. */
            concluido?: boolean;
          }>;
          /** Parts. */
          pecas?: Array<{
            /** Product reference. */
            produto: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
              /** Product name. */
              nome?: string;
              /** SKU. */
              codigo?: string;
            };
            /** Quantity. */
            quantidade: number;
            /** Unit. */
            unidade?: string;
            /** Unit price. */
            valorUnitario?: number;
            /** List price. */
            precoLista?: number;
            /** Discount percentage. */
            desconto?: number;
          }>;
          /** Installments. */
          parcelas?: Array<{
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            dataVencimento?: string;
            /** Amount. */
            valor: number;
            /** Notes. */
            observacoes?: string;
            /** Resource reference. */
            formaPagamento: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          }>;
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a shipment from existing shipping parcels. */
    "bling.create_shipment": {
      input: {
        /** New shipment. */
        body: {
          /** Posting list number. */
          numeroPlp: string;
          /** Shipment status; -1 cancels the shipment. */
          situacao: -4 | -3 | -2 | -1 | 0 | 1 | 2 | 3 | 4 | 5 | 6;
          /** Shipment description. */
          descricao: string;
          /** Resource reference. */
          logistica?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Shipping parcel IDs. */
          objetos?: Array<string>;
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a shipping parcel linked to a sale or invoice and a shipping service. */
    "bling.create_shipping_parcel": {
      input: {
        /** New shipping parcel. */
        body: {
          /** Resource reference. */
          pedidoVenda?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          notaFiscal?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          servico?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Tracking information. */
          rastreamento?: {
            /** Tracking code. */
            codigo?: string;
            /** Tracking description. */
            descricao?: string;
            /** 0 posted, 1 in transit, 2 not delivered, 3 delivered, 4 awaiting collection, 5 label purchased, 6 linked, 7 late, 8 not posted, 9 suspended. */
            situacao?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
            /** Origin city and state. */
            origem?: string;
            /** Destination city and state. */
            destino?: string;
            /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
            ultimaAlteracao?: string;
            /** Tracking URL. */
            url?: string;
          };
          /** Parcel dimensions. */
          dimensoes?: {
            /** Weight. */
            peso?: number;
            /** Height. */
            altura?: number;
            /** Width. */
            largura?: number;
            /** Length. */
            comprimento?: number;
            /** Diameter. */
            diametro?: number;
          };
          /** Resource reference. */
          embalagem: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataSaida: string;
          /** Expected delivery days. */
          prazoEntregaPrevisto: number;
          /** Expected freight amount. */
          fretePrevisto: number;
          /** Declared value. */
          valorDeclarado: number;
          /** Require delivery receipt. */
          avisoRecebimento: boolean;
          /** Deliver only to the named recipient. */
          maoPropria: boolean;
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create shipping services for a logistics provider. */
    "bling.create_shipping_services": {
      input: {
        /** Services to create. */
        body: {
          /** Resource reference. */
          logistica: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /**
           * Shipping services.
           * @minItems 1
           */
          servicos: Array<{
            /** Shipping service description. */
            descricao: string;
            /** Service code. */
            codigo: string;
            /** Service aliases. */
            aliases: Array<string>;
            /** Whether the service is active. */
            ativo?: boolean;
            /** Freight amount per order item. */
            freteItem: number;
            /** Estimated delivery in business days. */
            estimativaEntrega: number;
            /** Service code ID. */
            idCodigoServico?: string;
            /** Resource reference. */
            transportador?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          }>;
        };
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Create a business status for a module. */
    "bling.create_status": {
      input: {
        /** Business status definition. */
        body: {
          /**
           * Resource ID.
           * @minimum 1
           */
          idModuloSistema: number;
          /** Status name. */
          nome: string;
          /**
           * Resource ID.
           * @minimum 1
           */
          idHerdado?: number;
          /** Hex color. */
          cor?: string;
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a status transition and its associated actions. */
    "bling.create_status_transition": {
      input: {
        /** Business status transition. */
        body: {
          /** Whether the transition is active. */
          ativo?: boolean;
          /** Action IDs executed during the transition. */
          acoes?: Array<number>;
          /** Resource reference. */
          modulo?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          situacaoOrigem: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          situacaoDestino: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Record a stock receipt, issue, or inventory balance adjustment for a product and warehouse. */
    "bling.create_stock_movement": {
      input: {
        /** Stock movement. */
        body: {
          /** Resource reference. */
          produto: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          deposito: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** B inventory balance, E receipt, S issue. */
          operacao: "B" | "E" | "S";
          /** Unit price. */
          preco?: number;
          /** Unit cost. */
          custo?: number;
          /** Quantity. */
          quantidade: number;
          /** Notes. */
          observacoes?: string;
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a store category link. */
    "bling.create_store_category": {
      input: {
        /** Store category link. */
        body: {
          /** Resource reference. */
          loja: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Description. */
          descricao: string;
          /** Store category code. */
          codigo: string;
          /** Resource reference. */
          categoriaProduto: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a product-to-store listing link. */
    "bling.create_store_product": {
      input: {
        /** Product listing in a store. */
        body: {
          /** Store SKU. */
          codigo: string;
          /** Price. */
          preco?: number;
          /** Promotional price. */
          precoPromocional?: number;
          /** Resource reference. */
          produto: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          loja: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          fornecedorLoja?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          marcaLoja?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Product category references. */
          categoriasProdutos?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          }>;
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a warehouse in Bling. */
    "bling.create_warehouse": {
      input: {
        /** Warehouse settings. */
        body: {
          /** Warehouse description. */
          descricao: string;
          /** 0 inactive, 1 active. */
          situacao: 0 | 1;
          /** Whether this is the default warehouse. */
          padrao: boolean;
          /** Exclude this warehouse from available stock. */
          desconsiderarSaldo: boolean;
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Delete a cash or bank ledger entry. */
    "bling.delete_cash_entry": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idCaixa: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a contact from Bling. */
    "bling.delete_contact": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idContato: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete multiple contacts from Bling. */
    "bling.delete_contacts": {
      input: {
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsContatos: Array<number>;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a recurring contract. */
    "bling.delete_contract": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idContrato: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a custom field. */
    "bling.delete_custom_field": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idCampoCustomizado: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete multiple income and expense categories. */
    "bling.delete_financial_categories": {
      input: {
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsCategorias: Array<number>;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete an income or expense category. */
    "bling.delete_financial_category": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idCategoria: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete selected NF-e invoices. The result includes deleted IDs and any upstream warnings. */
    "bling.delete_invoices": {
      input: {
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsNotas: Array<number>;
      };
      output: {
        /** Deleted invoices and warnings. */
        data?: {
          /** Deleted invoice IDs. */
          idsExcluidos?: Array<number>;
          /** Warnings. */
          alertas?: Array<string>;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Delete a logistics provider. */
    "bling.delete_logistics": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idLogistica: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a marketplace listing. */
    "bling.delete_marketplace_listing": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idAnuncio: number;
        /** Integration type, such as MercadoLivre. */
        tipoIntegracao: string;
        /**
         * Resource ID.
         * @minimum 1
         */
        idLoja: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a payable. */
    "bling.delete_payable": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idContaPagar: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a payment batch (bordero). */
    "bling.delete_payment_batch": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idBordero: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a payment method. */
    "bling.delete_payment_method": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idFormaPagamento: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a product from Bling. */
    "bling.delete_product": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProduto: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete product batches. */
    "bling.delete_product_batches": {
      input: {
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsLotes: Array<number>;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a product category. */
    "bling.delete_product_category": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idCategoriaProduto: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a product group. */
    "bling.delete_product_group": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idGrupoProduto: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete multiple product groups. */
    "bling.delete_product_groups": {
      input: {
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsGruposProdutos: Array<number>;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Remove the compositions of selected products. */
    "bling.delete_product_structures": {
      input: {
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsProdutos: Array<number>;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a product supplier link. */
    "bling.delete_product_supplier": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProdutoFornecedor: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a production order. */
    "bling.delete_production_order": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idOrdemProducao: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete multiple products from Bling. */
    "bling.delete_products": {
      input: {
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsProdutos: Array<number>;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a purchase order. */
    "bling.delete_purchase_order": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPedidoCompra: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a commercial proposal. */
    "bling.delete_quote": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPropostaComercial: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete multiple commercial proposals. */
    "bling.delete_quotes": {
      input: {
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsPropostasComerciais: Array<number>;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a receivable. */
    "bling.delete_receivable": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idContaReceber: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a sales order. */
    "bling.delete_sales_order": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPedidoVenda: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete multiple sales orders. */
    "bling.delete_sales_orders": {
      input: {
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsPedidosVendas: Array<number>;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a service invoice. */
    "bling.delete_service_invoice": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idNotaServico: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a service order. */
    "bling.delete_service_order": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idOrdemServico: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a shipment. */
    "bling.delete_shipment": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idRemessa: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a shipping parcel. */
    "bling.delete_shipping_parcel": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idObjeto: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a business status definition. */
    "bling.delete_status": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idSituacao: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a status transition. */
    "bling.delete_status_transition": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idTransicao: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a store category link. */
    "bling.delete_store_category": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idCategoriaLoja: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Delete a product-to-store listing link. */
    "bling.delete_store_product": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProdutoLoja: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Disable batch tracking for a product. */
    "bling.disable_batch_tracking": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProduto: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Download NF-e PDF or XML documents to temporary URLs. Connector decodes and decompresses Bling's document response. */
    "bling.download_invoice": {
      input: {
        /**
         * Resource identifier.
         * @minLength 1
         */
        chaveAcesso: string;
        /** Document format. */
        formato: "pdf" | "xml";
      };
      output: {
        /** Downloaded files. */
        files: Array<{
          /** Temporary download URL. */
          fileUrl: string;
          /** File name. */
          fileName: string;
          /** File MIME type. */
          mimeType: string;
        }>;
      };
    };
    /** Generate production orders on demand from Bling's outstanding production needs. */
    "bling.generate_production_orders": {
      input: Record<string, never>;
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Generate an NFC-e from a sales order and return its invoice ID. */
    "bling.generate_sales_order_consumer_invoice": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPedidoVenda: number;
      };
      output: {
        /** Invoice reference. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          idNotaFiscal?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Generate an NF-e from a sales order and return its invoice ID. Sending the invoice is a separate action. */
    "bling.generate_sales_order_invoice": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPedidoVenda: number;
      };
      output: {
        /** Invoice reference. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          idNotaFiscal?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Calculate variation combinations from attribute options for a parent product. */
    "bling.generate_variation_combinations": {
      input: {
        /** Parent product and variation attributes. */
        body: {
          /** Optional existing parent. */
          produtoPai: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
          };
          /** Variation attributes. */
          atributos: Array<{
            /** Attribute name. */
            nome: string;
            /** Options. */
            opcoes?: Array<string>;
          }>;
        };
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get an accounting account. */
    "bling.get_accounting_account": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idContaContabil: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a batch movement. */
    "bling.get_batch_movement": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idLancamento: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a product batch's balance in a warehouse. */
    "bling.get_batch_stock": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProduto: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idLote: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idDeposito: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Check which products use batch tracking. */
    "bling.get_batch_tracking": {
      input: {
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsProdutos: Array<number>;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Get balances for selected product batches in a warehouse. */
    "bling.get_batches_stock": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProduto: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idDeposito: number;
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsLotes: Array<number>;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Get a cash or bank ledger entry. */
    "bling.get_cash_entry": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idCaixa: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get the connected company's basic identity and account information. */
    "bling.get_company": {
      input: Record<string, never>;
      output: {
        /** Company details. */
        data?: {
          /** Company ID. */
          id?: string;
          /** Company name. */
          nome?: string;
          /** Company tax identifier. */
          cnpj?: string;
          /** Company email. */
          email?: string;
          /** Plan contract start date. */
          dataContrato?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Get an NFC-e invoice, including items, status, and available document links. */
    "bling.get_consumer_invoice": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idNotaFiscalConsumidor: number;
      };
      output: {
        /** Normalized issuance state; unknown preserves an undocumented upstream status. */
        state?: "processing" | "issued" | "failed" | "unknown";
        /** Invoice details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a Bling contact and its addresses, financial settings, and contact people. */
    "bling.get_contact": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idContato: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get the types assigned to a contact. */
    "bling.get_contact_types": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idContato: number;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Get a recurring contract and billing settings. */
    "bling.get_contract": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idContrato: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a custom field definition. */
    "bling.get_custom_field": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idCampoCustomizado: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get the default final-consumer contact in Bling. */
    "bling.get_final_consumer": {
      input: Record<string, never>;
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get an income or expense category. */
    "bling.get_financial_category": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idCategoria: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get an NF-e invoice, including items, status, and available document links. */
    "bling.get_invoice": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idNotaFiscal: number;
      };
      output: {
        /** Normalized issuance state; unknown preserves an undocumented upstream status. */
        state?: "processing" | "issued" | "failed" | "unknown";
        /** Invoice details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get the required and optional attributes for a marketplace category. */
    "bling.get_listing_category_attributes": {
      input: {
        /**
         * Resource identifier.
         * @minLength 1
         */
        idCategoria: string;
        /** Integration type, such as MercadoLivre. */
        tipoIntegracao: string;
        /**
         * Resource ID.
         * @minimum 1
         */
        idLoja: number;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Get a logistics provider and its shipping services. */
    "bling.get_logistics": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idLogistica: number;
        /** Include inactive services. */
        listarServicosInativos?: boolean;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a marketplace listing and its attributes. */
    "bling.get_marketplace_listing": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idAnuncio: number;
        /** Integration type, such as MercadoLivre. */
        tipoIntegracao: string;
        /**
         * Resource ID.
         * @minimum 1
         */
        idLoja: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get the notification count, optionally by month. */
    "bling.get_notification_count": {
      input: {
        /** Month in YYYY-MM format. */
        periodo?: string;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a payable. */
    "bling.get_payable": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idContaPagar: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a payment batch (bordero). */
    "bling.get_payment_batch": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idBordero: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get payment method settings. */
    "bling.get_payment_method": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idFormaPagamento: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a price list. */
    "bling.get_price_list": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idListaPreco: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a product including its variations, stock, tax, and media details. */
    "bling.get_product": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProduto: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a product batch. */
    "bling.get_product_batch": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idLote: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get the combined balance of a product's batches across warehouses. */
    "bling.get_product_batch_total": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProduto: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a product category. */
    "bling.get_product_category": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idCategoriaProduto: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a product group. */
    "bling.get_product_group": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idGrupoProduto: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get price lists for up to 100 products. Supply categoria and idVinculo together to filter by a linked entity. */
    "bling.get_product_price_lists": {
      input: {
        /**
         * Resource IDs.
         * @minItems 1
         * @maxItems 100
         */
        idsProdutos: Array<number>;
        /** 1 contact, 2 salesperson, 3 payment method, 5 store. */
        categoria?: 1 | 2 | 3 | 5;
        /**
         * Resource ID.
         * @minimum 1
         */
        idVinculo?: number;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Get the components and stock rules of a composed product. */
    "bling.get_product_structure": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProdutoEstrutura: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a product supplier link and purchase prices. */
    "bling.get_product_supplier": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProdutoFornecedor: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get the variations of a parent product. */
    "bling.get_product_variations": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProdutoPai: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a production order and its products. */
    "bling.get_production_order": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idOrdemProducao: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a purchase order. */
    "bling.get_purchase_order": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPedidoCompra: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a commercial proposal. */
    "bling.get_quote": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPropostaComercial: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a receivable. */
    "bling.get_receivable": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idContaReceber: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a sales channel and its store settings. */
    "bling.get_sales_channel": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idCanalVenda: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a sales order with items, installments, and shipping details. */
    "bling.get_sales_order": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPedidoVenda: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a salesperson. */
    "bling.get_salesperson": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idVendedor: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get an NFS-e service invoice and its fiscal status. */
    "bling.get_service_invoice": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idNotaServico: number;
      };
      output: {
        /** Normalized issuance state; unknown preserves an undocumented upstream status. */
        state?: "processing" | "issued" | "failed" | "unknown";
        /** Invoice details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get NFS-e issuance, numbering, tax, and email settings. Municipal portal credentials are omitted from the returned settings. */
    "bling.get_service_invoice_settings": {
      input: Record<string, never>;
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a service order with equipment, parts, services, and installments. */
    "bling.get_service_order": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idOrdemServico: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a shipment and its parcels. */
    "bling.get_shipment": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idRemessa: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get PDF or ZPL label links for a sales order. Bling currently accepts one sale per request. */
    "bling.get_shipping_labels": {
      input: {
        /** Label format. */
        formato: "PDF" | "ZPL";
        /**
         * Resource IDs.
         * @minItems 1
         * @maxItems 1
         */
        idsVendas: Array<number>;
      };
      output: {
        /** Labels. */
        data?: Array<{
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          /** Label download URL. */
          link?: string;
          /** Upstream note. */
          observacao?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Get a shipping parcel and its tracking information. */
    "bling.get_shipping_parcel": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idObjeto: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a shipping service. */
    "bling.get_shipping_service": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idLogisticaServico: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a business status definition. */
    "bling.get_status": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idSituacao: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a status transition. */
    "bling.get_status_transition": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idTransicao: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get physical and virtual stock balances for products across warehouses. Multi-company balances accept at most 100 products per request. */
    "bling.get_stock_balances": {
      input: {
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsProdutos: Array<number>;
        /** Product SKUs. */
        codigos?: Array<string>;
        /** Stock balance filter. */
        filtroSaldoEstoque?: 0 | 1 | 2;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Get a store category link. */
    "bling.get_store_category": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idCategoriaLoja: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a store product listing. */
    "bling.get_store_product": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProdutoLoja: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get warehouse settings. */
    "bling.get_warehouse": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idDeposito: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get the combined balance of a product's batches in a warehouse. */
    "bling.get_warehouse_batch_total": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProduto: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idDeposito: number;
      };
      output: {
        /** Resource details. */
        data?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get stock balances for products in one warehouse. */
    "bling.get_warehouse_stock_balances": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idDeposito: number;
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsProdutos: Array<number>;
        /** Product SKUs. */
        codigos?: Array<string>;
        /** Stock balance filter. */
        filtroSaldoEstoque?: 0 | 1 | 2;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List accounting accounts and bank carriers used by financial operations. */
    "bling.list_accounting_accounts": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /** Hide invisible accounts. */
        ocultarInvisiveis?: boolean;
        /** Hide bank accounts. */
        ocultarTipoContaBancaria?: boolean;
        /** Account statuses. */
        situacoes?: Array<1 | 2 | 3 | 4>;
        /** Integration alias. */
        aliasIntegracao?: string;
        /** Description sort order. */
        ordenacao?: "descricao" | "-descricao";
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List movements recorded for a batch. */
    "bling.list_batch_movements": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idLote: number;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List boletos generated from a sale or invoice. */
    "bling.list_boletos": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idOrigem: number;
        /** Boleto statuses. */
        situacoes?: Array<1 | 2 | 3 | 4 | 5 | 6>;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Search cash and bank ledger entries. */
    "bling.list_cash_entries": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataInicial?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataFinal?: string;
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsCategorias?: Array<number>;
        /**
         * Resource ID.
         * @minimum 1
         */
        idContaFinanceira?: number;
        /** Search text. */
        pesquisa?: string;
        /** Amount. */
        valor?: number;
        /** Reconciliation status. */
        situacaoConciliacao?: 1 | 2 | 3;
        /** R regular, E reversed. */
        situacao?: "R" | "E";
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Search NFC-e invoices by dates, access key, number, carrier, or status. */
    "bling.list_consumer_invoices": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idTransportador?: number;
        /**
         * 44-digit invoice access key; kept as text to preserve precision.
         * @minLength 44
         * @maxLength 44
         */
        chaveAcesso?: string;
        /** Invoice number. */
        numero?: number;
        /** Invoice series. */
        serie?: number;
        /** Fiscal invoice status. */
        situacao?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
        /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
        dataEmissaoInicial?: string;
        /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
        dataEmissaoFinal?: string;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List available contact types to select customer or supplier classifications. */
    "bling.list_contact_types": {
      input: Record<string, never>;
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Search customers, suppliers, and other contacts in Bling, one page at a time. */
    "bling.list_contacts": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
        dataInclusaoInicial?: string;
        /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
        dataInclusaoFinal?: string;
        /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
        dataAlteracaoInicial?: string;
        /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
        dataAlteracaoFinal?: string;
        /** Search name, tax ID, trading name, email, or contact code. */
        pesquisa?: string;
        /** 1 all, 2 deleted, 3 newest, 4 without transactions. */
        criterio?: 1 | 2 | 3 | 4;
        /**
         * Resource ID.
         * @minimum 1
         */
        idTipoContato?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idVendedor?: number;
        /** State abbreviation. */
        uf?: string;
        /** Phone number. */
        telefone?: string;
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsContatos?: Array<number>;
        /** CPF or CNPJ without punctuation. */
        numeroDocumento?: string;
        /** 1 individual, 2 company, 3 foreign person. */
        tipoPessoa?: 1 | 2 | 3;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Search recurring contracts by creation, billing dates, contact, or status. */
    "bling.list_contracts": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataCriacaoInicio?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataCriacaoFinal?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataBaseInicio?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataBaseFinal?: string;
        /** 0 inactive, 1 active, 2 settled, 3 exempt. */
        situacao?: 0 | 1 | 2 | 3;
        /**
         * Resource ID.
         * @minimum 1
         */
        idContato?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idContatoCobranca?: number;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List modules supporting custom fields. */
    "bling.list_custom_field_modules": {
      input: Record<string, never>;
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List supported custom field types. */
    "bling.list_custom_field_types": {
      input: Record<string, never>;
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List a module's custom fields. */
    "bling.list_custom_fields": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idModulo: number;
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List income and expense categories. */
    "bling.list_financial_categories": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /** 0 all, 1 expense, 2 income, 3 both. */
        tipo?: 0 | 1 | 2 | 3;
        /** Category status filter. */
        situacao?: 0 | 1 | 2;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Search NF-e invoices by dates, access key, number, carrier, or status. */
    "bling.list_invoices": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idTransportador?: number;
        /**
         * 44-digit invoice access key; kept as text to preserve precision.
         * @minLength 44
         * @maxLength 44
         */
        chaveAcesso?: string;
        /** Invoice number. */
        numero?: number;
        /** Invoice series. */
        serie?: number;
        /** Fiscal invoice status. */
        situacao?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11;
        /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
        dataEmissaoInicial?: string;
        /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
        dataEmissaoFinal?: string;
        /** Store order number. */
        numeroLoja?: string;
        /** 0 incoming, 1 outgoing. */
        tipo?: "0" | "1";
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Discover marketplace categories before creating a listing. */
    "bling.list_listing_categories": {
      input: {
        /** Integration type, such as MercadoLivre. */
        tipoIntegracao: string;
        /**
         * Resource ID.
         * @minimum 1
         */
        idLoja: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idCategoria?: number;
        /** Product type. */
        tipoProduto?: string;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List shipping integrations and logistics providers. */
    "bling.list_logistics": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /** Integration type. */
        tipoIntegracao?: string;
        /** Integration types. */
        tiposIntegracoes?: Array<string>;
        /** H enabled, D disabled. */
        situacao?: "H" | "D";
        /** Include reverse logistics. */
        logisticasReversas?: boolean;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List marketplace listings by integration, store, product, or status. */
    "bling.list_marketplace_listings": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /** Integration type, such as MercadoLivre. */
        tipoIntegracao: string;
        /**
         * Resource ID.
         * @minimum 1
         */
        idLoja: number;
        /** Listing status. */
        situacao?: 1 | 2 | 3 | 4;
        /**
         * Resource ID.
         * @minimum 1
         */
        idProduto?: number;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Get available statuses for a business module before changing an order's status. */
    "bling.list_module_statuses": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idModuloSistema: number;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List Bling notifications, optionally by month. */
    "bling.list_notifications": {
      input: {
        /** Month in YYYY-MM format. */
        periodo?: string;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List fiscal operation natures before creating invoices or calculating taxes. */
    "bling.list_operation_natures": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /** 0 inactive, 1 active. */
        situacao?: 0 | 1;
        /** Description. */
        descricao?: string;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Search payables by issue, due, payment dates, supplier, or status. */
    "bling.list_payables": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataEmissaoInicial?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataEmissaoFinal?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataVencimentoInicial?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataVencimentoFinal?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataPagamentoInicial?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataPagamentoFinal?: string;
        /** 1 open, 2 paid, 3 partial, 4 returned, 5 cancelled. */
        situacao?: 1 | 2 | 3 | 4 | 5;
        /**
         * Resource ID.
         * @minimum 1
         */
        idContato?: number;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List payment methods for orders, installments, and accounts. */
    "bling.list_payment_methods": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /** Description. */
        descricao?: string;
        /**
         * Resource IDs.
         * @minItems 1
         */
        tiposPagamentos?: Array<number>;
        /** 0 inactive, 1 active. */
        situacao?: 0 | 1;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List the products and prices in a price list. */
    "bling.list_price_list_products": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idListaPreco: number;
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List price lists by type, category, and validity dates. */
    "bling.list_price_lists": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /** Price list type. */
        tipo?: 1 | 2 | 3;
        /** Price list category. */
        categoria?: 0 | 1 | 2 | 3 | 4 | 5;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataInicio?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataFim?: string;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List product batches by products, warehouses, expiry, manufacture, or creation dates. */
    "bling.list_product_batches": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsProdutos: Array<number>;
        /** Batch IDs. */
        idsLotes?: Array<string>;
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsDepositos?: Array<number>;
        /** Batch codes. */
        codigosLotes?: Array<string>;
        /** A active, I inactive. */
        status?: "A" | "I";
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataValidadeInicial?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataValidadeFinal?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataFabricacaoInicial?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataFabricacaoFinal?: string;
        /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
        dataCriacaoInicial?: string;
        /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
        dataCriacaoFinal?: string;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List product categories. */
    "bling.list_product_categories": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Search product groups by group or parent name. */
    "bling.list_product_groups": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /** Group name. */
        nome?: string;
        /** Parent group name. */
        nomePai?: string;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List product-to-supplier links. */
    "bling.list_product_suppliers": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idProduto?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idFornecedor?: number;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List production orders by status. */
    "bling.list_production_orders": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsSituacoes?: Array<number>;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Search Bling products by SKU, name, GTIN, category, dates, or stock balance. */
    "bling.list_products": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
        dataInclusaoInicial?: string;
        /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
        dataInclusaoFinal?: string;
        /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
        dataAlteracaoInicial?: string;
        /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
        dataAlteracaoFinal?: string;
        /** 1 newest, 2 active, 3 inactive, 4 deleted, 5 all. */
        criterio?: 1 | 2 | 3 | 4 | 5;
        /** T all, P products, S services, E compositions, PS simple, C parents, V variations. */
        tipo?: "T" | "P" | "S" | "E" | "PS" | "C" | "V";
        /**
         * Resource ID.
         * @minimum 1
         */
        idComponente?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idCategoria?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idLoja?: number;
        /** Product name. */
        nome?: string;
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsProdutos?: Array<number>;
        /** SKUs. */
        codigos?: Array<string>;
        /** GTINs. */
        gtins?: Array<string>;
        /** 0 zero stock, 1 positive stock, 2 negative stock. */
        filtroSaldoEstoque?: 0 | 1 | 2;
        /**
         * Resource ID.
         * @minimum 1
         */
        filtroSaldoEstoqueDeposito?: number;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Search purchase orders by supplier, status, dates, or linked invoices. */
    "bling.list_purchase_orders": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataInicial?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataFinal?: string;
        /**
         * Resource ID.
         * @minimum 1
         */
        idFornecedor?: number;
        /** Status value. */
        valorSituacao?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idSituacao?: number;
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsNotasFiscais?: Array<number>;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Search commercial proposals by contact, date range, or status. */
    "bling.list_quotes": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataInicial?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataFinal?: string;
        /** Proposal status. */
        situacao?: string;
        /**
         * Resource ID.
         * @minimum 1
         */
        idContato?: number;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Search receivables by due, issue, or receipt dates, customer, category, and status. */
    "bling.list_receivables": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataInicial?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataFinal?: string;
        /** Account statuses. */
        situacoes?: Array<1 | 2 | 3 | 4 | 5>;
        /** E issue date, V due date, R receipt date. */
        tipoFiltroData?: "E" | "V" | "R";
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsCategorias?: Array<number>;
        /**
         * Resource ID.
         * @minimum 1
         */
        idPortador?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idContato?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idVendedor?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idFormaPagamento?: number;
        /** Whether a boleto was generated. */
        boletoGerado?: 0 | 1;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List integration types available for sales channels. */
    "bling.list_sales_channel_types": {
      input: {
        /** Channel group. */
        agrupador?: 1 | 2 | 3 | 4;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List sales channels and stores. */
    "bling.list_sales_channels": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /** Integration types. */
        tipos?: Array<string>;
        /** Channel status. */
        situacao?: 1 | 2;
        /** Channel group. */
        agrupador?: 1 | 2 | 3 | 4;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Search sales orders by customer, dates, store, status, or order number. */
    "bling.list_sales_orders": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataInicial?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataFinal?: string;
        /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
        dataAlteracaoInicial?: string;
        /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
        dataAlteracaoFinal?: string;
        /**
         * Resource ID.
         * @minimum 1
         */
        idContato?: number;
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsSituacoes?: Array<number>;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataPrevistaInicial?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataPrevistaFinal?: string;
        /** Order number. */
        numero?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idLoja?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idVendedor?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idControleCaixa?: number;
        /** Store order numbers. */
        numerosLojas?: Array<string>;
        /**
         * Resource ID.
         * @minimum 1
         */
        idUnidadeNegocio?: number;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Search salespeople and their related contacts or stores. */
    "bling.list_salespeople": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
        dataAlteracaoInicial?: string;
        /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
        dataAlteracaoFinal?: string;
        /** Contact name. */
        nomeContato?: string;
        /** A active, I inactive, S without transactions, E deleted, T all. */
        situacaoContato?: "A" | "I" | "S" | "E" | "T";
        /**
         * Resource ID.
         * @minimum 1
         */
        idContato?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idLoja?: number;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Search NFS-e service invoices by issue date or status. */
    "bling.list_service_invoices": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /** Service invoice status filter. */
        situacao?: 1 | 2 | 3 | 4;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataEmissaoInicial?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataEmissaoFinal?: string;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Search service orders by customer, equipment serial number, dates, salesperson, or status. */
    "bling.list_service_orders": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataInicial?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataFinal?: string;
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsSituacoes?: Array<number>;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataPrevistaInicial?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataPrevistaFinal?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataConclusaoInicial?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataConclusaoFinal?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataSaidaInicial?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataSaidaFinal?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataGarantiaInicial?: string;
        /**
         * Date in YYYY-MM-DD format.
         * @format date
         */
        dataGarantiaFinal?: string;
        /**
         * Resource ID.
         * @minimum 1
         */
        idContato?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idVendedor?: number;
        /** Order number. */
        numero?: string;
        /** Equipment serial number. */
        numeroSerie?: string;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List shipments for a logistics provider and status. */
    "bling.list_shipments": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idLogistica: number;
        /** Shipment status; -1 cancels the shipment. */
        situacao: -4 | -3 | -2 | -1 | 0 | 1 | 2 | 3 | 4 | 5 | 6;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List shipping services. */
    "bling.list_shipping_services": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /** Integration type. */
        tipoIntegracao?: string;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List actions available for status transitions in a module. */
    "bling.list_status_actions": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idModuloSistema: number;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Discover business modules with configurable statuses. */
    "bling.list_status_modules": {
      input: Record<string, never>;
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List status transitions for a business module. */
    "bling.list_status_transitions": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idModuloSistema: number;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List links between store categories and product categories. */
    "bling.list_store_categories": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idLoja?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idCategoriaProduto?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idCategoriaProdutoPai?: number;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List product listings linked to stores. */
    "bling.list_store_products": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
        dataAlteracaoInicial?: string;
        /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
        dataAlteracaoFinal?: string;
        /**
         * Resource ID.
         * @minimum 1
         */
        idProduto?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idLoja?: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idCategoriaProduto?: number;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List warehouses and identify IDs for stock queries or movements. */
    "bling.list_warehouses": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page.
         * @minimum 1
         * @default 100
         */
        limite?: number;
        /** Warehouse description. */
        descricao?: string;
        /** 0 inactive, 1 active. */
        situacao?: 0 | 1;
      };
      output: {
        /** Returned records. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Mark a notification as read. */
    "bling.mark_notification_read": {
      input: {
        /**
         * Resource identifier.
         * @minLength 1
         */
        idNotificacao: string;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Pause a marketplace listing. */
    "bling.pause_marketplace_listing": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idAnuncio: number;
        /** Integration type, such as MercadoLivre. */
        tipoIntegracao: string;
        /**
         * Resource ID.
         * @minimum 1
         */
        idLoja: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Create financial postings for an NFC-e invoice. */
    "bling.post_consumer_invoice_accounts": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idNotaFiscalConsumidor: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Post an NFC-e invoice to stock using the configured warehouse. */
    "bling.post_consumer_invoice_stock": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idNotaFiscalConsumidor: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Post an NFC-e invoice to stock in a selected warehouse. */
    "bling.post_consumer_invoice_warehouse_stock": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idNotaFiscalConsumidor: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idDeposito: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Create financial postings for an NF-e invoice. */
    "bling.post_invoice_accounts": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idNotaFiscal: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Post an NF-e invoice to stock using the configured warehouse. */
    "bling.post_invoice_stock": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idNotaFiscal: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Post an NF-e invoice to stock in a selected warehouse. */
    "bling.post_invoice_warehouse_stock": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idNotaFiscal: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idDeposito: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Create financial postings for a purchase order. */
    "bling.post_purchase_order_accounts": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPedidoCompra: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Post a purchase order to stock. */
    "bling.post_purchase_order_stock": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPedidoCompra: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Create financial postings for a sales order. */
    "bling.post_sales_order_accounts": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPedidoVenda: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Post a sales order to stock using Bling's configured warehouse. */
    "bling.post_sales_order_stock": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPedidoVenda: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Post a sales order to stock in a selected warehouse. */
    "bling.post_sales_order_warehouse_stock": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPedidoVenda: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idDeposito: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Publish a marketplace listing. */
    "bling.publish_marketplace_listing": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idAnuncio: number;
        /** Integration type, such as MercadoLivre. */
        tipoIntegracao: string;
        /**
         * Resource ID.
         * @minimum 1
         */
        idLoja: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Remove selected components from a product composition. */
    "bling.remove_product_components": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProdutoEstrutura: number;
        /**
         * Resource IDs.
         * @minItems 1
         */
        idsComponentes: Array<number>;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Rename an attribute across the variations of a parent product. */
    "bling.rename_variation_attribute": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProdutoPai: number;
        /** Attribute rename. */
        body: {
          /** Current attribute name. */
          atributoAntigo: string;
          /** New attribute name. */
          atributoNovo: string;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Save complete contact details in Bling. Status E deletes and I deactivates the contact. */
    "bling.replace_contact": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idContato: number;
        /** Contact details. Company-specific mandatory fields are enforced by Bling. */
        body: {
          /** Contact name. */
          nome: string;
          /** Contact code. */
          codigo?: string;
          /** A active, I inactive, E deleted, S without transactions. */
          situacao: "A" | "I" | "E" | "S";
          /** CPF or CNPJ tax identifier. */
          numeroDocumento?: string;
          /** Phone number. */
          telefone?: string;
          /** Mobile phone number. */
          celular?: string;
          /** Trading name. */
          fantasia?: string;
          /** J company, F individual, E foreign person. */
          tipo: "J" | "F" | "E";
          /** 1 ICMS taxpayer, 2 exempt, 9 non-taxpayer. */
          indicadorIe?: 1 | 2 | 9;
          /** State tax registration. */
          ie?: string;
          /** Identity document. */
          rg?: string;
          /** Municipal tax registration. */
          inscricaoMunicipal?: string;
          /** Identity document issuer. */
          orgaoEmissor?: string;
          /** Email address. */
          email?: string;
          /** Invoice delivery email. */
          emailNotaFiscal?: string;
          /** Additional contact information. */
          informacoesContato?: string;
          /** N private, M municipal, E state, F federal. */
          orgaoPublico?: "N" | "M" | "E" | "F";
          /** Contact addresses. */
          endereco?: {
            /** General address. */
            geral?: {
              /** Street address. */
              endereco?: string;
              /** Postal code. */
              cep?: string;
              /** District. */
              bairro?: string;
              /** City. */
              municipio?: string;
              /** State abbreviation; EX for foreign addresses. */
              uf?: string;
              /** Street number. */
              numero?: string;
              /** Address complement. */
              complemento?: string;
            };
            /** Billing address. */
            cobranca?: {
              /** Street address. */
              endereco?: string;
              /** Postal code. */
              cep?: string;
              /** District. */
              bairro?: string;
              /** City. */
              municipio?: string;
              /** State abbreviation; EX for foreign addresses. */
              uf?: string;
              /** Street number. */
              numero?: string;
              /** Address complement. */
              complemento?: string;
            };
          };
          /** Resource reference. */
          vendedor?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Additional personal details. */
          dadosAdicionais?: {
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            dataNascimento?: string;
            /** Sex. */
            sexo?: "M" | "F";
            /** Place of birth. */
            naturalidade?: string;
          };
          /** Financial settings. */
          financeiro?: {
            /** Credit limit. */
            limiteCredito?: number;
            /** Installment count or payment terms. */
            condicaoPagamento?: string;
            /** Resource reference. */
            categoria?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          };
          /** Foreign country. */
          pais?: {
            /** Country name. */
            nome?: string;
          };
          /** Contact types; query list_contact_types for IDs. */
          tiposContato?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
            /** Description. */
            descricao?: string;
          }>;
          /** Contact people; existing IDs update entries, omitted IDs add entries. */
          pessoasContato?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
            /** Description. */
            descricao?: string;
          }>;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Save complete product details. Can deactivate products or clear stock during conversion to variations. */
    "bling.replace_product": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProduto: number;
        /** Product details. */
        body: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          /** Product name. */
          nome: string;
          /** SKU. */
          codigo?: string;
          /** Sale price. */
          preco?: number;
          /** P product, S service, N special service. */
          tipo: "P" | "S" | "N";
          /** A active, I inactive. */
          situacao: "A" | "I";
          /** S simple, V with variations, E composition. */
          formato: "S" | "V" | "E";
          /** Short description. */
          descricaoCurta?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataValidade?: string;
          /** Unit of measure. */
          unidade?: string;
          /** Net weight in kilograms. */
          pesoLiquido?: number;
          /** Gross weight in kilograms. */
          pesoBruto?: number;
          /** Number of packages. */
          volumes?: number;
          /** Items per box. */
          itensPorCaixa?: number;
          /** Product GTIN. */
          gtin?: string;
          /** Packaging GTIN. */
          gtinEmbalagem?: string;
          /** P own production, T outsourced. */
          tipoProducao?: "P" | "T";
          /** 0 unspecified, 1 new, 2 used. */
          condicao?: 0 | 1 | 2;
          /** Whether shipping is free. */
          freteGratis?: boolean;
          /** Brand. */
          marca?: string;
          /** Additional description. */
          descricaoComplementar?: string;
          /** External product link. */
          linkExterno?: string;
          /** Notes. */
          observacoes?: string;
          /** Discreet packaging description. */
          descricaoEmbalagemDiscreta?: string;
          /** Resource reference. */
          categoria?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Stock settings. */
          estoque?: {
            /** Minimum stock. */
            minimo?: number;
            /** Maximum stock. */
            maximo?: number;
            /** Cross-docking days. */
            crossdocking?: number;
            /** Storage location. */
            localizacao?: string;
          };
          /** When converting to variations: Z clears stock; T transfers parent stock to the first variation. */
          actionEstoque?: "Z" | "T";
          /** Product dimensions. */
          dimensoes?: {
            /** Width. */
            largura?: number;
            /** Height. */
            altura?: number;
            /** Depth. */
            profundidade?: number;
            /** 0 meters, 1 centimeters, 2 millimeters. */
            unidadeMedida?: 0 | 1 | 2;
          };
          /** Product tax settings. */
          tributacao?: {
            /** Origin code. */
            origem?: number;
            /** FCI number. */
            nFCI?: string;
            /** NCM classification. */
            ncm?: string;
            /** CEST classification. */
            cest?: string;
            /** Service list code. */
            codigoListaServicos?: string;
            /** SPED item type. */
            spedTipoItem?: string;
            /** Tax item code. */
            codigoItem?: string;
            /** Tax percentage. */
            percentualTributos?: number;
            /** Retained ST base. */
            valorBaseStRetencao?: number;
            /** Retained ST amount. */
            valorStRetencao?: number;
            /** Substitute ICMS amount. */
            valorICMSSubstituto?: number;
            /** TIPI exception code. */
            codigoExcecaoTipi?: string;
            /** IPI classification. */
            classeEnquadramentoIpi?: string;
            /** Fixed IPI amount. */
            valorIpiFixo?: number;
            /** IPI seal code. */
            codigoSeloIpi?: string;
            /** Fixed PIS amount. */
            valorPisFixo?: number;
            /** Fixed COFINS amount. */
            valorCofinsFixo?: number;
            /** ANP code. */
            codigoANP?: string;
            /** ANP description. */
            descricaoANP?: string;
            /** LPG percentage. */
            percentualGLP?: number;
            /** Domestic gas percentage. */
            percentualGasNacional?: number;
            /** Imported gas percentage. */
            percentualGasImportado?: number;
            /** Starting amount. */
            valorPartida?: number;
            /** 0 permitted, 1 restricted weapon use. */
            tipoArmamento?: 0 | 1;
            /** Weapon description. */
            descricaoCompletaArmamento?: string;
            /** Additional invoice item information. */
            dadosAdicionais?: string;
            /** Resource reference. */
            grupoProduto?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          };
          /** Product media; Bling fetches supplied URLs. */
          midia?: {
            /** Product video. */
            video?: {
              /** Video URL. */
              url?: string;
            };
            /** Product images. */
            imagens?: {
              /** Image URLs. */
              imagensURL?: Array<{
                /**
                 * Image URL.
                 * @format uri
                 */
                link: string;
              }>;
            };
          };
          /** Resource reference. */
          linhaProduto?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Product composition and stock behavior. */
          estrutura?: {
            /** F physical, V virtual stock. */
            tipoEstoque: "F" | "V";
            /** A product and components, M components, P product. */
            lancamentoEstoque: "A" | "M" | "P";
            /** Components. */
            componentes: Array<{
              /** Resource reference. */
              produto: {
                /**
                 * Resource ID.
                 * @minimum 1
                 */
                id: number;
              };
              /** Component quantity. */
              quantidade: number;
            }>;
          };
          /** Custom field values. */
          camposCustomizados?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            idCampoCustomizado: number;
            /**
             * Resource ID.
             * @minimum 1
             */
            idVinculo?: number;
            /** Value. */
            valor?: string;
            /** Option value. */
            item?: string;
          }>;
          /** Whether the product is dangerous goods under ANAC rules. */
          artigoPerigoso?: boolean;
          /** DUN packaging codes. */
          duns?: Array<{
            /** DUN code. */
            codigo: string;
            /** Packaging quantity. */
            quantidade: number;
          }>;
          /** Product variations. */
          variacoes?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
            /** Product name. */
            nome: string;
            /** SKU. */
            codigo?: string;
            /** Sale price. */
            preco?: number;
            /** P product, S service, N special service. */
            tipo: "P" | "S" | "N";
            /** A active, I inactive. */
            situacao: "A" | "I";
            /** S simple, E composition. */
            formato: "S" | "E";
            /** Short description. */
            descricaoCurta?: string;
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            dataValidade?: string;
            /** Unit of measure. */
            unidade?: string;
            /** Net weight in kilograms. */
            pesoLiquido?: number;
            /** Gross weight in kilograms. */
            pesoBruto?: number;
            /** Number of packages. */
            volumes?: number;
            /** Items per box. */
            itensPorCaixa?: number;
            /** Product GTIN. */
            gtin?: string;
            /** Packaging GTIN. */
            gtinEmbalagem?: string;
            /** P own production, T outsourced. */
            tipoProducao?: "P" | "T";
            /** 0 unspecified, 1 new, 2 used. */
            condicao?: 0 | 1 | 2;
            /** Whether shipping is free. */
            freteGratis?: boolean;
            /** Brand. */
            marca?: string;
            /** Additional description. */
            descricaoComplementar?: string;
            /** External product link. */
            linkExterno?: string;
            /** Notes. */
            observacoes?: string;
            /** Discreet packaging description. */
            descricaoEmbalagemDiscreta?: string;
            /** Resource reference. */
            categoria?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Stock settings. */
            estoque?: {
              /** Minimum stock. */
              minimo?: number;
              /** Maximum stock. */
              maximo?: number;
              /** Cross-docking days. */
              crossdocking?: number;
              /** Storage location. */
              localizacao?: string;
            };
            /** When converting to variations: Z clears stock; T transfers parent stock to the first variation. */
            actionEstoque?: "Z" | "T";
            /** Product dimensions. */
            dimensoes?: {
              /** Width. */
              largura?: number;
              /** Height. */
              altura?: number;
              /** Depth. */
              profundidade?: number;
              /** 0 meters, 1 centimeters, 2 millimeters. */
              unidadeMedida?: 0 | 1 | 2;
            };
            /** Product tax settings. */
            tributacao?: {
              /** Origin code. */
              origem?: number;
              /** FCI number. */
              nFCI?: string;
              /** NCM classification. */
              ncm?: string;
              /** CEST classification. */
              cest?: string;
              /** Service list code. */
              codigoListaServicos?: string;
              /** SPED item type. */
              spedTipoItem?: string;
              /** Tax item code. */
              codigoItem?: string;
              /** Tax percentage. */
              percentualTributos?: number;
              /** Retained ST base. */
              valorBaseStRetencao?: number;
              /** Retained ST amount. */
              valorStRetencao?: number;
              /** Substitute ICMS amount. */
              valorICMSSubstituto?: number;
              /** TIPI exception code. */
              codigoExcecaoTipi?: string;
              /** IPI classification. */
              classeEnquadramentoIpi?: string;
              /** Fixed IPI amount. */
              valorIpiFixo?: number;
              /** IPI seal code. */
              codigoSeloIpi?: string;
              /** Fixed PIS amount. */
              valorPisFixo?: number;
              /** Fixed COFINS amount. */
              valorCofinsFixo?: number;
              /** ANP code. */
              codigoANP?: string;
              /** ANP description. */
              descricaoANP?: string;
              /** LPG percentage. */
              percentualGLP?: number;
              /** Domestic gas percentage. */
              percentualGasNacional?: number;
              /** Imported gas percentage. */
              percentualGasImportado?: number;
              /** Starting amount. */
              valorPartida?: number;
              /** 0 permitted, 1 restricted weapon use. */
              tipoArmamento?: 0 | 1;
              /** Weapon description. */
              descricaoCompletaArmamento?: string;
              /** Additional invoice item information. */
              dadosAdicionais?: string;
              /** Resource reference. */
              grupoProduto?: {
                /**
                 * Resource ID.
                 * @minimum 1
                 */
                id: number;
              };
            };
            /** Product media; Bling fetches supplied URLs. */
            midia?: {
              /** Product video. */
              video?: {
                /** Video URL. */
                url?: string;
              };
              /** Product images. */
              imagens?: {
                /** Image URLs. */
                imagensURL?: Array<{
                  /**
                   * Image URL.
                   * @format uri
                   */
                  link: string;
                }>;
              };
            };
            /** Resource reference. */
            linhaProduto?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Product composition and stock behavior. */
            estrutura?: {
              /** F physical, V virtual stock. */
              tipoEstoque: "F" | "V";
              /** A product and components, M components, P product. */
              lancamentoEstoque: "A" | "M" | "P";
              /** Components. */
              componentes: Array<{
                /** Resource reference. */
                produto: {
                  /**
                   * Resource ID.
                   * @minimum 1
                   */
                  id: number;
                };
                /** Component quantity. */
                quantidade: number;
              }>;
            };
            /** Custom field values. */
            camposCustomizados?: Array<{
              /**
               * Resource ID.
               * @minimum 1
               */
              idCampoCustomizado: number;
              /**
               * Resource ID.
               * @minimum 1
               */
              idVinculo?: number;
              /** Value. */
              valor?: string;
              /** Option value. */
              item?: string;
            }>;
            /** Whether the product is dangerous goods under ANAC rules. */
            artigoPerigoso?: boolean;
            /** DUN packaging codes. */
            duns?: Array<{
              /** DUN code. */
              codigo: string;
              /** Packaging quantity. */
              quantidade: number;
            }>;
            /** Variation attributes. */
            variacao: {
              /** Variation name. */
              nome?: string;
              /** Display order. */
              ordem?: number;
              /** Parent product. */
              produtoPai?: {
                /** Clone parent information. */
                cloneInfo?: boolean;
              };
            };
          }>;
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Save a complete product supplier link. */
    "bling.replace_product_supplier": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProdutoFornecedor: number;
        /** Product supplier link. */
        body: {
          /** Supplier product description. */
          descricao?: string;
          /** Supplier SKU. */
          codigo?: string;
          /** Cost price including allocated freight and taxes. */
          precoCusto?: number;
          /** Purchase price. */
          precoCompra?: number;
          /** Set as default supplier. False does not unset an existing default. */
          padrao?: boolean;
          /** Warranty in months. */
          garantia?: number;
          /** Resource reference. */
          produto: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          fornecedor: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Save complete sales order details. Use set_sales_order_status to change its status. */
    "bling.replace_sales_order": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPedidoVenda: number;
        /** Sales order. Supply the date used by your installment-generation settings. */
        body: {
          /** Order number. */
          numero?: number;
          /** Store order number. */
          numeroLoja?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          data?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataSaida?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataPrevista?: string;
          /** Customer. */
          contato: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** F individual, J company, E foreign. */
            tipoPessoa?: "F" | "J" | "E";
            /** CPF or CNPJ. */
            numeroDocumento?: string;
          };
          /** Store and business unit. */
          loja?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** Resource reference. */
            unidadeNegocio?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          };
          /** Customer purchase order number. */
          numeroPedidoCompra?: string;
          /** Other expenses. */
          outrasDespesas?: number;
          /** Notes. */
          observacoes?: string;
          /** Internal notes. */
          observacoesInternas?: string;
          /** Discount. */
          desconto?: {
            /** Discount amount. */
            valor: number;
            /** REAL currency amount, PERCENTUAL percentage. */
            unidade?: "REAL" | "PERCENTUAL";
          };
          /** Resource reference. */
          categoria?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Order taxes. */
          tributacao?: {
            /** Total ICMS. */
            totalICMS?: number;
            /** Total IPI. */
            totalIPI?: number;
          };
          /** Shipping details. */
          transporte?: {
            /** 0 sender, 1 recipient, 2 third party, 3 own sender transport, 4 own recipient transport, 9 no transport. */
            fretePorConta?: 0 | 1 | 2 | 3 | 4 | 9;
            /** Freight amount. */
            frete?: number;
            /** Number of packages. */
            quantidadeVolumes?: number;
            /** Gross weight. */
            pesoBruto?: number;
            /** Delivery time in days. */
            prazoEntrega?: number;
            /** Carrier contact. */
            contato?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id?: number;
              /** Carrier name. */
              nome?: string;
            };
            /** Shipping label address. */
            etiqueta?: {
              /** Street address. */
              endereco?: string;
              /** Postal code. */
              cep?: string;
              /** District. */
              bairro?: string;
              /** City. */
              municipio?: string;
              /** State abbreviation; EX for foreign addresses. */
              uf?: string;
              /** Street number. */
              numero?: string;
              /** Address complement. */
              complemento?: string;
              /** Recipient name. */
              nome?: string;
              /** Country name for foreign addresses. */
              nomePais?: string;
            };
            /** Shipping packages. */
            volumes?: Array<{
              /**
               * Resource ID.
               * @minimum 1
               */
              id?: number;
              /** Shipping service. */
              servico: string;
              /** Tracking code. */
              codigoRastreamento?: string;
            }>;
          };
          /** Resource reference. */
          vendedor?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Marketplace intermediary. */
          intermediador?: {
            /** Intermediary CNPJ. */
            cnpj?: string;
            /** Marketplace username. */
            nomeUsuario?: string;
          };
          /** Marketplace fees. */
          taxas?: {
            /** Commission rate. */
            taxaComissao?: number;
            /** Freight cost. */
            custoFrete?: number;
            /** Fee calculation base. */
            valorBase?: number;
          };
          /**
           * Order items.
           * @minItems 1
           */
          itens: Array<{
            /** Item SKU. */
            codigo?: string;
            /** Unit of measure. */
            unidade?: string;
            /** Quantity. */
            quantidade: number;
            /** Discount percentage. */
            desconto?: number;
            /** Unit price. */
            valor: number;
            /** IPI tax rate. */
            aliquotaIPI?: number;
            /** Item description. */
            descricao: string;
            /** Detailed description. */
            descricaoDetalhada?: string;
            /** Resource reference. */
            produto?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Sales commission. */
            comissao?: {
              /** Commission base. */
              base?: number;
              /** Commission rate. */
              aliquota?: number;
              /** Commission amount. */
              valor?: number;
            };
            /** Resource reference. */
            naturezaOperacao?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          }>;
          /** Installments. */
          parcelas?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            dataVencimento: string;
            /** Installment amount. */
            valor: number;
            /** Notes. */
            observacoes?: string;
            /** Payment authorization code or NSU. */
            caut?: string;
            /** Resource reference. */
            formaPagamento: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          }>;
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Reverse financial postings for an NFC-e invoice. */
    "bling.reverse_consumer_invoice_accounts": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idNotaFiscalConsumidor: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Reverse stock postings for an NFC-e invoice. */
    "bling.reverse_consumer_invoice_stock": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idNotaFiscalConsumidor: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Reverse financial postings for an NF-e invoice. */
    "bling.reverse_invoice_accounts": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idNotaFiscal: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Reverse stock postings for an NF-e invoice. */
    "bling.reverse_invoice_stock": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idNotaFiscal: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Reverse a purchase order's financial postings. */
    "bling.reverse_purchase_order_accounts": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPedidoCompra: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Reverse a purchase order's stock postings. */
    "bling.reverse_purchase_order_stock": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPedidoCompra: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Reverse a sales order's financial postings. */
    "bling.reverse_sales_order_accounts": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPedidoVenda: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Reverse a sales order's stock postings. */
    "bling.reverse_sales_order_stock": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPedidoVenda: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Save product batches and their warehouse links. Use set_batch_status to activate or deactivate a batch. */
    "bling.save_product_batches": {
      input: {
        /**
         * Batches to save.
         * @minItems 1
         */
        body: Array<{
          /** Batch code. */
          codigoLote?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataFabricacao: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataValidade: string;
          /** Days before expiry during which sale is allowed. */
          diasPermitidoVenda?: number;
          /** Aggregation code. */
          codigoAgregacao?: string;
          /**
           * Resource ID.
           * @minimum 1
           */
          idLote: number;
          /** Resource reference. */
          produto: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          deposito: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
        }>;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Submit an NFC-e invoice for issuance. Use get_consumer_invoice to inspect the resulting fiscal status. */
    "bling.send_consumer_invoice": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idNotaFiscalConsumidor: number;
      };
      output: {
        /**
         * Resource ID.
         * @minimum 1
         */
        invoiceId: number;
        /** Upstream submission result, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Submit an NF-e invoice for issuance. Use get_invoice to inspect the resulting fiscal status. */
    "bling.send_invoice": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idNotaFiscal: number;
        /** Email the invoice. */
        enviarEmail?: boolean;
      };
      output: {
        /**
         * Resource ID.
         * @minimum 1
         */
        invoiceId: number;
        /** Upstream submission result, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Submit a service invoice for issuance. Inspect get_service_invoice for its fiscal status. */
    "bling.send_service_invoice": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idNotaServico: number;
      };
      output: {
        /**
         * Resource ID.
         * @minimum 1
         */
        invoiceId: number;
        /** Upstream submission result, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Activate or deactivate a batch. */
    "bling.set_batch_status": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idLote: number;
        /** Batch status. */
        body: {
          /** 1 active, 2 inactive. */
          status: 1 | 2;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Activate, deactivate, or delete a contact by setting its status. */
    "bling.set_contact_status": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idContato: number;
        /** Contact status. */
        body: {
          /** A active, I inactive, E deleted, S without transactions. */
          situacao: "A" | "I" | "E" | "S";
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Set the status of multiple contacts, including deactivation or deletion. */
    "bling.set_contacts_status": {
      input: {
        /** Contacts and target status. */
        body: {
          /**
           * Resource IDs.
           * @minItems 1
           */
          idsContatos: Array<number>;
          /** A active, I inactive, E deleted, S without transactions. */
          situacao: "A" | "I" | "E" | "S";
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Activate or deactivate a custom field. */
    "bling.set_custom_field_status": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idCampoCustomizado: number;
        /** Custom field status. */
        body: {
          /** 0 inactive, 1 active. */
          situacao: 0 | 1;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Set the default payment method for payments, returns, or credit sales. */
    "bling.set_default_payment_method": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idFormaPagamento: number;
        /** Default role. */
        body: {
          /** 1 payment, 2 return, 3 credit sale. */
          padrao: 1 | 2 | 3;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Activate or deactivate a payment method. */
    "bling.set_payment_method_status": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idFormaPagamento: number;
        /** Payment method status. */
        body: {
          /** 0 inactive, 1 active. */
          situacao: 0 | 1;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Activate, deactivate, or delete a product by setting its status. */
    "bling.set_product_status": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProduto: number;
        /** Target product status. */
        body: {
          /** A active, I inactive, E deleted. */
          situacao: "A" | "I" | "E";
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Save a product composition and its stock rules. */
    "bling.set_product_structure": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProdutoEstrutura: number;
        /** Product composition and stock behavior. */
        body: {
          /** F physical, V virtual stock. */
          tipoEstoque: "F" | "V";
          /** A product and components, M components, P product. */
          lancamentoEstoque: "A" | "M" | "P";
          /** Components. */
          componentes: Array<{
            /** Resource reference. */
            produto: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Component quantity. */
            quantidade: number;
          }>;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Change a production order's status, optionally recording quantities and losses on completion. */
    "bling.set_production_order_status": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idOrdemProducao: number;
        /** Production status change. */
        body: {
          /**
           * Resource ID.
           * @minimum 1
           */
          idSituacao: number;
          /** Completed quantity. */
          quantidade?: number;
          /** Notes. */
          observacoes?: string;
          /** Account for losses when completing production. */
          considerarPerdas?: boolean;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Set the status of multiple products, including deactivation or deletion. */
    "bling.set_products_status": {
      input: {
        /** Products and target status. */
        body: {
          /**
           * Resource IDs.
           * @minItems 1
           */
          idsProdutos: Array<number>;
          /** A active, I inactive, E deleted. */
          situacao: "A" | "I" | "E";
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Change a purchase order's status, including cancellation. */
    "bling.set_purchase_order_status": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPedidoCompra: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idSituacao: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Change a proposal's status, including rejection or completion. */
    "bling.set_quote_status": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPropostaComercial: number;
        /** Proposal status. */
        body: {
          /** Target proposal status. */
          situacao: "Pendente" | "Aguardando" | "Não aprovado" | "Aprovado" | "Concluído" | "Rascunho";
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Change a sales order's status, including cancellation. Discover status IDs with the status-module actions. */
    "bling.set_sales_order_status": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPedidoVenda: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idSituacao: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Change a service order's status, including rejection or completion. */
    "bling.set_service_order_status": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idOrdemServico: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idSituacao: number;
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Activate or deactivate a shipping service. */
    "bling.set_shipping_service_status": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idLogisticaServico: number;
        /** Service status. */
        body: {
          /** Whether the service is active. */
          ativo: boolean;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Record payment of a payable. */
    "bling.settle_payable": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idContaPagar: number;
        /** Payment settlement. Omit valorRecebido to settle the full account amount. */
        body: {
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          data: string;
          /** Use the due date as the settlement date. */
          usarDataVencimento: boolean;
          /** Resource reference. */
          portador: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          categoria: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Settlement description. */
          historico: string;
          /** Interest amount. */
          juros?: number;
          /** Discount amount. */
          desconto?: number;
          /** Surcharge amount. */
          acrescimo?: number;
          /** Gross settlement amount, including marketplace fees. */
          valorRecebido?: number;
          /** Payment fee. */
          tarifa?: number;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Record receipt of a receivable with optional interest, fees, or discount. */
    "bling.settle_receivable": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idContaReceber: number;
        /** Payment settlement. Omit valorRecebido to settle the full account amount. */
        body: {
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          data: string;
          /** Use the due date as the settlement date. */
          usarDataVencimento: boolean;
          /** Resource reference. */
          portador: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          categoria: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Settlement description. */
          historico: string;
          /** Interest amount. */
          juros?: number;
          /** Discount amount. */
          desconto?: number;
          /** Surcharge amount. */
          acrescimo?: number;
          /** Gross settlement amount, including marketplace fees. */
          valorRecebido?: number;
          /** Payment fee. */
          tarifa?: number;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update the notes of a batch movement. */
    "bling.update_batch_movement_notes": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idLancamento: number;
        /** Movement notes. */
        body: {
          /** Notes. */
          observacao: string;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update a cash or bank ledger entry. */
    "bling.update_cash_entry": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idCaixa: number;
        /** Cash or bank ledger entry. */
        body: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          data: string;
          /** Entry amount. */
          valor: number;
          /** C credit, D debit. */
          debCred: "C" | "D";
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          competencia: string;
          /** Notes. */
          observacoes: string;
          /** Financial account. */
          contaFinanceira?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
          };
          /** Category. */
          categoria?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
          };
          /** Source record. */
          origem?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
          };
          /** Contact. */
          contato?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
          };
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Save an NFC-e invoice draft. */
    "bling.update_consumer_invoice": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idNotaFiscalConsumidor: number;
        /** Fiscal invoice. Tax classification choices must come from the caller or existing Bling configuration. */
        body: {
          /** 0 incoming, 1 outgoing. */
          tipo: 0 | 1;
          /** Invoice number. */
          numero: string;
          /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
          dataOperacao: string;
          /** Invoice recipient. */
          contato: {
            /** Name. */
            nome: string;
            /** F individual, J company, E foreign. */
            tipoPessoa: "F" | "J" | "E";
            /** CPF or CNPJ. */
            numeroDocumento: string;
            /** State tax registration. */
            ie?: string;
            /** Identity document. */
            rg?: string;
            /** 1 taxpayer, 2 exempt, 9 non-taxpayer. */
            contribuinte: 1 | 2 | 9;
            /** Phone. */
            telefone?: string;
            /** Email. */
            email?: string;
            /** Recipient address. */
            endereco?: {
              /** Street address. */
              endereco?: string;
              /** Postal code. */
              cep?: string;
              /** District. */
              bairro?: string;
              /** City. */
              municipio?: string;
              /** State abbreviation; EX for foreign addresses. */
              uf?: string;
              /** Street number. */
              numero?: string;
              /** Address complement. */
              complemento?: string;
              /** Country name for foreign recipients. */
              pais?: string;
            };
          };
          /** Resource reference. */
          naturezaOperacao: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Store. */
          loja?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** Store order number. */
            numero?: string;
          };
          /** Whether this is a foreign transaction. */
          operacaoComExterior?: boolean;
          /** Export departure. */
          exportacao?: {
            /** Departure location. */
            localEmbarque?: string;
            /** Departure state. */
            ufEmbarque?: string;
          };
          /** 1 normal, 2 supplemental, 3 adjustment, 4 return, 5 credit, 6 debit. */
          finalidade?: 1 | 2 | 3 | 4 | 5 | 6;
          /** Credit or debit subtype; required for finalidade 5 or 6. */
          tipoNota?: string;
          /** Insurance. */
          seguro?: number;
          /** Expenses. */
          despesas?: number;
          /** Discount. */
          desconto?: number;
          /** Notes. */
          observacoes?: string;
          /** Referenced fiscal document. */
          documentoReferenciado?: {
            /** Fiscal document model. */
            modelo: "1" | "2" | "2D" | "4" | "55" | "65";
            /** Original issue month in YYMM format. */
            data?: string;
            /** Original invoice number. */
            numero?: string;
            /** Original invoice series. */
            serie?: string;
            /** Original receipt COO. */
            contadorOrdemOperacao?: string;
            /** Original invoice access key. */
            chaveAcesso?: string;
          };
          /** Referenced fiscal documents. */
          documentosReferenciados?: Array<{
            /** Fiscal document model. */
            modelo: "1" | "2" | "2D" | "4" | "55" | "65";
            /** Original issue month in YYMM format. */
            data?: string;
            /** Original invoice number. */
            numero?: string;
            /** Original invoice series. */
            serie?: string;
            /** Original receipt COO. */
            contadorOrdemOperacao?: string;
            /** Original invoice access key. */
            chaveAcesso?: string;
          }>;
          /** Invoice items. */
          itens?: Array<{
            /** SKU. */
            codigo: string;
            /** Description. */
            descricao?: string;
            /** Unit. */
            unidade?: string;
            /** Quantity. */
            quantidade?: number;
            /** Unit price. */
            valor?: number;
            /** P product, S service. */
            tipo?: "P" | "S";
            /** Gross weight. */
            pesoBruto?: number;
            /** Net weight. */
            pesoLiquido?: number;
            /** Purchase order number. */
            numeroPedidoCompra?: string;
            /** NCM classification. */
            classificacaoFiscal?: string;
            /** CEST code. */
            cest?: string;
            /** Service code. */
            codigoServico?: string;
            /** Brazilian product origin code. */
            origem?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
            /** Additional information. */
            informacoesAdicionais?: string;
            /** Referenced invoice item. */
            documentoReferenciado?: {
              /** Original invoice access key. */
              chaveAcesso?: string;
              /** Original item number. */
              numeroItem?: string;
            };
            /** Taxable unit. */
            unidadeTributavel?: {
              /** Taxable unit, when different from the commercial unit. */
              unidade?: string;
              /** Taxable quantity. */
              quantidade?: number;
            };
            /** Export details. */
            exportacao?: {
              /** Drawback concession number. */
              drawback?: string;
              /** Export registration number. */
              registroExportacao?: string;
              /** Original NF-e access key. */
              chaveAcessoNFe?: string;
            };
          }>;
          /** Installments. */
          parcelas?: Array<{
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            data: string;
            /** Amount. */
            valor: number;
            /** Notes. */
            observacoes?: string;
            /** Payment authorization code or NSU. */
            caut?: string;
            /** Resource reference. */
            formaPagamento?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          }>;
          /** Invoice shipping. */
          transporte?: {
            /** 0 sender, 1 recipient, 2 third party, 3 own sender transport, 4 own recipient transport, 9 no transport. */
            fretePorConta?: 0 | 1 | 2 | 3 | 4 | 9;
            /** Freight amount. */
            frete?: number;
            /** Vehicle. */
            veiculo?: {
              /** License plate. */
              placa?: string;
              /** State. */
              uf?: string;
              /** Brand. */
              marca?: string;
            };
            /** Carrier. */
            transportador?: {
              /** Carrier name. */
              nome: string;
              /** CPF or CNPJ. */
              numeroDocumento?: string;
              /** State tax registration. */
              ie?: string;
              /** Carrier address. */
              endereco?: {
                /** Street. */
                endereco?: string;
                /** City. */
                municipio?: string;
                /** State. */
                uf?: string;
              };
            };
            /** Package totals. */
            volume?: {
              /** Package count. */
              quantidade?: number;
              /** Package type. */
              especie?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
              /** Package number. */
              numero?: string;
              /** Gross weight. */
              pesoBruto?: number;
              /** Net weight. */
              pesoLiquido?: number;
            };
            /** Shipping volumes. */
            volumes?: Array<{
              /** Shipping service. */
              servico: string;
              /** Tracking code. */
              codigoRastreamento?: string;
            }>;
            /** Label recipient. */
            etiqueta?: {
              /** Street address. */
              endereco?: string;
              /** Postal code. */
              cep?: string;
              /** District. */
              bairro?: string;
              /** City. */
              municipio?: string;
              /** State abbreviation; EX for foreign addresses. */
              uf?: string;
              /** Street number. */
              numero?: string;
              /** Address complement. */
              complemento?: string;
              /** Recipient name. */
              nome?: string;
            };
          };
          /** Referenced rural producer invoice. */
          notaFiscalProdutorRuralReferenciada?: {
            /** Invoice number. */
            numero: string;
            /** Series. */
            serie: string;
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            data: string;
          };
          /** Marketplace intermediary. */
          intermediador?: {
            /** CNPJ. */
            cnpj: string;
            /** Marketplace username. */
            nomeUsuario: string;
          };
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update only supplied contact fields. Nested omitted fields stay unchanged; empty tiposContato or pessoasContato clears that collection. Status E deletes and I deactivates. */
    "bling.update_contact": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idContato: number;
        /** Contact fields to change. */
        body: {
          /** Contact name. */
          nome?: string;
          /** Contact code. */
          codigo?: string;
          /** A active, I inactive, E deleted, S without transactions. */
          situacao?: "A" | "I" | "E" | "S";
          /** CPF or CNPJ tax identifier. */
          numeroDocumento?: string;
          /** Phone number. */
          telefone?: string;
          /** Mobile phone number. */
          celular?: string;
          /** Trading name. */
          fantasia?: string;
          /** J company, F individual, E foreign person. */
          tipo?: "J" | "F" | "E";
          /** 1 ICMS taxpayer, 2 exempt, 9 non-taxpayer. */
          indicadorIe?: 1 | 2 | 9;
          /** State tax registration. */
          ie?: string;
          /** Identity document. */
          rg?: string;
          /** Municipal tax registration. */
          inscricaoMunicipal?: string;
          /** Identity document issuer. */
          orgaoEmissor?: string;
          /** Email address. */
          email?: string;
          /** Invoice delivery email. */
          emailNotaFiscal?: string;
          /** Additional contact information. */
          informacoesContato?: string;
          /** N private, M municipal, E state, F federal. */
          orgaoPublico?: "N" | "M" | "E" | "F";
          /** Contact addresses. */
          endereco?: {
            /** General address. */
            geral?: {
              /** Street address. */
              endereco?: string;
              /** Postal code. */
              cep?: string;
              /** District. */
              bairro?: string;
              /** City. */
              municipio?: string;
              /** State abbreviation; EX for foreign addresses. */
              uf?: string;
              /** Street number. */
              numero?: string;
              /** Address complement. */
              complemento?: string;
            };
            /** Billing address. */
            cobranca?: {
              /** Street address. */
              endereco?: string;
              /** Postal code. */
              cep?: string;
              /** District. */
              bairro?: string;
              /** City. */
              municipio?: string;
              /** State abbreviation; EX for foreign addresses. */
              uf?: string;
              /** Street number. */
              numero?: string;
              /** Address complement. */
              complemento?: string;
            };
          };
          /** Resource reference. */
          vendedor?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Additional personal details. */
          dadosAdicionais?: {
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            dataNascimento?: string;
            /** Sex. */
            sexo?: "M" | "F";
            /** Place of birth. */
            naturalidade?: string;
          };
          /** Financial settings. */
          financeiro?: {
            /** Credit limit. */
            limiteCredito?: number;
            /** Installment count or payment terms. */
            condicaoPagamento?: string;
            /** Resource reference. */
            categoria?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          };
          /** Foreign country. */
          pais?: {
            /** Country name. */
            nome?: string;
          };
          /** Contact types; query list_contact_types for IDs. */
          tiposContato?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
            /** Description. */
            descricao?: string;
          }>;
          /** Contact people; existing IDs update entries, omitted IDs add entries. */
          pessoasContato?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
            /** Description. */
            descricao?: string;
          }>;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Save a contract, including deactivation or settlement through its status. */
    "bling.update_contract": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idContrato: number;
        /** Recurring contract and billing settings. */
        body: {
          /** Contract description. */
          descricao: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          data: string;
          /** Contract number. */
          numero: string;
          /** Contract amount. */
          valor: number;
          /** 0 inactive, 1 active, 2 settled, 3 exempt, 4 under evaluation. */
          situacao: 0 | 1 | 2 | 3 | 4;
          /** Resource reference. */
          contato: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Contract end month in YYYY-MM format. */
          dataFim: string;
          /** 1 fixed amount, 2 indexed. */
          tipoManutencao: 1 | 2;
          /** Issue a service order. */
          emitirOrdemServico: boolean;
          /** Notes. */
          observacoes: string;
          /** Salesperson commission. */
          vendedor: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** Commission terms. */
            comissao: {
              /** Commission rate. */
              aliquota: number;
              /** Commission installment count. */
              numeroParcelas: number;
            };
          };
          /** Resource reference. */
          categoria: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Contract discount. */
          desconto: {
            /** Discount amount. */
            valor: number;
            /** Discount end month in YYYY-MM format. */
            dataFim: string;
          };
          /** Resource reference. */
          contaContabil: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          formaPagamento: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Recurring invoice settings. */
          notaFiscal?: {
            /** 1 no reference month, 2 current month, 3 previous month. */
            mes?: 1 | 2 | 3;
            /** 1 do not generate, 2 generate on billing. */
            gerar?: 1 | 2;
            /** 1 withhold income tax, 2 do not withhold, 3 use NFS-e defaults. */
            descontarImpostoRenda?: 1 | 2 | 3;
            /** Invoice text. */
            texto?: string;
            /** CFOP code. */
            cfop?: string;
            /** ISS settings. */
            iss?: {
              /** Withhold ISS. */
              descontar?: boolean;
              /** ISS percentage; zero uses the default. */
              aliquota?: number;
            };
            /** Invoice item. */
            item?: {
              /** Service code. */
              codigoServico?: string;
              /** Resource reference. */
              produto?: {
                /**
                 * Resource ID.
                 * @minimum 1
                 */
                id: number;
              };
            };
          };
          /** Billing schedule. */
          cobranca: {
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            dataBase?: string;
            /** Resource reference. */
            contato?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Due date rules. */
            vencimento?: {
              /** 1 current month, 2 next month, 3 two months later. */
              tipo?: 1 | 2 | 3;
              /** Day of month; Bling uses the last valid day when necessary. */
              dia?: number;
              /** 1 monthly, 2 bimonthly, 3 quarterly, 4 semiannual, 5 annual, 6 biennial, 7 triennial. */
              periodicidade?: 1 | 2 | 3 | 4 | 5 | 6 | 7;
            };
          };
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update custom field settings, including activation or deactivation. */
    "bling.update_custom_field": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idCampoCustomizado: number;
        /** Custom field settings. */
        body: {
          /** Field name; ignored on update. */
          nome?: string;
          /** 0 inactive, 1 active. */
          situacao?: 0 | 1;
          /** Placeholder. */
          placeholder?: string;
          /** Whether the field is mandatory. */
          obrigatorio?: boolean;
          /** Field options. */
          opcoes?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** Option name. */
            nome: string;
          }>;
          /** Size limits. */
          tamanho?: {
            /** Minimum size. */
            minimo?: number;
            /** Maximum size. */
            maximo?: number;
          };
          /** Group references. */
          agrupadores?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          }>;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update an income or expense category. */
    "bling.update_financial_category": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idCategoria: number;
        /** Income or expense category. */
        body: {
          /**
           * Parent category ID; zero for a root category.
           * @minimum 0
           */
          idCategoriaPai?: number;
          /** Description. */
          descricao: string;
          /** 1 expense, 2 income, 3 both. */
          tipo: 1 | 2 | 3;
          /** Income-statement group code. */
          grupoDRE?: 1 | 2 | 3 | 7 | 8 | 9 | 10 | 11 | 13;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Save an NF-e invoice draft. */
    "bling.update_invoice": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idNotaFiscal: number;
        /** Fiscal invoice. Tax classification choices must come from the caller or existing Bling configuration. */
        body: {
          /** 0 incoming, 1 outgoing. */
          tipo: 0 | 1;
          /** Invoice number. */
          numero: string;
          /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
          dataOperacao: string;
          /** Invoice recipient. */
          contato: {
            /** Name. */
            nome: string;
            /** F individual, J company, E foreign. */
            tipoPessoa: "F" | "J" | "E";
            /** CPF or CNPJ. */
            numeroDocumento: string;
            /** State tax registration. */
            ie?: string;
            /** Identity document. */
            rg?: string;
            /** 1 taxpayer, 2 exempt, 9 non-taxpayer. */
            contribuinte: 1 | 2 | 9;
            /** Phone. */
            telefone?: string;
            /** Email. */
            email?: string;
            /** Recipient address. */
            endereco?: {
              /** Street address. */
              endereco?: string;
              /** Postal code. */
              cep?: string;
              /** District. */
              bairro?: string;
              /** City. */
              municipio?: string;
              /** State abbreviation; EX for foreign addresses. */
              uf?: string;
              /** Street number. */
              numero?: string;
              /** Address complement. */
              complemento?: string;
              /** Country name for foreign recipients. */
              pais?: string;
            };
          };
          /** Resource reference. */
          naturezaOperacao: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Store. */
          loja?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** Store order number. */
            numero?: string;
          };
          /** Whether this is a foreign transaction. */
          operacaoComExterior?: boolean;
          /** Export departure. */
          exportacao?: {
            /** Departure location. */
            localEmbarque?: string;
            /** Departure state. */
            ufEmbarque?: string;
          };
          /** 1 normal, 2 supplemental, 3 adjustment, 4 return, 5 credit, 6 debit. */
          finalidade?: 1 | 2 | 3 | 4 | 5 | 6;
          /** Credit or debit subtype; required for finalidade 5 or 6. */
          tipoNota?: string;
          /** Insurance. */
          seguro?: number;
          /** Expenses. */
          despesas?: number;
          /** Discount. */
          desconto?: number;
          /** Notes. */
          observacoes?: string;
          /** Referenced fiscal document. */
          documentoReferenciado?: {
            /** Fiscal document model. */
            modelo: "1" | "2" | "2D" | "4" | "55" | "65";
            /** Original issue month in YYMM format. */
            data?: string;
            /** Original invoice number. */
            numero?: string;
            /** Original invoice series. */
            serie?: string;
            /** Original receipt COO. */
            contadorOrdemOperacao?: string;
            /** Original invoice access key. */
            chaveAcesso?: string;
          };
          /** Referenced fiscal documents. */
          documentosReferenciados?: Array<{
            /** Fiscal document model. */
            modelo: "1" | "2" | "2D" | "4" | "55" | "65";
            /** Original issue month in YYMM format. */
            data?: string;
            /** Original invoice number. */
            numero?: string;
            /** Original invoice series. */
            serie?: string;
            /** Original receipt COO. */
            contadorOrdemOperacao?: string;
            /** Original invoice access key. */
            chaveAcesso?: string;
          }>;
          /** Invoice items. */
          itens?: Array<{
            /** SKU. */
            codigo: string;
            /** Description. */
            descricao?: string;
            /** Unit. */
            unidade?: string;
            /** Quantity. */
            quantidade?: number;
            /** Unit price. */
            valor?: number;
            /** P product, S service. */
            tipo?: "P" | "S";
            /** Gross weight. */
            pesoBruto?: number;
            /** Net weight. */
            pesoLiquido?: number;
            /** Purchase order number. */
            numeroPedidoCompra?: string;
            /** NCM classification. */
            classificacaoFiscal?: string;
            /** CEST code. */
            cest?: string;
            /** Service code. */
            codigoServico?: string;
            /** Brazilian product origin code. */
            origem?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
            /** Additional information. */
            informacoesAdicionais?: string;
            /** Referenced invoice item. */
            documentoReferenciado?: {
              /** Original invoice access key. */
              chaveAcesso?: string;
              /** Original item number. */
              numeroItem?: string;
            };
            /** Taxable unit. */
            unidadeTributavel?: {
              /** Taxable unit, when different from the commercial unit. */
              unidade?: string;
              /** Taxable quantity. */
              quantidade?: number;
            };
            /** Export details. */
            exportacao?: {
              /** Drawback concession number. */
              drawback?: string;
              /** Export registration number. */
              registroExportacao?: string;
              /** Original NF-e access key. */
              chaveAcessoNFe?: string;
            };
          }>;
          /** Installments. */
          parcelas?: Array<{
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            data: string;
            /** Amount. */
            valor: number;
            /** Notes. */
            observacoes?: string;
            /** Payment authorization code or NSU. */
            caut?: string;
            /** Resource reference. */
            formaPagamento?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          }>;
          /** Invoice shipping. */
          transporte?: {
            /** 0 sender, 1 recipient, 2 third party, 3 own sender transport, 4 own recipient transport, 9 no transport. */
            fretePorConta?: 0 | 1 | 2 | 3 | 4 | 9;
            /** Freight amount. */
            frete?: number;
            /** Vehicle. */
            veiculo?: {
              /** License plate. */
              placa?: string;
              /** State. */
              uf?: string;
              /** Brand. */
              marca?: string;
            };
            /** Carrier. */
            transportador?: {
              /** Carrier name. */
              nome: string;
              /** CPF or CNPJ. */
              numeroDocumento?: string;
              /** State tax registration. */
              ie?: string;
              /** Carrier address. */
              endereco?: {
                /** Street. */
                endereco?: string;
                /** City. */
                municipio?: string;
                /** State. */
                uf?: string;
              };
            };
            /** Package totals. */
            volume?: {
              /** Package count. */
              quantidade?: number;
              /** Package type. */
              especie?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
              /** Package number. */
              numero?: string;
              /** Gross weight. */
              pesoBruto?: number;
              /** Net weight. */
              pesoLiquido?: number;
            };
            /** Shipping volumes. */
            volumes?: Array<{
              /** Shipping service. */
              servico: string;
              /** Tracking code. */
              codigoRastreamento?: string;
            }>;
            /** Label recipient. */
            etiqueta?: {
              /** Street address. */
              endereco?: string;
              /** Postal code. */
              cep?: string;
              /** District. */
              bairro?: string;
              /** City. */
              municipio?: string;
              /** State abbreviation; EX for foreign addresses. */
              uf?: string;
              /** Street number. */
              numero?: string;
              /** Address complement. */
              complemento?: string;
              /** Recipient name. */
              nome?: string;
            };
          };
          /** Referenced rural producer invoice. */
          notaFiscalProdutorRuralReferenciada?: {
            /** Invoice number. */
            numero: string;
            /** Series. */
            serie: string;
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            data: string;
          };
          /** Marketplace intermediary. */
          intermediador?: {
            /** CNPJ. */
            cnpj: string;
            /** Marketplace username. */
            nomeUsuario: string;
          };
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update or disable a logistics provider. */
    "bling.update_logistics": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idLogistica: number;
        /** Logistics settings. */
        body: {
          /** Logistics provider description. */
          descricao: string;
          /** H enabled, D disabled. */
          situacao: "H" | "D";
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update marketplace listing content and prices. */
    "bling.update_marketplace_listing": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idAnuncio: number;
        /** Marketplace listing. */
        body: {
          /** Resource reference. */
          produto: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Marketplace integration. */
          integracao: {
            /** Integration type, such as MercadoLivre. */
            tipo: string;
          };
          /** Resource reference. */
          loja: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Listing name. */
          nome?: string;
          /** Listing description. */
          descricao?: string;
          /** Listing prices. */
          preco?: {
            /** Price. */
            valor?: number;
            /** Promotional price. */
            promocional?: number;
          };
          /** External listing. */
          anuncioLoja?: {
            /** External listing ID. */
            id?: string;
          };
          /** Listing stock warehouses. */
          estoques?: {
            /**
             * Resource IDs.
             * @minItems 1
             */
            itens?: Array<number>;
          };
          /** Marketplace category. */
          categoria?: {
            /** External category ID. */
            id?: string;
          };
          /** Marketplace attributes. */
          atributos?: Array<{
            /** Attribute ID. */
            id?: string;
            /** Attribute value. */
            valor?: string;
          }>;
          /** Listing images hosted at URLs fetched by Bling. */
          imagens?: Array<{
            /** Image URL. */
            url?: string;
            /** Display order. */
            ordem?: number;
          }>;
          /** Mercado Livre listing settings. */
          mercadoLivre?: {
            /** Listing modality. */
            modalidade?: string;
            /** Resource reference. */
            catalogo?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Resource reference. */
            grade?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Shipping settings. */
            frete?: {
              /** Free shipping. */
              gratis?: boolean;
              /** Shipping type. */
              tipo?: number;
            };
            /** User product. */
            produtoUsuario?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id?: number;
              /** Whether user product is active. */
              ativo?: boolean;
            };
          };
          /** Listing variations. */
          variacoes?: Array<{
            /** Resource reference. */
            produto: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Marketplace integration. */
            integracao: {
              /** Integration type, such as MercadoLivre. */
              tipo: string;
            };
            /** Resource reference. */
            loja: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Listing name. */
            nome?: string;
            /** Listing description. */
            descricao?: string;
            /** Listing prices. */
            preco?: {
              /** Price. */
              valor?: number;
              /** Promotional price. */
              promocional?: number;
            };
            /** External listing. */
            anuncioLoja?: {
              /** External listing ID. */
              id?: string;
            };
            /** Listing stock warehouses. */
            estoques?: {
              /**
               * Resource IDs.
               * @minItems 1
               */
              itens?: Array<number>;
            };
            /** Marketplace category. */
            categoria?: {
              /** External category ID. */
              id?: string;
            };
            /** Marketplace attributes. */
            atributos?: Array<{
              /** Attribute ID. */
              id?: string;
              /** Attribute value. */
              valor?: string;
            }>;
            /** Listing images hosted at URLs fetched by Bling. */
            imagens?: Array<{
              /** Image URL. */
              url?: string;
              /** Display order. */
              ordem?: number;
            }>;
            /** Mercado Livre listing settings. */
            mercadoLivre?: {
              /** Listing modality. */
              modalidade?: string;
              /** Resource reference. */
              catalogo?: {
                /**
                 * Resource ID.
                 * @minimum 1
                 */
                id: number;
              };
              /** Resource reference. */
              grade?: {
                /**
                 * Resource ID.
                 * @minimum 1
                 */
                id: number;
              };
              /** Shipping settings. */
              frete?: {
                /** Free shipping. */
                gratis?: boolean;
                /** Shipping type. */
                tipo?: number;
              };
              /** User product. */
              produtoUsuario?: {
                /**
                 * Resource ID.
                 * @minimum 1
                 */
                id?: number;
                /** Whether user product is active. */
                ativo?: boolean;
              };
            };
          }>;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Save a payable’s due date, amount, contact, and financial details. */
    "bling.update_payable": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idContaPagar: number;
        /** Payable details. */
        body: {
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          vencimento: string;
          /** Account amount. */
          valor: number;
          /** Resource reference. */
          contato: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          formaPagamento?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataEmissao?: string;
          /** Internal document number. */
          numeroDocumento?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          competencia?: string;
          /** Account description. */
          historico?: string;
          /** Resource reference. */
          portador?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          categoria?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Remaining balance. */
          saldo?: number;
          /** Recurrence settings; recurrence type is ignored on update. */
          ocorrencia?: {
            /** 1 once, 2 installments, 3 monthly, 4 every two months, 5 quarterly, 6 semiannual, 7 annual, 8 fortnightly, 9 weekly. */
            tipo: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
            /** Use business days. */
            considerarDiasUteis?: boolean;
            /** Due day of month. */
            diaVencimento?: number;
            /** Number of installments. */
            numeroParcelas?: number;
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            dataLimite?: string;
            /** Due day of week. */
            diaSemanaVencimento?: number;
          };
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Save payment method settings, including activation or deactivation. */
    "bling.update_payment_method": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idFormaPagamento: number;
        /** Payment method. */
        body: {
          /** Description. */
          descricao: string;
          /** Brazilian payment type code, such as 1 cash, 3 credit card, 15 boleto, 17 dynamic PIX, 20 static PIX, 99 other. */
          tipoPagamento: 1 | 2 | 3 | 4 | 5 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 90 | 99;
          /** 0 inactive, 1 active. */
          situacao?: 0 | 1;
          /** 0 not default, 1 default, 2 default for returns. */
          padrao?: 0 | 1 | 2;
          /** 1 payments, 2 receipts, 3 both. */
          finalidade: 1 | 2 | 3;
          /** Interest percentage. */
          juros?: number;
          /** Penalty percentage. */
          multa?: number;
          /** Default payment terms. */
          condicao?: string;
          /** 1 payable/receivable, 2 financial ledger, 3 cash and banks. */
          destino: 1 | 2 | 3;
          /** Post on business days. */
          utilizaDiasUteis?: boolean;
          /** Payment fees. */
          taxas?: {
            /** Percentage fee. */
            aliquota?: number;
            /** Fixed fee. */
            valor?: number;
            /** Retention days. */
            prazo?: number;
          };
          /** Card settings. */
          dadosCartao?: {
            /** Card network code. */
            bandeira: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 99;
            /** 1 TEF, 2 POS. */
            tipo: 1 | 2;
            /** Acquirer CNPJ. */
            cnpjCredenciadora?: string;
            /** 0 manual, 1 automatic settlement. */
            autoLiquidacao?: 0 | 1;
          };
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update supplied product fields and preserve omitted fields. Can deactivate products or clear stock during conversion to variations. */
    "bling.update_product": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProduto: number;
        /** Product fields to change. Existing variation IDs update records; omitted IDs add variations. */
        body: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          /** Product name. */
          nome?: string;
          /** SKU. */
          codigo?: string;
          /** Sale price. */
          preco?: number;
          /** P product, S service, N special service. */
          tipo?: "P" | "S" | "N";
          /** A active, I inactive. */
          situacao?: "A" | "I";
          /** S simple, V with variations, E composition. */
          formato?: "S" | "V" | "E";
          /** Short description. */
          descricaoCurta?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataValidade?: string;
          /** Unit of measure. */
          unidade?: string;
          /** Net weight in kilograms. */
          pesoLiquido?: number;
          /** Gross weight in kilograms. */
          pesoBruto?: number;
          /** Number of packages. */
          volumes?: number;
          /** Items per box. */
          itensPorCaixa?: number;
          /** Product GTIN. */
          gtin?: string;
          /** Packaging GTIN. */
          gtinEmbalagem?: string;
          /** P own production, T outsourced. */
          tipoProducao?: "P" | "T";
          /** 0 unspecified, 1 new, 2 used. */
          condicao?: 0 | 1 | 2;
          /** Whether shipping is free. */
          freteGratis?: boolean;
          /** Brand. */
          marca?: string;
          /** Additional description. */
          descricaoComplementar?: string;
          /** External product link. */
          linkExterno?: string;
          /** Notes. */
          observacoes?: string;
          /** Discreet packaging description. */
          descricaoEmbalagemDiscreta?: string;
          /** Resource reference. */
          categoria?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Stock settings. */
          estoque?: {
            /** Minimum stock. */
            minimo?: number;
            /** Maximum stock. */
            maximo?: number;
            /** Cross-docking days. */
            crossdocking?: number;
            /** Storage location. */
            localizacao?: string;
          };
          /** When converting to variations: Z clears stock; T transfers parent stock to the first variation. */
          actionEstoque?: "Z" | "T";
          /** Product dimensions. */
          dimensoes?: {
            /** Width. */
            largura?: number;
            /** Height. */
            altura?: number;
            /** Depth. */
            profundidade?: number;
            /** 0 meters, 1 centimeters, 2 millimeters. */
            unidadeMedida?: 0 | 1 | 2;
          };
          /** Product tax settings. */
          tributacao?: {
            /** Origin code. */
            origem?: number;
            /** FCI number. */
            nFCI?: string;
            /** NCM classification. */
            ncm?: string;
            /** CEST classification. */
            cest?: string;
            /** Service list code. */
            codigoListaServicos?: string;
            /** SPED item type. */
            spedTipoItem?: string;
            /** Tax item code. */
            codigoItem?: string;
            /** Tax percentage. */
            percentualTributos?: number;
            /** Retained ST base. */
            valorBaseStRetencao?: number;
            /** Retained ST amount. */
            valorStRetencao?: number;
            /** Substitute ICMS amount. */
            valorICMSSubstituto?: number;
            /** TIPI exception code. */
            codigoExcecaoTipi?: string;
            /** IPI classification. */
            classeEnquadramentoIpi?: string;
            /** Fixed IPI amount. */
            valorIpiFixo?: number;
            /** IPI seal code. */
            codigoSeloIpi?: string;
            /** Fixed PIS amount. */
            valorPisFixo?: number;
            /** Fixed COFINS amount. */
            valorCofinsFixo?: number;
            /** ANP code. */
            codigoANP?: string;
            /** ANP description. */
            descricaoANP?: string;
            /** LPG percentage. */
            percentualGLP?: number;
            /** Domestic gas percentage. */
            percentualGasNacional?: number;
            /** Imported gas percentage. */
            percentualGasImportado?: number;
            /** Starting amount. */
            valorPartida?: number;
            /** 0 permitted, 1 restricted weapon use. */
            tipoArmamento?: 0 | 1;
            /** Weapon description. */
            descricaoCompletaArmamento?: string;
            /** Additional invoice item information. */
            dadosAdicionais?: string;
            /** Resource reference. */
            grupoProduto?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          };
          /** Product media; Bling fetches supplied URLs. */
          midia?: {
            /** Product video. */
            video?: {
              /** Video URL. */
              url?: string;
            };
            /** Product images. */
            imagens?: {
              /** Image URLs. */
              imagensURL?: Array<{
                /**
                 * Image URL.
                 * @format uri
                 */
                link: string;
              }>;
            };
          };
          /** Resource reference. */
          linhaProduto?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Product composition and stock behavior. */
          estrutura?: {
            /** F physical, V virtual stock. */
            tipoEstoque: "F" | "V";
            /** A product and components, M components, P product. */
            lancamentoEstoque: "A" | "M" | "P";
            /** Components. */
            componentes: Array<{
              /** Resource reference. */
              produto: {
                /**
                 * Resource ID.
                 * @minimum 1
                 */
                id: number;
              };
              /** Component quantity. */
              quantidade: number;
            }>;
          };
          /** Custom field values. */
          camposCustomizados?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            idCampoCustomizado: number;
            /**
             * Resource ID.
             * @minimum 1
             */
            idVinculo?: number;
            /** Value. */
            valor?: string;
            /** Option value. */
            item?: string;
          }>;
          /** Whether the product is dangerous goods under ANAC rules. */
          artigoPerigoso?: boolean;
          /** DUN packaging codes. */
          duns?: Array<{
            /** DUN code. */
            codigo: string;
            /** Packaging quantity. */
            quantidade: number;
          }>;
          /** Variation changes. */
          variacoes?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
            /** Product name. */
            nome?: string;
            /** SKU. */
            codigo?: string;
            /** Sale price. */
            preco?: number;
            /** P product, S service, N special service. */
            tipo?: "P" | "S" | "N";
            /** A active, I inactive. */
            situacao?: "A" | "I";
            /** S simple, E composition. */
            formato?: "S" | "E";
            /** Short description. */
            descricaoCurta?: string;
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            dataValidade?: string;
            /** Unit of measure. */
            unidade?: string;
            /** Net weight in kilograms. */
            pesoLiquido?: number;
            /** Gross weight in kilograms. */
            pesoBruto?: number;
            /** Number of packages. */
            volumes?: number;
            /** Items per box. */
            itensPorCaixa?: number;
            /** Product GTIN. */
            gtin?: string;
            /** Packaging GTIN. */
            gtinEmbalagem?: string;
            /** P own production, T outsourced. */
            tipoProducao?: "P" | "T";
            /** 0 unspecified, 1 new, 2 used. */
            condicao?: 0 | 1 | 2;
            /** Whether shipping is free. */
            freteGratis?: boolean;
            /** Brand. */
            marca?: string;
            /** Additional description. */
            descricaoComplementar?: string;
            /** External product link. */
            linkExterno?: string;
            /** Notes. */
            observacoes?: string;
            /** Discreet packaging description. */
            descricaoEmbalagemDiscreta?: string;
            /** Resource reference. */
            categoria?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Stock settings. */
            estoque?: {
              /** Minimum stock. */
              minimo?: number;
              /** Maximum stock. */
              maximo?: number;
              /** Cross-docking days. */
              crossdocking?: number;
              /** Storage location. */
              localizacao?: string;
            };
            /** When converting to variations: Z clears stock; T transfers parent stock to the first variation. */
            actionEstoque?: "Z" | "T";
            /** Product dimensions. */
            dimensoes?: {
              /** Width. */
              largura?: number;
              /** Height. */
              altura?: number;
              /** Depth. */
              profundidade?: number;
              /** 0 meters, 1 centimeters, 2 millimeters. */
              unidadeMedida?: 0 | 1 | 2;
            };
            /** Product tax settings. */
            tributacao?: {
              /** Origin code. */
              origem?: number;
              /** FCI number. */
              nFCI?: string;
              /** NCM classification. */
              ncm?: string;
              /** CEST classification. */
              cest?: string;
              /** Service list code. */
              codigoListaServicos?: string;
              /** SPED item type. */
              spedTipoItem?: string;
              /** Tax item code. */
              codigoItem?: string;
              /** Tax percentage. */
              percentualTributos?: number;
              /** Retained ST base. */
              valorBaseStRetencao?: number;
              /** Retained ST amount. */
              valorStRetencao?: number;
              /** Substitute ICMS amount. */
              valorICMSSubstituto?: number;
              /** TIPI exception code. */
              codigoExcecaoTipi?: string;
              /** IPI classification. */
              classeEnquadramentoIpi?: string;
              /** Fixed IPI amount. */
              valorIpiFixo?: number;
              /** IPI seal code. */
              codigoSeloIpi?: string;
              /** Fixed PIS amount. */
              valorPisFixo?: number;
              /** Fixed COFINS amount. */
              valorCofinsFixo?: number;
              /** ANP code. */
              codigoANP?: string;
              /** ANP description. */
              descricaoANP?: string;
              /** LPG percentage. */
              percentualGLP?: number;
              /** Domestic gas percentage. */
              percentualGasNacional?: number;
              /** Imported gas percentage. */
              percentualGasImportado?: number;
              /** Starting amount. */
              valorPartida?: number;
              /** 0 permitted, 1 restricted weapon use. */
              tipoArmamento?: 0 | 1;
              /** Weapon description. */
              descricaoCompletaArmamento?: string;
              /** Additional invoice item information. */
              dadosAdicionais?: string;
              /** Resource reference. */
              grupoProduto?: {
                /**
                 * Resource ID.
                 * @minimum 1
                 */
                id: number;
              };
            };
            /** Product media; Bling fetches supplied URLs. */
            midia?: {
              /** Product video. */
              video?: {
                /** Video URL. */
                url?: string;
              };
              /** Product images. */
              imagens?: {
                /** Image URLs. */
                imagensURL?: Array<{
                  /**
                   * Image URL.
                   * @format uri
                   */
                  link: string;
                }>;
              };
            };
            /** Resource reference. */
            linhaProduto?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Product composition and stock behavior. */
            estrutura?: {
              /** F physical, V virtual stock. */
              tipoEstoque: "F" | "V";
              /** A product and components, M components, P product. */
              lancamentoEstoque: "A" | "M" | "P";
              /** Components. */
              componentes: Array<{
                /** Resource reference. */
                produto: {
                  /**
                   * Resource ID.
                   * @minimum 1
                   */
                  id: number;
                };
                /** Component quantity. */
                quantidade: number;
              }>;
            };
            /** Custom field values. */
            camposCustomizados?: Array<{
              /**
               * Resource ID.
               * @minimum 1
               */
              idCampoCustomizado: number;
              /**
               * Resource ID.
               * @minimum 1
               */
              idVinculo?: number;
              /** Value. */
              valor?: string;
              /** Option value. */
              item?: string;
            }>;
            /** Whether the product is dangerous goods under ANAC rules. */
            artigoPerigoso?: boolean;
            /** DUN packaging codes. */
            duns?: Array<{
              /** DUN code. */
              codigo: string;
              /** Packaging quantity. */
              quantidade: number;
            }>;
            /** Variation attributes. */
            variacao?: {
              /** Variation name. */
              nome?: string;
              /** Display order. */
              ordem?: number;
              /** Parent product. */
              produtoPai?: {
                /** Clone parent information. */
                cloneInfo?: boolean;
              };
            };
          }>;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update a batch's code, dates, or sale window. */
    "bling.update_product_batch": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idLote: number;
        /** Batch changes. */
        body: {
          /** Batch code. */
          codigoLote?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataFabricacao?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataValidade?: string;
          /** Days before expiry during which sale is allowed. */
          diasPermitidoVenda?: number;
          /** Aggregation code. */
          codigoAgregacao?: string;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Rename a product category. */
    "bling.update_product_category": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idCategoriaProduto: number;
        /** Product category. */
        body: {
          /** Category description. */
          descricao: string;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update a component and its quantity in a product composition. */
    "bling.update_product_component": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProdutoEstrutura: number;
        /**
         * Resource ID.
         * @minimum 1
         */
        idComponente: number;
        /** Product component. */
        body: {
          /** Resource reference. */
          produto: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Component quantity. */
          quantidade: number;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update a product group. */
    "bling.update_product_group": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idGrupoProduto: number;
        /** Product group. */
        body: {
          /** Group name. */
          nome: string;
          /** Parent product group. */
          grupoProdutoPai?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** Parent group name. */
            nome?: string;
          };
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update supplied supplier pricing or warranty fields without changing the linked product or supplier. */
    "bling.update_product_supplier": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProdutoFornecedor: number;
        /** Supplier fields to change. */
        body: {
          /** Supplier product description. */
          descricao?: string;
          /** Supplier SKU. */
          codigo?: string;
          /** Cost price including allocated freight and taxes. */
          precoCusto?: number;
          /** Purchase price. */
          precoCompra?: number;
          /** Set as default supplier. False does not unset an existing default. */
          padrao?: boolean;
          /** Warranty in months. */
          garantia?: number;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Save a production order, including its status. */
    "bling.update_production_order": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idOrdemProducao: number;
        /** Production order. */
        body: {
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataPrevisaoInicio?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataPrevisaoFinal?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataInicio?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataFim?: string;
          /** Order number. */
          numero: number;
          /** Responsible person. */
          responsavel?: string;
          /** Origin and destination warehouses. */
          deposito: {
            /**
             * Resource ID.
             * @minimum 1
             */
            idDestino?: number;
            /**
             * Resource ID.
             * @minimum 1
             */
            idOrigem?: number;
          };
          /** Production status. */
          situacao: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Products to manufacture. */
          itens?: Array<{
            /** Resource reference. */
            produto?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Quantity. */
            quantidade?: number;
          }>;
          /** Notes. */
          observacoes?: string;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Save a purchase order, including status changes that may cancel it. */
    "bling.update_purchase_order": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPedidoCompra: number;
        /** Purchase order. */
        body: {
          /** Order number. */
          numero?: number;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          data?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataPrevista?: string;
          /** Resource reference. */
          fornecedor: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Purchase status; ignored on creation. */
          situacao?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
            /** 0 open, 1 fulfilled, 2 cancelled, 3 in progress. */
            valor?: 0 | 1 | 2 | 3;
          };
          /** Purchase order code. */
          ordemCompra?: string;
          /** Notes. */
          observacoes?: string;
          /** Internal notes. */
          observacoesInternas?: string;
          /** Discount. */
          desconto?: {
            /** Discount amount. */
            valor: number;
            /** REAL currency amount, PERCENTUAL percentage. */
            unidade?: "REAL" | "PERCENTUAL";
          };
          /** Resource reference. */
          categoria?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Order taxes. */
          tributacao?: {
            /** Total ICMS. */
            totalICMS?: number;
          };
          /** Purchase shipping. */
          transporte?: {
            /** Freight amount. */
            frete?: number;
            /** Carrier. */
            transportador?: string;
            /** 0 sender, 1 recipient, 2 third party, 3 own sender transport, 4 own recipient transport, 9 no transport. */
            fretePorConta?: 0 | 1 | 2 | 3 | 4 | 9;
            /** Gross weight. */
            pesoBruto?: number;
            /** Package count. */
            volumes?: number;
          };
          /**
           * Purchase items.
           * @minItems 1
           */
          itens: Array<{
            /** Description. */
            descricao: string;
            /** Supplier SKU. */
            codigoFornecedor?: string;
            /** Unit. */
            unidade?: string;
            /** Unit price. */
            valor: number;
            /** Quantity. */
            quantidade?: number;
            /** IPI rate. */
            aliquotaIPI?: number;
            /** Detailed description. */
            descricaoDetalhada?: string;
            /** Linked invoice. */
            notaFiscal?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id?: number;
              /** Linked quantity. */
              quantidade?: number;
            };
            /** Resource reference. */
            produto?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          }>;
          /** Purchase installments. */
          parcelas?: Array<{
            /** Amount. */
            valor: number;
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            dataVencimento: string;
            /** Notes. */
            observacao?: string;
            /** Resource reference. */
            formaPagamento?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          }>;
        };
      };
      output: {
        /** Created resource and any upstream warnings. */
        data?: {
          /**
           * Resource ID.
           * @minimum 1
           */
          id?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Save a commercial proposal, including its status. */
    "bling.update_quote": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPropostaComercial: number;
        /** Commercial proposal. */
        body: {
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          data?: string;
          /** Proposal status. */
          situacao?: string;
          /** Proposal number. */
          numero?: number;
          /** Resource reference. */
          contato?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Store and business unit. */
          loja?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** Resource reference. */
            unidadeNegocio?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          };
          /** Discount. */
          desconto?: number;
          /** Other expenses. */
          outrasDespesas?: number;
          /** Warranty. */
          garantia?: number;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataProximoContato?: string;
          /** Notes. */
          observacoes?: string;
          /** Internal notes. */
          observacaoInterna?: string;
          /** Other items total. */
          totalOutrosItens?: number;
          /** Attention to. */
          aosCuidadosDe?: string;
          /** Introduction. */
          introducao?: string;
          /** Delivery terms. */
          prazoEntrega?: string;
          /** Resource reference. */
          vendedor?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Proposal items. */
          itens: Array<{
            /** Product. */
            produto?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id?: number;
              /** Description. */
              descricao?: string;
            };
            /** SKU. */
            codigo?: string;
            /** Unit. */
            unidade?: string;
            /** Quantity. */
            quantidade?: number;
            /** Discount. */
            desconto?: number;
            /** Unit price. */
            valor?: number;
            /** Detailed description. */
            descricaoDetalhada?: string;
          }>;
          /** Proposal installments. */
          parcelas: Array<{
            /** Days until payment. */
            numeroDias?: number;
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            dataVencimento?: string;
            /** Amount. */
            valor?: number;
            /** Notes. */
            observacoes?: string;
            /** Resource reference. */
            formaPagamento?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          }>;
          /** Proposal shipping. */
          transporte?: {
            /** 0 sender, 1 recipient, 2 third party, 3 own sender transport, 4 own recipient transport, 9 no transport. */
            freteModalidade?: 0 | 1 | 2 | 3 | 4 | 9;
            /** Freight amount. */
            frete?: number;
            /** Package count. */
            quantidadeVolumes?: number;
            /** Delivery days. */
            prazoEntrega?: number;
            /** Gross weight. */
            pesoBruto?: number;
            /** Carrier. */
            contato?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id?: number;
              /** Name. */
              nome?: string;
            };
          };
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Save a receivable’s due date, amount, contact, and financial details. */
    "bling.update_receivable": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idContaReceber: number;
        /** Receivable details. */
        body: {
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          vencimento: string;
          /** Account amount. */
          valor: number;
          /** Resource reference. */
          contato: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          formaPagamento?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataEmissao?: string;
          /** Internal document number. */
          numeroDocumento?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          competencia?: string;
          /** Account description. */
          historico?: string;
          /** Resource reference. */
          portador?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          categoria?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          vendedor?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update supplied sales order fields and preserve omitted fields. Use set_sales_order_status to change its status. */
    "bling.update_sales_order": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idPedidoVenda: number;
        /** Sales order changes. Omitted fields remain unchanged; existing item or installment IDs update entries, omitted IDs add entries. */
        body: {
          /** Order number. */
          numero?: number;
          /** Store order number. */
          numeroLoja?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          data?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataSaida?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataPrevista?: string;
          /** Customer. */
          contato?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** F individual, J company, E foreign. */
            tipoPessoa?: "F" | "J" | "E";
            /** CPF or CNPJ. */
            numeroDocumento?: string;
          };
          /** Store and business unit. */
          loja?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** Resource reference. */
            unidadeNegocio?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          };
          /** Customer purchase order number. */
          numeroPedidoCompra?: string;
          /** Other expenses. */
          outrasDespesas?: number;
          /** Notes. */
          observacoes?: string;
          /** Internal notes. */
          observacoesInternas?: string;
          /** Discount. */
          desconto?: {
            /** Discount amount. */
            valor: number;
            /** REAL currency amount, PERCENTUAL percentage. */
            unidade?: "REAL" | "PERCENTUAL";
          };
          /** Resource reference. */
          categoria?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Order taxes. */
          tributacao?: {
            /** Total ICMS. */
            totalICMS?: number;
            /** Total IPI. */
            totalIPI?: number;
          };
          /** Shipping details. */
          transporte?: {
            /** 0 sender, 1 recipient, 2 third party, 3 own sender transport, 4 own recipient transport, 9 no transport. */
            fretePorConta?: 0 | 1 | 2 | 3 | 4 | 9;
            /** Freight amount. */
            frete?: number;
            /** Number of packages. */
            quantidadeVolumes?: number;
            /** Gross weight. */
            pesoBruto?: number;
            /** Delivery time in days. */
            prazoEntrega?: number;
            /** Carrier contact. */
            contato?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id?: number;
              /** Carrier name. */
              nome?: string;
            };
            /** Shipping label address. */
            etiqueta?: {
              /** Street address. */
              endereco?: string;
              /** Postal code. */
              cep?: string;
              /** District. */
              bairro?: string;
              /** City. */
              municipio?: string;
              /** State abbreviation; EX for foreign addresses. */
              uf?: string;
              /** Street number. */
              numero?: string;
              /** Address complement. */
              complemento?: string;
              /** Recipient name. */
              nome?: string;
              /** Country name for foreign addresses. */
              nomePais?: string;
            };
            /** Shipping packages. */
            volumes?: Array<{
              /**
               * Resource ID.
               * @minimum 1
               */
              id?: number;
              /** Shipping service. */
              servico: string;
              /** Tracking code. */
              codigoRastreamento?: string;
            }>;
          };
          /** Resource reference. */
          vendedor?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Marketplace intermediary. */
          intermediador?: {
            /** Intermediary CNPJ. */
            cnpj?: string;
            /** Marketplace username. */
            nomeUsuario?: string;
          };
          /** Marketplace fees. */
          taxas?: {
            /** Commission rate. */
            taxaComissao?: number;
            /** Freight cost. */
            custoFrete?: number;
            /** Fee calculation base. */
            valorBase?: number;
          };
          /** Item changes. */
          itens?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
            /** Item SKU. */
            codigo?: string;
            /** Unit of measure. */
            unidade?: string;
            /** Quantity. */
            quantidade?: number;
            /** Discount percentage. */
            desconto?: number;
            /** Unit price. */
            valor?: number;
            /** IPI tax rate. */
            aliquotaIPI?: number;
            /** Item description. */
            descricao?: string;
            /** Detailed description. */
            descricaoDetalhada?: string;
            /** Resource reference. */
            produto?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
            /** Sales commission. */
            comissao?: {
              /** Commission base. */
              base?: number;
              /** Commission rate. */
              aliquota?: number;
              /** Commission amount. */
              valor?: number;
            };
            /** Resource reference. */
            naturezaOperacao?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          }>;
          /** Installment changes. */
          parcelas?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            id?: number;
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            dataVencimento?: string;
            /** Installment amount. */
            valor?: number;
            /** Notes. */
            observacoes?: string;
            /** Payment authorization code or NSU. */
            caut?: string;
            /** Resource reference. */
            formaPagamento?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          }>;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update NFS-e issuance, numbering, tax, email, and municipal portal settings. */
    "bling.update_service_invoice_settings": {
      input: {
        /** Service invoice configuration. */
        body: {
          /** Basic settings. */
          basicas?: {
            /** Default issuer. */
            emissorPadrao?: number;
            /** Operation nature. */
            naturezaOperacao?: string;
          };
          /** ISS settings. */
          ISS?: {
            /** Zero ISS. */
            zerar?: boolean;
            /** Withhold ISS. */
            reter?: boolean;
            /** Deduct ISS. */
            descontar?: boolean;
            /** ISS tax rules. */
            tributos?: Array<{
              /**
               * Resource ID.
               * @minimum 1
               */
              id?: number;
              /** ISS rate. */
              percentualISS?: number;
              /** CNAE code. */
              CNAE: string;
              /** Service description. */
              descricaoServico: string;
              /** Default rule. */
              padrao?: boolean;
              /** Tax reform operation indicator. */
              indicadorOperacao?: string;
              /** Service tax codes. */
              codigo: {
                /** Service list code. */
                listaServico: string;
                /** Tax code. */
                tributacao?: string;
              };
            }>;
          };
          /** Numbering control. */
          controle?: {
            /** RPS numbering. */
            numeracaoRPS?: {
              /** Issuer CNPJ. */
              cnpjEmitente?: string;
              /**
               * Resource ID.
               * @minimum 1
               */
              id?: number;
              /** RPS number. */
              numero?: number;
              /** RPS series. */
              serie?: number;
            };
          };
          /** Withholding taxes. */
          impostos?: {
            /** Block withholding for individuals. */
            bloquearRetencaoPessoaFisica?: boolean;
            /** Income tax. */
            IR?: {
              /** Rate. */
              percentual?: number;
              /** Alternative minimum deduction amount. */
              valorMinimoAlternativoDescontol?: number;
              /** Use alternative deduction minimum. */
              descontar?: boolean;
              /** Income tax messages. */
              texto?: {
                /** Default message. */
                padrao?: string;
                /** Exempt message. */
                isento?: string;
              };
            };
            /** Other taxes. */
            outros?: {
              /** CSLL/PIS/COFINS withholding. */
              CSLLPISCOFINSDTO?: {
                /** Legacy calculation setting. */
                calcular?: boolean;
                /** Withhold combined taxes. */
                reter?: boolean;
              };
              /** INSS withholding. */
              INSS?: {
                /** Withhold INSS. */
                reter?: boolean;
              };
              /** Approximate taxes. */
              aproximados?: {
                /** Use IBPT rates. */
                utilizarAliqIBPT?: boolean;
                /** Approximate tax rate. */
                percentualAliq?: number;
              };
            };
          };
          /** Invoice email settings. */
          envioEmail?: {
            /** Send boleto with RPS. */
            enviarBoletoRPS?: boolean;
            /** Sender. */
            remetente?: string;
            /** Subject. */
            assunto?: string;
            /** Message. */
            mensagem?: string;
            /** Email defaults. */
            padrao?: {
              /** Copy recipients. */
              copia?: string;
              /** Reply-to address. */
              resposta?: string;
            };
          };
          /** Additional service invoice settings. */
          adicionais?: {
            /** CFPS code. */
            CFPS?: string;
            /** CFOP code. */
            CFOP?: string;
            /** Electronic invoice authorization. */
            AEDF?: string;
            /** Next batch number. */
            proximoNumeroLote?: number;
            /** Printed note. */
            observacaoImpressaNota?: string;
            /** Additional service description. */
            descricaoComplementar?: string;
            /** T all, R RPS and NFS-e, N NFS-e only. */
            tipoEmissao?: "T" | "R" | "N";
            /** Use RPS as the financial document number. */
            campoNumeroDocContas?: boolean;
            /** Tax incentive beneficiary. */
            incentivadorFiscal?: boolean;
            /** Allow users to change status. */
            alterarSituacao?: boolean;
            /** Include installment information in service descriptions. */
            incluirParcelas?: boolean;
            /** Use sale installment due dates. */
            considerarDataParcela?: boolean;
            /** Use service order installment due dates. */
            considerarDataOrdemServico?: boolean;
            /** Municipal portal credentials. */
            cadastroPrefeitura?: {
              /** Municipal portal login. */
              login?: string;
              /** Municipal portal password. */
              senha?: string;
            };
          };
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update service order details. */
    "bling.update_service_order": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idOrdemServico: number;
        /** Service order. */
        body: {
          /** Order number. */
          numero?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          data?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataPrevista?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataConclusao?: string;
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataSaida?: string;
          /** Start time. */
          horaInicio?: string;
          /** End time. */
          horaFim?: string;
          /** Equipment. */
          equipamento?: string;
          /** Equipment serial number. */
          numeroSerieEquipamento?: string;
          /** Problem description. */
          descricaoProblema?: string;
          /** Notes. */
          observacoes?: string;
          /** Service notes. */
          observacoesServico?: string;
          /** Internal notes. */
          observacoesInternas?: string;
          /** Warranty. */
          garantia?: string;
          /** Warranty days. */
          diasGarantia?: number;
          /** Discount. */
          desconto?: {
            /** Discount amount. */
            valor: number;
            /** REAL currency amount, PERCENTUAL percentage. */
            unidade?: "REAL" | "PERCENTUAL";
          };
          /** Freight amount. */
          valorFrete?: number;
          /** Parts total. */
          totalPecas?: number;
          /** Services total. */
          totalServicos?: number;
          /** Order total. */
          total?: number;
          /** Whether to prepare a quote. */
          orcar?: boolean;
          /** Whether a quote has been prepared. */
          orcado?: boolean;
          /** Technician name. */
          tecnico?: string;
          /** Technician IDs. */
          tecnicos?: Array<number>;
          /** Store and business unit. */
          loja?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
            /** Resource reference. */
            unidadeNegocio?: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          };
          /** Customer. */
          contato: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          vendedor?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          categoria?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Services. */
          servicos?: Array<{
            /** Product reference. */
            produto: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
              /** Product name. */
              nome?: string;
              /** SKU. */
              codigo?: string;
            };
            /** Service hours. */
            horas?: number;
            /** Unit price. */
            valorUnitario?: number;
            /** Total price. */
            valorTotal?: number;
            /** List price. */
            precoLista?: number;
            /** Discount percentage. */
            desconto?: number;
            /** Include in quote. */
            orcar?: boolean;
            /** Whether service is complete. */
            concluido?: boolean;
          }>;
          /** Parts. */
          pecas?: Array<{
            /** Product reference. */
            produto: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
              /** Product name. */
              nome?: string;
              /** SKU. */
              codigo?: string;
            };
            /** Quantity. */
            quantidade: number;
            /** Unit. */
            unidade?: string;
            /** Unit price. */
            valorUnitario?: number;
            /** List price. */
            precoLista?: number;
            /** Discount percentage. */
            desconto?: number;
          }>;
          /** Installments. */
          parcelas?: Array<{
            /**
             * Date in YYYY-MM-DD format.
             * @format date
             */
            dataVencimento?: string;
            /** Amount. */
            valor: number;
            /** Notes. */
            observacoes?: string;
            /** Resource reference. */
            formaPagamento: {
              /**
               * Resource ID.
               * @minimum 1
               */
              id: number;
            };
          }>;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Save shipment details, including cancellation through its status. */
    "bling.update_shipment": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idRemessa: number;
        /** Shipment details. */
        body: {
          /** Posting list number. */
          numeroPlp: string;
          /** Shipment status; -1 cancels the shipment. */
          situacao: -4 | -3 | -2 | -1 | 0 | 1 | 2 | 3 | 4 | 5 | 6;
          /** Shipment description. */
          descricao: string;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update shipping parcel dimensions, delivery options, and tracking information. */
    "bling.update_shipping_parcel": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idObjeto: number;
        /** Shipping parcel details. */
        body: {
          /** Tracking information. */
          rastreamento?: {
            /** Tracking code. */
            codigo?: string;
            /** Tracking description. */
            descricao?: string;
            /** 0 posted, 1 in transit, 2 not delivered, 3 delivered, 4 awaiting collection, 5 label purchased, 6 linked, 7 late, 8 not posted, 9 suspended. */
            situacao?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
            /** Origin city and state. */
            origem?: string;
            /** Destination city and state. */
            destino?: string;
            /** Local date and time in YYYY-MM-DD HH:mm:ss format. */
            ultimaAlteracao?: string;
            /** Tracking URL. */
            url?: string;
          };
          /** Parcel dimensions. */
          dimensoes?: {
            /** Weight. */
            peso?: number;
            /** Height. */
            altura?: number;
            /** Width. */
            largura?: number;
            /** Length. */
            comprimento?: number;
            /** Diameter. */
            diametro?: number;
          };
          /** Resource reference. */
          embalagem: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /**
           * Date in YYYY-MM-DD format.
           * @format date
           */
          dataSaida: string;
          /** Expected delivery days. */
          prazoEntregaPrevisto: number;
          /** Expected freight amount. */
          fretePrevisto: number;
          /** Declared value. */
          valorDeclarado: number;
          /** Require delivery receipt. */
          avisoRecebimento: boolean;
          /** Deliver only to the named recipient. */
          maoPropria: boolean;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update or deactivate a shipping service. */
    "bling.update_shipping_service": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idLogisticaServico: number;
        /** Shipping service. */
        body: {
          /** Shipping service description. */
          descricao: string;
          /** Service code. */
          codigo: string;
          /** Service aliases. */
          aliases: Array<string>;
          /** Whether the service is active. */
          ativo?: boolean;
          /** Freight amount per order item. */
          freteItem: number;
          /** Estimated delivery in business days. */
          estimativaEntrega: number;
          /** Service code ID. */
          idCodigoServico?: string;
          /** Resource reference. */
          transportador?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update a business status definition. */
    "bling.update_status": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idSituacao: number;
        /** Business status definition. */
        body: {
          /**
           * Resource ID.
           * @minimum 1
           */
          idModuloSistema: number;
          /** Status name. */
          nome: string;
          /**
           * Resource ID.
           * @minimum 1
           */
          idHerdado?: number;
          /** Hex color. */
          cor?: string;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update or deactivate a status transition. */
    "bling.update_status_transition": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idTransicao: number;
        /** Business status transition. */
        body: {
          /** Whether the transition is active. */
          ativo?: boolean;
          /** Action IDs executed during the transition. */
          acoes?: Array<number>;
          /** Resource reference. */
          modulo?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          situacaoOrigem: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          situacaoDestino: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update a stock movement's price, cost, or notes. */
    "bling.update_stock_movement": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idEstoque: number;
        /** Stock movement changes. */
        body: {
          /** Unit purchase or sale price. */
          preco?: number;
          /** Unit cost. */
          precoCusto?: number;
          /** Notes. */
          observacoes?: string;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update a store category link. */
    "bling.update_store_category": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idCategoriaLoja: number;
        /** Store category link. */
        body: {
          /** Resource reference. */
          loja: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Description. */
          descricao: string;
          /** Store category code. */
          codigo: string;
          /** Resource reference. */
          categoriaProduto: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update a store product listing and its prices. */
    "bling.update_store_product": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idProdutoLoja: number;
        /** Product listing in a store. */
        body: {
          /** Store SKU. */
          codigo: string;
          /** Price. */
          preco?: number;
          /** Promotional price. */
          precoPromocional?: number;
          /** Resource reference. */
          produto: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          loja: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          fornecedorLoja?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Resource reference. */
          marcaLoja?: {
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          };
          /** Product category references. */
          categoriasProdutos?: Array<{
            /**
             * Resource ID.
             * @minimum 1
             */
            id: number;
          }>;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
    /** Update warehouse settings, including activation or deactivation. */
    "bling.update_warehouse": {
      input: {
        /**
         * Resource ID.
         * @minimum 1
         */
        idDeposito: number;
        /** Warehouse settings. */
        body: {
          /** Warehouse description. */
          descricao: string;
          /** 0 inactive, 1 active. */
          situacao: 0 | 1;
          /** Whether this is the default warehouse. */
          padrao: boolean;
          /** Exclude this warehouse from available stock. */
          desconsiderarSaldo: boolean;
        };
      };
      output: {
        /** Whether the HTTP operation succeeded. */
        success: boolean;
        /** Upstream result and warnings, when returned. */
        data?: unknown;
        [key: string]: unknown;
      };
    };
  }
}
