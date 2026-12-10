import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Create an Omie customer or supplier. Use tags such as Cliente or Fornecedor to classify the record. */
    "omie.create_customer": {
      input: {
        /**
         * Omie customer or supplier ID.
         * @minimum 1
         */
        codigo_cliente_omie?: number;
        /**
         * Customer integration code from your system.
         * @minLength 1
         * @maxLength 60
         */
        codigo_cliente_integracao: string;
        /**
         * Legal name of the customer or supplier.
         * @maxLength 60
         */
        razao_social: string;
        /**
         * Trading name.
         * @maxLength 100
         */
        nome_fantasia?: string;
        /**
         * Brazilian CNPJ or CPF, with or without punctuation.
         * @maxLength 20
         */
        cnpj_cpf?: string;
        /**
         * Contact email addresses.
         * @maxLength 500
         */
        email?: string;
        /**
         * Contact person's name.
         * @maxLength 100
         */
        contato?: string;
        /**
         * Primary phone area code.
         * @maxLength 5
         */
        telefone1_ddd?: string;
        /**
         * Primary phone number.
         * @maxLength 15
         */
        telefone1_numero?: string;
        /**
         * Street address.
         * @maxLength 60
         */
        endereco?: string;
        /**
         * Street number.
         * @maxLength 60
         */
        endereco_numero?: string;
        /**
         * Additional address information.
         * @maxLength 60
         */
        complemento?: string;
        /**
         * Neighborhood.
         * @maxLength 60
         */
        bairro?: string;
        /**
         * IBGE city code or city name; include the state for a city name.
         * @maxLength 40
         */
        cidade?: string;
        /**
         * Brazilian state abbreviation, or EX for a foreign customer.
         * @maxLength 2
         */
        estado?: string;
        /**
         * Postal code.
         * @maxLength 10
         */
        cep?: string;
        /** Country code; required by Omie for foreign customers (estado EX). */
        codigo_pais?: string;
        /** Customer or supplier tags, for example Cliente or Fornecedor. */
        tags?: Array<{
          /**
           * Tag name.
           * @minLength 1
           */
          tag: string;
        }>;
        /** Internal notes. */
        observacao?: string;
        /** Billing recommendations using official Omie fields, including codigo_vendedor, numero_parcelas and gerar_boletos. */
        recomendacoes?: Record<string, unknown>;
        /** Delivery address using official Omie ent-prefixed fields. */
        enderecoEntrega?: Record<string, unknown>;
        /** Bank details using official Omie fields. */
        dadosBancarios?: Record<string, unknown>;
        /** Custom customer characteristics. */
        caracteristicas?: Array<{
          /**
           * Characteristic name.
           * @minLength 1
           */
          campo: string;
          /** Characteristic value. */
          conteudo?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
      output: {
        /**
         * Omie customer or supplier ID.
         * @minimum 1
         */
        codigo_cliente_omie?: number;
        /**
         * Customer integration code from your system.
         * @minLength 1
         * @maxLength 60
         */
        codigo_cliente_integracao?: string;
        /** Operation status code; 0 indicates success. */
        codigo_status?: string;
        /** Operation status message. */
        descricao_status?: string;
        [key: string]: unknown;
      };
    };
    /** Create an Omie product with a stable external integration code and SKU. */
    "omie.create_product": {
      input: {
        /**
         * Omie product ID.
         * @minimum 1
         */
        codigo_produto?: number;
        /**
         * Product integration code from your system.
         * @minLength 1
         * @maxLength 60
         */
        codigo_produto_integracao: string;
        /**
         * Product SKU displayed in Omie.
         * @minLength 1
         * @maxLength 60
         */
        codigo: string;
        /**
         * Product description.
         * @maxLength 120
         */
        descricao: string;
        /**
         * Registered unit code, for example UN, KG or CX.
         * @maxLength 6
         */
        unidade: string;
        /**
         * Mercosur commodity classification code.
         * @maxLength 13
         */
        ncm: string;
        /**
         * EAN/GTIN barcode.
         * @maxLength 14
         */
        ean?: string;
        /** Unit price. */
        valor_unitario?: number;
        /** Product family ID. */
        codigo_familia?: number;
        /** SPED item type, for example 00 for resale goods. */
        tipoItem?: string;
        /** Net weight in kilograms. */
        peso_liq?: number;
        /** Gross weight in kilograms. */
        peso_bruto?: number;
        /** Detailed product description. */
        descr_detalhada?: string;
        /** Internal product notes. */
        obs_internas?: string;
        /** Whether the product is blocked. On update, send S explicitly to keep it blocked; Omie may otherwise unblock it. */
        bloqueado?: "S" | "N";
        /** Fiscal recommendations using official Omie fields. */
        recomendacoes_fiscais?: Record<string, unknown>;
        /** IBPT tax information using official Omie fields. */
        dadosIbpt?: Record<string, unknown>;
        [key: string]: unknown;
      };
      output: {
        /**
         * Omie product ID.
         * @minimum 1
         */
        codigo_produto?: number;
        /**
         * Product integration code from your system.
         * @minLength 1
         * @maxLength 60
         */
        codigo_produto_integracao?: string;
        /**
         * Product SKU displayed in Omie.
         * @minLength 1
         * @maxLength 60
         */
        codigo?: string;
        /** Operation status code; 0 indicates success. */
        codigo_status?: string;
        /** Operation status message. */
        descricao_status?: string;
        [key: string]: unknown;
      };
    };
    /** Delete an Omie customer or supplier identified by ID or integration code. */
    "omie.delete_customer": {
      input: Record<string, unknown>;
      output: {
        /**
         * Omie customer or supplier ID.
         * @minimum 1
         */
        codigo_cliente_omie?: number;
        /**
         * Customer integration code from your system.
         * @minLength 1
         * @maxLength 60
         */
        codigo_cliente_integracao?: string;
        /** Operation status code; 0 indicates success. */
        codigo_status?: string;
        /** Operation status message. */
        descricao_status?: string;
        [key: string]: unknown;
      };
    };
    /** Delete an Omie product by ID, integration code or SKU. */
    "omie.delete_product": {
      input: Record<string, unknown>;
      output: {
        /**
         * Omie product ID.
         * @minimum 1
         */
        codigo_produto?: number;
        /**
         * Product integration code from your system.
         * @minLength 1
         * @maxLength 60
         */
        codigo_produto_integracao?: string;
        /**
         * Product SKU displayed in Omie.
         * @minLength 1
         * @maxLength 60
         */
        codigo?: string;
        /** Operation status code; 0 indicates success. */
        codigo_status?: string;
        /** Operation status message. */
        descricao_status?: string;
        [key: string]: unknown;
      };
    };
    /** Get an Omie customer or supplier by ID or integration code. */
    "omie.get_customer": {
      input: Record<string, unknown>;
      output: {
        /**
         * Omie customer or supplier ID.
         * @minimum 1
         */
        codigo_cliente_omie?: number;
        /**
         * Customer integration code from your system.
         * @minLength 1
         * @maxLength 60
         */
        codigo_cliente_integracao?: string;
        /**
         * Legal name of the customer or supplier.
         * @maxLength 60
         */
        razao_social?: string;
        /**
         * Trading name.
         * @maxLength 100
         */
        nome_fantasia?: string;
        /**
         * Brazilian CNPJ or CPF, with or without punctuation.
         * @maxLength 20
         */
        cnpj_cpf?: string;
        /**
         * Contact email addresses.
         * @maxLength 500
         */
        email?: string;
        /**
         * Contact person's name.
         * @maxLength 100
         */
        contato?: string;
        /**
         * Primary phone area code.
         * @maxLength 5
         */
        telefone1_ddd?: string;
        /**
         * Primary phone number.
         * @maxLength 15
         */
        telefone1_numero?: string;
        /**
         * Street address.
         * @maxLength 60
         */
        endereco?: string;
        /**
         * Street number.
         * @maxLength 60
         */
        endereco_numero?: string;
        /**
         * Additional address information.
         * @maxLength 60
         */
        complemento?: string;
        /**
         * Neighborhood.
         * @maxLength 60
         */
        bairro?: string;
        /**
         * IBGE city code or city name; include the state for a city name.
         * @maxLength 40
         */
        cidade?: string;
        /**
         * Brazilian state abbreviation, or EX for a foreign customer.
         * @maxLength 2
         */
        estado?: string;
        /**
         * Postal code.
         * @maxLength 10
         */
        cep?: string;
        /** Country code; required by Omie for foreign customers (estado EX). */
        codigo_pais?: string;
        /** Customer or supplier tags, for example Cliente or Fornecedor. */
        tags?: Array<{
          /**
           * Tag name.
           * @minLength 1
           */
          tag: string;
        }>;
        /** Internal notes. */
        observacao?: string;
        /** Billing recommendations using official Omie fields, including codigo_vendedor, numero_parcelas and gerar_boletos. */
        recomendacoes?: Record<string, unknown>;
        /** Delivery address using official Omie ent-prefixed fields. */
        enderecoEntrega?: Record<string, unknown>;
        /** Bank details using official Omie fields. */
        dadosBancarios?: Record<string, unknown>;
        /** Custom customer characteristics. */
        caracteristicas?: Array<{
          /**
           * Characteristic name.
           * @minLength 1
           */
          campo: string;
          /** Characteristic value. */
          conteudo?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Get an Omie product by ID, integration code or SKU. Use the inventory API through proxy for stock balances. */
    "omie.get_product": {
      input: Record<string, unknown>;
      output: {
        /**
         * Omie product ID.
         * @minimum 1
         */
        codigo_produto?: number;
        /**
         * Product integration code from your system.
         * @minLength 1
         * @maxLength 60
         */
        codigo_produto_integracao?: string;
        /**
         * Product SKU displayed in Omie.
         * @minLength 1
         * @maxLength 60
         */
        codigo?: string;
        /**
         * Product description.
         * @maxLength 120
         */
        descricao?: string;
        /**
         * Registered unit code, for example UN, KG or CX.
         * @maxLength 6
         */
        unidade?: string;
        /**
         * Mercosur commodity classification code.
         * @maxLength 13
         */
        ncm?: string;
        /**
         * EAN/GTIN barcode.
         * @maxLength 14
         */
        ean?: string;
        /** Unit price. */
        valor_unitario?: number;
        /** Product family ID. */
        codigo_familia?: number;
        /** SPED item type, for example 00 for resale goods. */
        tipoItem?: string;
        /** Net weight in kilograms. */
        peso_liq?: number;
        /** Gross weight in kilograms. */
        peso_bruto?: number;
        /** Detailed product description. */
        descr_detalhada?: string;
        /** Internal product notes. */
        obs_internas?: string;
        /** Whether the product is blocked. On update, send S explicitly to keep it blocked; Omie may otherwise unblock it. */
        bloqueado?: "S" | "N";
        /** Fiscal recommendations using official Omie fields. */
        recomendacoes_fiscais?: Record<string, unknown>;
        /** IBPT tax information using official Omie fields. */
        dadosIbpt?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** List and search Omie customers and suppliers by name, tax ID, tags or modification date, with explicit pagination. */
    "omie.list_customers": {
      input: {
        /**
         * Page number, starting at 1. Defaults to 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page. Defaults to 50; maximum 100.
         * @minimum 1
         * @maximum 100
         * @default 50
         */
        registros_por_pagina?: number;
        /** Only records created through the API. Defaults to N. */
        apenas_importado_api?: "S" | "N";
        /** Return records in descending ID order. */
        ordem_decrescente?: "S" | "N";
        /** Start date in DD/MM/YYYY format. */
        filtrar_por_data_de?: string;
        /** End date in DD/MM/YYYY format. */
        filtrar_por_data_ate?: string;
        /** Start time in HH:mm:ss format; used with the date filters. */
        filtrar_por_hora_de?: string;
        /** End time in HH:mm:ss format; used with the date filters. */
        filtrar_por_hora_ate?: string;
        /** Apply the date range to creation dates only. */
        filtrar_apenas_inclusao?: "S" | "N";
        /** Apply the date range to modification dates only. */
        filtrar_apenas_alteracao?: "S" | "N";
        /** Include custom characteristics. */
        exibir_caracteristicas?: "S" | "N";
        /** Include notes. */
        exibir_obs?: "S" | "N";
        /** Customer filters are combined with AND. Use tags to distinguish customers and suppliers. */
        clientesFiltro?: {
          /**
           * Omie customer or supplier ID.
           * @minimum 1
           */
          codigo_cliente_omie?: number;
          /**
           * Customer integration code from your system.
           * @minLength 1
           * @maxLength 60
           */
          codigo_cliente_integracao?: string;
          /**
           * Brazilian CNPJ or CPF, with or without punctuation.
           * @maxLength 20
           */
          cnpj_cpf?: string;
          /**
           * Legal name of the customer or supplier.
           * @maxLength 60
           */
          razao_social?: string;
          /**
           * Trading name.
           * @maxLength 100
           */
          nome_fantasia?: string;
          /** Filter inactive (S) or active (N) customers. */
          inativo?: "S" | "N";
          /** Customer or supplier tags, for example Cliente or Fornecedor. */
          tags?: Array<{
            /**
             * Tag name.
             * @minLength 1
             */
            tag: string;
          }>;
          [key: string]: unknown;
        };
        /** Filter by customer IDs or integration codes; use the same key type throughout. */
        clientesPorCodigo?: Array<Record<string, unknown>>;
      };
      output: {
        /** Current page number. */
        pagina?: number;
        /** Total number of pages. */
        total_de_paginas?: number;
        /** Records in this page. */
        registros?: number;
        /** Total matching records. */
        total_de_registros?: number;
        /** Records returned in this page. */
        clientes_cadastro?: Array<{
          /**
           * Omie customer or supplier ID.
           * @minimum 1
           */
          codigo_cliente_omie?: number;
          /**
           * Customer integration code from your system.
           * @minLength 1
           * @maxLength 60
           */
          codigo_cliente_integracao?: string;
          /**
           * Legal name of the customer or supplier.
           * @maxLength 60
           */
          razao_social?: string;
          /**
           * Trading name.
           * @maxLength 100
           */
          nome_fantasia?: string;
          /**
           * Brazilian CNPJ or CPF, with or without punctuation.
           * @maxLength 20
           */
          cnpj_cpf?: string;
          /**
           * Contact email addresses.
           * @maxLength 500
           */
          email?: string;
          /**
           * Contact person's name.
           * @maxLength 100
           */
          contato?: string;
          /**
           * Primary phone area code.
           * @maxLength 5
           */
          telefone1_ddd?: string;
          /**
           * Primary phone number.
           * @maxLength 15
           */
          telefone1_numero?: string;
          /**
           * Street address.
           * @maxLength 60
           */
          endereco?: string;
          /**
           * Street number.
           * @maxLength 60
           */
          endereco_numero?: string;
          /**
           * Additional address information.
           * @maxLength 60
           */
          complemento?: string;
          /**
           * Neighborhood.
           * @maxLength 60
           */
          bairro?: string;
          /**
           * IBGE city code or city name; include the state for a city name.
           * @maxLength 40
           */
          cidade?: string;
          /**
           * Brazilian state abbreviation, or EX for a foreign customer.
           * @maxLength 2
           */
          estado?: string;
          /**
           * Postal code.
           * @maxLength 10
           */
          cep?: string;
          /** Country code; required by Omie for foreign customers (estado EX). */
          codigo_pais?: string;
          /** Customer or supplier tags, for example Cliente or Fornecedor. */
          tags?: Array<{
            /**
             * Tag name.
             * @minLength 1
             */
            tag: string;
          }>;
          /** Internal notes. */
          observacao?: string;
          /** Billing recommendations using official Omie fields, including codigo_vendedor, numero_parcelas and gerar_boletos. */
          recomendacoes?: Record<string, unknown>;
          /** Delivery address using official Omie ent-prefixed fields. */
          enderecoEntrega?: Record<string, unknown>;
          /** Bank details using official Omie fields. */
          dadosBancarios?: Record<string, unknown>;
          /** Custom customer characteristics. */
          caracteristicas?: Array<{
            /**
             * Characteristic name.
             * @minLength 1
             */
            campo: string;
            /** Characteristic value. */
            conteudo?: string;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** List and search the full Omie product catalog by description, SKU, family or modification date, with explicit pagination. */
    "omie.list_products": {
      input: {
        /**
         * Page number, starting at 1. Defaults to 1.
         * @minimum 1
         * @default 1
         */
        pagina?: number;
        /**
         * Records per page. Defaults to 50; maximum 100.
         * @minimum 1
         * @maximum 100
         * @default 50
         */
        registros_por_pagina?: number;
        /** Only records created through the API. Defaults to N. */
        apenas_importado_api?: "S" | "N";
        /** Return records in descending ID order. */
        ordem_decrescente?: "S" | "N";
        /** Start date in DD/MM/YYYY format. */
        filtrar_por_data_de?: string;
        /** End date in DD/MM/YYYY format. */
        filtrar_por_data_ate?: string;
        /** Start time in HH:mm:ss format; used with the date filters. */
        filtrar_por_hora_de?: string;
        /** End time in HH:mm:ss format; used with the date filters. */
        filtrar_por_hora_ate?: string;
        /** Apply the date range to creation dates only. */
        filtrar_apenas_inclusao?: "S" | "N";
        /** Apply the date range to modification dates only. */
        filtrar_apenas_alteracao?: "S" | "N";
        /** Include custom characteristics. */
        exibir_caracteristicas?: "S" | "N";
        /** Include notes. */
        exibir_obs?: "S" | "N";
        /** Only products configured for Omie PDV. Defaults to N to search the full catalog. */
        filtrar_apenas_omiepdv?: "S" | "N";
        /** Product family ID to filter by. */
        filtrar_apenas_familia?: string;
        /** SPED item type to filter by; KT selects kits. */
        filtrar_apenas_tipo?: string;
        /** Description filter: text for exact match, text% for prefix, or %text% for contains. Use at least three characters. */
        filtrar_apenas_descricao?: string;
        /** Only products enabled for marketplaces. */
        filtrar_apenas_marketplace?: "S" | "N";
        /** Only products enabled for point-of-sale sales. */
        filtrar_apenas_pdv?: "S" | "N";
        /** Filter by product identifiers; use the same key type throughout. */
        produtosPorCodigo?: Array<Record<string, unknown>>;
        /** Filter by product characteristics. */
        caracteristicas?: Array<Record<string, unknown>>;
        /** Filter inactive (S) or active (N) products. */
        inativo?: "S" | "N";
        /**
         * Mercosur commodity classification code.
         * @maxLength 13
         */
        ncm?: string;
        /**
         * EAN/GTIN barcode.
         * @maxLength 14
         */
        ean?: string;
        /** Include price tables. */
        exibir_tabelas_preco?: "S" | "N";
        /** Include kit components. */
        exibir_kit?: "S" | "N";
        /** Include product variation information. */
        exibir_info_variacoes?: "S" | "N";
      };
      output: {
        /** Current page number. */
        pagina?: number;
        /** Total number of pages. */
        total_de_paginas?: number;
        /** Records in this page. */
        registros?: number;
        /** Total matching records. */
        total_de_registros?: number;
        /** Records returned in this page. */
        produto_servico_cadastro?: Array<{
          /**
           * Omie product ID.
           * @minimum 1
           */
          codigo_produto?: number;
          /**
           * Product integration code from your system.
           * @minLength 1
           * @maxLength 60
           */
          codigo_produto_integracao?: string;
          /**
           * Product SKU displayed in Omie.
           * @minLength 1
           * @maxLength 60
           */
          codigo?: string;
          /**
           * Product description.
           * @maxLength 120
           */
          descricao?: string;
          /**
           * Registered unit code, for example UN, KG or CX.
           * @maxLength 6
           */
          unidade?: string;
          /**
           * Mercosur commodity classification code.
           * @maxLength 13
           */
          ncm?: string;
          /**
           * EAN/GTIN barcode.
           * @maxLength 14
           */
          ean?: string;
          /** Unit price. */
          valor_unitario?: number;
          /** Product family ID. */
          codigo_familia?: number;
          /** SPED item type, for example 00 for resale goods. */
          tipoItem?: string;
          /** Net weight in kilograms. */
          peso_liq?: number;
          /** Gross weight in kilograms. */
          peso_bruto?: number;
          /** Detailed product description. */
          descr_detalhada?: string;
          /** Internal product notes. */
          obs_internas?: string;
          /** Whether the product is blocked. On update, send S explicitly to keep it blocked; Omie may otherwise unblock it. */
          bloqueado?: "S" | "N";
          /** Fiscal recommendations using official Omie fields. */
          recomendacoes_fiscais?: Record<string, unknown>;
          /** IBPT tax information using official Omie fields. */
          dadosIbpt?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Update an existing Omie customer or supplier. Inactive records must first be reactivated in Omie. Integration code takes precedence when both identifiers are supplied. */
    "omie.update_customer": {
      input: Record<string, unknown>;
      output: {
        /**
         * Omie customer or supplier ID.
         * @minimum 1
         */
        codigo_cliente_omie?: number;
        /**
         * Customer integration code from your system.
         * @minLength 1
         * @maxLength 60
         */
        codigo_cliente_integracao?: string;
        /** Operation status code; 0 indicates success. */
        codigo_status?: string;
        /** Operation status message. */
        descricao_status?: string;
        [key: string]: unknown;
      };
    };
    /** Update an existing Omie product by ID or integration code. Send bloqueado explicitly to preserve a blocked product. This does not update inventory. */
    "omie.update_product": {
      input: Record<string, unknown>;
      output: {
        /**
         * Omie product ID.
         * @minimum 1
         */
        codigo_produto?: number;
        /**
         * Product integration code from your system.
         * @minLength 1
         * @maxLength 60
         */
        codigo_produto_integracao?: string;
        /**
         * Product SKU displayed in Omie.
         * @minLength 1
         * @maxLength 60
         */
        codigo?: string;
        /** Operation status code; 0 indicates success. */
        codigo_status?: string;
        /** Operation status message. */
        descricao_status?: string;
        [key: string]: unknown;
      };
    };
  }
}
