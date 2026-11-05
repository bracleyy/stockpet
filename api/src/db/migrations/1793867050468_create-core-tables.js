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
    pgm.createExtension('pgcrypto', { ifNotExists: true });
    pgm.createTable('categories', {
        id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        name: { type: 'text', notNull: true, unique: true },
        is_active: { type: 'boolean', notNull: true, default: true },
        created_at: { type: 'timestamptz', notNull: true, default: pgm.func('now()') },
    });
    pgm.createTable('users', {
        id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        email: { type: 'text', notNull: true, unique: true },
        password_hash: { type: 'text', notNull: true },
        full_name: { type: 'text', notNull: true },
        role: { type: 'text', notNull: true },
        is_active: { type: 'boolean', notNull: true, default: true },
        created_at: { type: 'timestamptz', notNull: true, default: pgm.func('now()') },
        updated_at: { type: 'timestamptz', notNull: true, default: pgm.func('now()') },
        
    });
    pgm.addConstraint('users', 'users_role_check', {
        check: "role IN ('admin', 'manager', 'seller')",
      });

pgm.createTable('suppliers', {
    id: {
        type: 'uuid',
        primaryKey: true,
        default: pgm.func('gen_random_uuid()'),
    },
    name: { type: 'text', notNull: true },
    phone: { type: 'text' },
    email: { type: 'text' },
    notes: { type: 'text' },
    is_active: { type: 'boolean', notNull: true, default: true },
    created_at: { type: 'timestamptz', notNull: true, default: pgm.func('now()') },
    updated_at: { type: 'timestamptz', notNull: true, default: pgm.func('now()') },
});

pgm.createTable('customers', {
    id: {
        type: 'uuid',
        primaryKey: true,
        default: pgm.func('gen_random_uuid()'),
    },
    full_name: { type: 'text', notNull: true },
    phone: { type: 'text' },
    email: { type: 'text' },
    notes: { type: 'text' },
    created_at: { type: 'timestamptz', notNull: true, default: pgm.func('now()') },
    updated_at: { type: 'timestamptz', notNull: true, default: pgm.func('now()') },
});
pgm.createIndex('customers', 'full_name');
pgm.createIndex('customers', 'phone');

pgm.createTable('products', {
    id: {
        type: 'uuid',
        primaryKey: true,
        default: pgm.func('gen_random_uuid()'),
    },
    sku: { type: 'text', notNull: true, unique: true },
    name: { type: 'text', notNull: true },
    category_id: {
        type: 'uuid',
        notNull: true,
        references: 'categories',
        onDelete: 'restrict',
    },
    purchase_price_cents: { type: 'integer', notNull: true },
    sale_price_cents: { type: 'integer', notNull: true },
    low_stock_threshold: { type: 'integer', notNull: true, default: 0 },
    expiry_date: { type: 'date' },
    is_active: { type: 'boolean', notNull: true, default: true },
    created_at: { type: 'timestamptz', notNull: true, default: pgm.func('now()') },
    updated_at: { type: 'timestamptz', notNull: true, default: pgm.func('now()') },
});
pgm.addConstraint('products', 'products_purchase_price_check', {
    check: 'purchase_price_cents >= 0',
});
pgm.addConstraint('products', 'products_sale_price_check', {
    check: 'sale_price_cents >= 0',
});
pgm.addConstraint('products', 'products_low_stock_threshold_check', {
    check: 'low_stock_threshold >= 0',
});
pgm.createIndex('products', 'name');
pgm.createIndex('products', 'category_id');
pgm.createIndex('products', 'expiry_date');
};
/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropTable('products');
    pgm.dropTable('customers');
    pgm.dropTable('suppliers');
    pgm.dropTable('users');
    pgm.dropTable('categories');
};
