/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema
    // Create users table
    .createTable('users', function(table) {
      table.increments('id').primary();
      table.string('fullName').notNullable();
      table.string('vitEmail').notNullable().unique();
      table.string('passwordHash').notNullable();
      table.decimal('averageRating', 3, 2).defaultTo(0.0);
      table.integer('totalPoints').defaultTo(0);
      table.timestamps(true, true);
    })
    // Create help_requests table
    .createTable('help_requests', function(table) {
      table.increments('id').primary();
      table.string('title').notNullable();
      table.text('description').notNullable();
      table.string('status').notNullable().defaultTo('Open');
      table.boolean('isUrgent').notNullable().defaultTo(false);
      table.timestamp('createdAt').notNullable().defaultTo(knex.fn.now());
      table.integer('requesterId').unsigned().notNullable();
      table.integer('helperId').unsigned().nullable();
      
      // Foreign key constraints
      table.foreign('requesterId').references('id').inTable('users').onDelete('CASCADE');
      table.foreign('helperId').references('id').inTable('users').onDelete('SET NULL');
    })
    // Create reviews table
    .createTable('reviews', function(table) {
      table.increments('id').primary();
      table.integer('rating').notNullable();
      table.text('comment').nullable();
      table.integer('requestId').unsigned().notNullable();
      table.integer('reviewerId').unsigned().notNullable();
      table.integer('revieweeId').unsigned().notNullable();
      table.timestamps(true, true);
      
      // Foreign key constraints
      table.foreign('requestId').references('id').inTable('help_requests').onDelete('CASCADE');
      table.foreign('reviewerId').references('id').inTable('users').onDelete('CASCADE');
      table.foreign('revieweeId').references('id').inTable('users').onDelete('CASCADE');
    });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema
    .dropTableIfExists('reviews')
    .dropTableIfExists('help_requests')
    .dropTableIfExists('users');
};
