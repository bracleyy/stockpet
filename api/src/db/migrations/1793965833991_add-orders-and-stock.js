/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
  pgm.createTable('purchase_orders', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    supplier_id: {
      type: 'uuid',
      notNull: true,
      references: 'suppliers',
      onDelete: 'restrict',
    },
    status: { type: 'text', notNull: true },
    notes: { type: 'text' },
    created_by: {
      type: 'uuid',
      notNull: true,
      references: 'users',
      onDelete: 'restrict',
    },
    confirmed_at: { type: 'timestamptz' },
    cancelled_at: { type: 'timestamptz' },
    created_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('now()'),
    },
    updated_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('now()'),
    },
  });
  pgm.addConstraint('purchase_orders', 'purchase_orders_status_check', {
    check:
      "status IN ('draft', 'confirmed', 'partially_received', 'received', 'cancelled')",
  });
  pgm.createIndex('purchase_orders', 'supplier_id');
  pgm.createIndex('purchase_orders', 'status');

  pgm.createTable('purchase_order_lines', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    purchase_order_id: {
      type: 'uuid',
      notNull: true,
      references: 'purchase_orders',
      onDelete: 'cascade',
    },
    product_id: {
      type: 'uuid',
      notNull: true,
      references: 'products',
      onDelete: 'restrict',
    },
    product_name: { type: 'text', notNull: true },
    unit_price_cents: { type: 'integer', notNull: true },
    quantity_ordered: { type: 'integer', notNull: true },
    quantity_received: { type: 'integer', notNull: true, default: 0 },
  });
  pgm.addConstraint('purchase_order_lines', 'pol_unit_price_check', {
    check: 'unit_price_cents >= 0',
  });
  pgm.addConstraint('purchase_order_lines', 'pol_quantity_ordered_check', {
    check: 'quantity_ordered > 0',
  });
  pgm.addConstraint('purchase_order_lines', 'pol_quantity_received_check', {
    check: 'quantity_received >= 0',
  });
  pgm.addConstraint('purchase_order_lines', 'pol_received_lte_ordered_check', {
    check: 'quantity_received <= quantity_ordered',
  });
  pgm.createIndex('purchase_order_lines', 'purchase_order_id');
  pgm.createIndex('purchase_order_lines', 'product_id');

  pgm.createTable('sales_orders', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    customer_id: {
      type: 'uuid',
      references: 'customers',
      onDelete: 'restrict',
    },
    status: { type: 'text', notNull: true },
    source: { type: 'text', notNull: true, default: 'pos' },
    shopify_order_id: { type: 'text' },
    created_by: {
      type: 'uuid',
      references: 'users',
      onDelete: 'restrict',
    },
    confirmed_at: { type: 'timestamptz' },
    cancelled_at: { type: 'timestamptz' },
    created_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('now()'),
    },
    updated_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('now()'),
    },
  });
  pgm.addConstraint('sales_orders', 'sales_orders_status_check', {
    check: "status IN ('draft', 'confirmed', 'done', 'cancelled')",
  });
  pgm.addConstraint('sales_orders', 'sales_orders_source_check', {
    check: "source IN ('pos', 'shopify')",
  });
  pgm.createIndex('sales_orders', 'status');
  pgm.createIndex('sales_orders', 'created_at');
  pgm.createIndex('sales_orders', 'shopify_order_id', {
    unique: true,
    where: 'shopify_order_id IS NOT NULL',
  });

  pgm.createTable('sales_order_lines', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    sales_order_id: {
      type: 'uuid',
      notNull: true,
      references: 'sales_orders',
      onDelete: 'cascade',
    },
    product_id: {
      type: 'uuid',
      notNull: true,
      references: 'products',
      onDelete: 'restrict',
    },
    product_name: { type: 'text', notNull: true },
    unit_price_cents: { type: 'integer', notNull: true },
    unit_cost_cents: { type: 'integer', notNull: true },
    quantity: { type: 'integer', notNull: true },
  });
  pgm.addConstraint('sales_order_lines', 'sol_unit_price_check', {
    check: 'unit_price_cents >= 0',
  });
  pgm.addConstraint('sales_order_lines', 'sol_unit_cost_check', {
    check: 'unit_cost_cents >= 0',
  });
  pgm.addConstraint('sales_order_lines', 'sol_quantity_check', {
    check: 'quantity > 0',
  });
  pgm.createIndex('sales_order_lines', 'sales_order_id');
  pgm.createIndex('sales_order_lines', 'product_id');

  pgm.createTable('stock_movements', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    product_id: {
      type: 'uuid',
      notNull: true,
      references: 'products',
      onDelete: 'restrict',
    },
    quantity: { type: 'integer', notNull: true },
    movement_type: { type: 'text', notNull: true },
    reference_type: { type: 'text' },
    reference_id: { type: 'uuid' },
    note: { type: 'text' },
    created_by: {
      type: 'uuid',
      references: 'users',
      onDelete: 'restrict',
    },
    created_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('now()'),
    },
  });
  pgm.addConstraint('stock_movements', 'stock_movements_quantity_check', {
    check: 'quantity <> 0',
  });
  pgm.addConstraint('stock_movements', 'stock_movements_type_check', {
    check:
      "movement_type IN ('purchase_receipt', 'sale', 'sale_cancel', 'adjustment', 'shopify_sale')",
  });
  pgm.addConstraint('stock_movements', 'stock_movements_reference_type_check', {
    check:
      "reference_type IS NULL OR reference_type IN ('purchase_order', 'sales_order', 'adjustment')",
  });
  pgm.createIndex('stock_movements', 'product_id');
  pgm.createIndex('stock_movements', ['product_id', 'created_at']);
  pgm.createIndex('stock_movements', ['reference_type', 'reference_id']);

  // Append-only: refuse UPDATE / DELETE on stock_movements
  pgm.createFunction(
    'refuse_stock_movement_mutation',
    [],
    {
      returns: 'trigger',
      language: 'plpgsql',
      replace: true,
    },
    `
    BEGIN
      RAISE EXCEPTION 'stock_movements is append-only: UPDATE and DELETE are forbidden';
    END;
  `,
  );
  pgm.createTrigger('stock_movements', 'stock_movements_no_update', {
    when: 'BEFORE',
    operation: 'UPDATE',
    level: 'ROW',
    function: 'refuse_stock_movement_mutation',
  });
  pgm.createTrigger('stock_movements', 'stock_movements_no_delete', {
    when: 'BEFORE',
    operation: 'DELETE',
    level: 'ROW',
    function: 'refuse_stock_movement_mutation',
  });

  pgm.createTable('shopify_events', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    event_id: { type: 'text', notNull: true, unique: true },
    topic: { type: 'text', notNull: true },
    payload: { type: 'jsonb', notNull: true },
    processed_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('now()'),
    },
  });

  pgm.createTable('settings', {
    key: { type: 'text', primaryKey: true },
    value: { type: 'text', notNull: true },
    updated_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('now()'),
    },
  });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.dropTable('settings');
  pgm.dropTable('shopify_events');
  pgm.dropTrigger('stock_movements', 'stock_movements_no_delete');
  pgm.dropTrigger('stock_movements', 'stock_movements_no_update');
  pgm.dropFunction('refuse_stock_movement_mutation', []);
  pgm.dropTable('stock_movements');
  pgm.dropTable('sales_order_lines');
  pgm.dropTable('sales_orders');
  pgm.dropTable('purchase_order_lines');
  pgm.dropTable('purchase_orders');
};
